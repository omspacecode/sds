# Authentication Builder Rules

## Overview

This document outlines the standardized patterns, best practices, and implementation guidelines for the authentication system in the Simple Design System (SDS). All authentication-related code must follow these rules to maintain consistency, security, and maintainability.

## Architecture

### Authentication Stack

- **Context**: `src/data/contexts/AuthContext.tsx` - Provides the authentication state interface
- **Provider**: `src/data/providers/AuthProvider.tsx` - Manages authentication state and operations
- **Service**: `src/data/services/authService.ts` - Handles authentication logic and API calls
- **Hook**: `src/data/hooks/useAuth.ts` - Exposes authentication context to components
- **Types**: `src/data/types/auth.ts` - TypeScript interfaces and types

### Data Flow

```
Component → useAuth() Hook → AuthContext → AuthProvider → authService
```

## Type Definitions

### User Type

```typescript
type User = {
  name: string;           // Required: Full name of the user
  avatar?: string;        // Optional: URL to user avatar image
  username?: string;      // Optional: Username identifier
  email?: string;         // Optional: User email address
  id?: string;            // Optional: Unique user identifier
};
```

**Rules:**
- `name` is the only required field
- Additional user properties must be added to this type definition
- Do not create separate user types; always extend the base `User` type
- Email should be lowercased when stored for consistency

### Credentials Type

```typescript
type Credentials = {
  email: string;
  password: string;
};
```

**Rules:**
- Only two fields are supported by default
- Do not add additional fields (like remember-me or 2FA codes) to this type
- For extended authentication flows, create a new context/provider instead

### AuthContextType Interface

```typescript
interface AuthContextType {
  user: User | null;                              // Current authenticated user or null
  isLoading: boolean;                             // Operation in progress flag
  error: Error | null;                            // Any authentication error
  login: (credentials: Credentials) => Promise<void>;
  logout: () => void;                             // Can be async or sync
  clearError: () => void;                         // Manual error clearing
};
```

**Rules:**
- All methods in the context must be memoized to prevent unnecessary re-renders
- `error` must be cleared before new operations
- `isLoading` prevents duplicate submissions and race conditions
- Do not add complex state (like roles, permissions) directly; use a separate context

## Provider Implementation

### AuthProvider Rules

**File**: `src/data/providers/AuthProvider.tsx`

```typescript
export function AuthProvider({ children }: { children?: ReactNode }) {
  // Implementation
}
```

**Rules:**
1. **State Management**
   - Use `useState` for: `user`, `isLoading`, `error`
   - Do not use external state management (Redux, Zustand, etc.)
   - Initialize `user` and `error` to null
   - Initialize `isLoading` to false

2. **Initialization**
   - Use `useEffect` to restore user from storage on mount
   - Check both `getCurrentUser()` and `isAuthenticated()` before setting user
   - Do not make API calls during initialization if relying on stored tokens

3. **Login Method**
   - Wrap with `useCallback` for memoization
   - Set `isLoading` to true at start
   - Clear any previous errors
   - Call `authService.login(credentials)`
   - Store user with `authService.storeUser(user)`
   - Set user state
   - Handle errors gracefully and re-throw (allow components to handle)
   - Set `isLoading` to false in finally block

4. **Logout Method**
   - Wrap with `useCallback` for memoization
   - Set `isLoading` to true at start
   - Clear previous errors
   - Call `authService.logout()`
   - Clear user state (set to null)
   - Handle errors but do not re-throw
   - Set `isLoading` to false in finally block

5. **Error Clearing**
   - Provide a `clearError` callback
   - Called by components to manually clear errors
   - Does not affect other state

6. **Context Value**
   - Memoize the entire context value with `useMemo`
   - Include dependencies: `[user, isLoading, error, login, logout, clearError]`
   - Prevents unnecessary re-renders of consumer components

## Service Implementation

### authService Rules

**File**: `src/data/services/authService.ts`

```typescript
export const authService = {
  async login(credentials: Credentials): Promise<User> { },
  async logout(): Promise<void> { },
  isAuthenticated(): boolean { },
  getCurrentUser(): User | null { },
  storeUser(user: User): void { },
};
```

**Rules:**
1. **Login**
   - Accept `Credentials` (email, password)
   - Return `User` or throw `Error`
   - Simulate or perform actual API delay (minimum 500ms for UI feedback)
   - Validate credentials before processing
   - Do not store token directly; use `storeUser()` instead

2. **Logout**
   - Clean up any stored tokens/data
   - Use `localStorage.removeItem('auth-token')`
   - Do not throw errors; handle gracefully
   - Can be async for API calls

3. **isAuthenticated**
   - Return boolean based on token presence
   - Check `localStorage.getItem('auth-token')`
   - Synchronous operation
   - Does not validate token expiration

4. **getCurrentUser**
   - Retrieve user from `localStorage`
   - Parse JSON safely (use try-catch if needed)
   - Return `User` or null if not found
   - Synchronous operation

5. **storeUser**
   - Store user as JSON: `localStorage.setItem('current-user', JSON.stringify(user))`
   - Store token: `localStorage.setItem('auth-token', 'token-value')`
   - Synchronous operation
   - Called only after successful login

## Hook Implementation

### useAuth Hook Rules

**File**: `src/data/hooks/useAuth.ts`

```typescript
export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
```

**Rules:**
1. Always check for null context before returning
2. Throw a descriptive error if used outside AuthProvider
3. Do not add additional logic; only expose context
4. Return the full `AuthContextType` interface
5. Keep the hook simple and focused

## Component Usage Patterns

### Basic Login Form

```typescript
function LoginForm() {
  const { login, isLoading, error, clearError } = useAuth();
  const [credentials, setCredentials] = useState<Credentials>({ email: '', password: '' });

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    clearError();
    try {
      await login(credentials);
      // Navigation handled elsewhere (route change, etc)
    } catch (err) {
      // Error is already in context.error
    }
  };

  return (
    <form onSubmit={handleLogin}>
      {error && <div className="error">{error.message}</div>}
      <input
        type="email"
        value={credentials.email}
        onChange={(e) => setCredentials({ ...credentials, email: e.target.value })}
        disabled={isLoading}
      />
      <input
        type="password"
        value={credentials.password}
        onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
        disabled={isLoading}
      />
      <button type="submit" disabled={isLoading}>
        {isLoading ? 'Logging in...' : 'Login'}
      </button>
    </form>
  );
}
```

**Rules:**
- Clear errors before operations
- Disable inputs/buttons during `isLoading`
- Display `error.message` when available
- Catch errors even though they're re-thrown (allows cleanup)
- Handle navigation outside the hook

### Protected Route Pattern

```typescript
function ProtectedRoute({ children }: { children: ReactNode }) {
  const { user, isLoading } = useAuth();

  if (isLoading) return <div>Loading...</div>;
  if (!user) return <Navigate to="/login" />;

  return children;
}
```

**Rules:**
- Always check `isLoading` first (avoid race conditions)
- Redirect to login if user is null
- Do not access protected resources until user is confirmed

### User Display

```typescript
function UserProfile() {
  const { user } = useAuth();

  if (!user) return null;

  return (
    <div>
      <img src={user.avatar} alt={user.name} />
      <h2>{user.name}</h2>
      <p>{user.email}</p>
    </div>
  );
}
```

**Rules:**
- Always handle null user gracefully
- Use optional chaining for optional fields: `{user?.email}`
- Do not assume presence of optional fields

## Best Practices

### Security

- **Never store passwords** - Only store tokens/session identifiers
- **Use HTTPS only** - All authentication should use secure transport
- **Validate credentials** - Always validate on both client and server
- **Clear tokens on logout** - Ensure all authentication data is removed
- **Use httpOnly cookies** - For token storage (when applicable)
- **Implement CSRF protection** - For form submissions

### Error Handling

- Always clear errors before new operations
- Provide user-friendly error messages
- Log errors for debugging (consider error tracking service)
- Do not expose sensitive information in error messages
- Handle network errors separately from authentication errors

### Performance

- Memoize all context values to prevent unnecessary re-renders
- Use `useCallback` for all provider methods
- Initialize user from storage, not from API (on mount)
- Consider implementing token refresh logic
- Use code splitting for auth-protected routes

### Testing

```typescript
// Mock AuthProvider for testing
function MockAuthProvider({ user, children }: any) {
  const value: AuthContextType = {
    user,
    isLoading: false,
    error: null,
    login: jest.fn(),
    logout: jest.fn(),
    clearError: jest.fn(),
  };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// Test component using auth
test('UserProfile displays user data', () => {
  const mockUser = { id: '1', name: 'John', email: 'john@example.com' };
  render(
    <MockAuthProvider user={mockUser}>
      <UserProfile />
    </MockAuthProvider>
  );
  expect(screen.getByText('John')).toBeInTheDocument();
});
```

**Rules:**
- Always test components with MockAuthProvider
- Mock all async operations with `jest.fn()`
- Test both authenticated and unauthenticated states
- Test error states explicitly

## Integration with Other Systems

### With Routing

```typescript
// src/App.tsx
function App() {
  const { user, isLoading } = useAuth();

  if (isLoading) return <LoadingScreen />;

  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}
```

### With Data Providers

```typescript
// Wrap AuthProvider first, then other providers
function App() {
  return (
    <AuthProvider>
      <ProductsProvider>
        <PricingProvider>
          <AppRoutes />
        </PricingProvider>
      </ProductsProvider>
    </AuthProvider>
  );
}
```

**Rules:**
- AuthProvider must be at the top of provider stack
- Other providers can depend on auth context
- All providers should be in AllProviders component

## Migration Guide

### Adding a new authentication method

1. Update `Credentials` type if needed
2. Add new method to `authService`
3. Update `AuthProvider` to call new service method
4. Add corresponding context method if needed
5. Update `AuthContextType` interface
6. Create new hook if method is specialized

### Extending User properties

1. Update `User` type with new field
2. Update `authService.storeUser()` if needed
3. Update components that use the new field
4. Test with MockAuthProvider

## Common Pitfalls

- ❌ **Do not** store passwords in localStorage
- ❌ **Do not** create multiple auth contexts
- ❌ **Do not** skip the null context check in useAuth
- ❌ **Do not** forget to memoize context values
- ❌ **Do not** throw errors in logout
- ❌ **Do not** assume all User fields exist
- ✅ **Do** validate all credentials on backend
- ✅ **Do** handle loading states in UI
- ✅ **Do** clear errors before operations
- ✅ **Do** test protected components with mocks

## Debugging

### Common Issues

**Issue**: "useAuth must be used within an AuthProvider"
- **Cause**: Component is not wrapped by AuthProvider
- **Fix**: Check App.tsx provider hierarchy

**Issue**: User state persists after logout
- **Cause**: Storage not cleared properly
- **Fix**: Verify `authService.logout()` clears localStorage

**Issue**: Infinite loading loop
- **Cause**: Race condition or missing error handling
- **Fix**: Check isLoading and error states in components

## Versioning

- Current Version: 1.0.0
- Last Updated: 2024
- Maintainer: SDS Team

## References

- [React Context API](https://react.dev/reference/react/useContext)
- [React Hooks](https://react.dev/reference/react)
- [Web Storage API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API)
