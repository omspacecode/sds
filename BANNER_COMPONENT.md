# Three.js Banner Component

## Overview

A responsive banner component built with vanilla three.js that integrates seamlessly with the Simple Design System. The banner features three distinct animation variants and configurable height options.

## Features

- **Three Variants:**
  - `gradient` - Rotating icosahedron with gradient lighting effects
  - `animated-shapes` - Three animated cubes and a center sphere with complex movements
  - `particles` - Dynamic particle system with floating animation

- **Height Options:**
  - `small` - 200px height
  - `medium` - 400px height (default)
  - `large` - 600px height

- **Design System Integration:**
  - Uses CSS variables from the design token system
  - Responsive and mobile-friendly
  - Matches the current UI aesthetic

## Usage

### Basic Import
```tsx
import { BannerThree } from "compositions";

function App() {
  return <BannerThree variant="gradient" height="medium" />;
}
```

### Variants

#### Gradient Variant
A smooth rotating icosahedron with phong material and point lighting.
```tsx
<BannerThree variant="gradient" height="medium" />
```

#### Animated Shapes Variant
Complex animation with three cubes and a sphere that moves in a sine wave pattern.
```tsx
<BannerThree variant="animated-shapes" height="medium" />
```

#### Particles Variant
A particle system that floats and rotates to create an engaging background effect.
```tsx
<BannerThree variant="particles" height="medium" />
```

## Component API

### BannerProps Interface

```typescript
interface BannerProps {
  variant?: "gradient" | "animated-shapes" | "particles";
  height?: "small" | "medium" | "large";
  className?: string;
}
```

## Implementation Details

### Architecture
- **BannerThree.tsx**: Main component using vanilla three.js (not React Three Fiber)
- **Scene Configuration**: Each variant has its own scene setup function
- **Responsive**: Automatically resizes on window resize events
- **Memory Management**: Proper cleanup of geometries, materials, and renderer

### Styling
- Located in `src/ui/compositions/Banner/banner.css`
- Uses CSS variables for colors and spacing
- Maintains design system consistency

### Files Created
- `src/ui/compositions/Banner/BannerThree.tsx` - Main component
- `src/ui/compositions/Banner/banner.css` - Styling
- `src/ui/compositions/Banner/BannerTest.tsx` - Fallback/test component
- `src/ui/compositions/Banner/Banner.tsx` - React Three Fiber version (optional)
- `src/ui/compositions/Banner/scenes/` - Scene definitions
- `src/stories/Banner.stories.tsx` - Storybook documentation
- `src/examples/BannerShowcase.tsx` - Example showcasing all variants

## Design System Consistency

The banner component maintains consistency with the SDS:
- Color palette uses design tokens (indigo #6366f1, purple #8b5cf6, cyan #06b6d4, pink #ec4899, green #14ae5c)
- Sizing follows the spacing scale
- Border styling uses design token variables
- Responsive breakpoints and layout patterns match existing components

## Performance

- Uses WebGL rendering with three.js for optimal performance
- Implements proper cleanup in useEffect
- Responsive canvas sizing
- Hardware-accelerated animation

## Storybook

Stories available for all variants and heights:
- Gradient variant
- Animated Shapes variant
- Particles variant
- Small, medium, and large height examples

Run Storybook to view interactive documentation:
```bash
npm run storybook
```

## Usage Example in App

```tsx
import { BannerThree } from "compositions";
import { Header, Footer } from "compositions";

function App() {
  return (
    <>
      <Header />
      <BannerThree variant="gradient" height="medium" />
      {/* Rest of your app */}
      <Footer />
    </>
  );
}
```

## Customization

To add new banner variants, create a scene configuration function in `BannerThree.tsx` following the pattern of existing scenes:

```typescript
function createCustomScene(scene: THREE.Scene, camera: THREE.Camera) {
  // Your three.js setup
  const mesh = new THREE.Mesh(geometry, material);
  scene.add(mesh);
  
  return {
    animate: () => {
      // Animation logic
      mesh.rotation.x += 0.01;
    },
    dispose: () => {
      geometry.dispose();
      material.dispose();
    },
  };
}
```

Then update the variant switch statement to use the new scene.

## Browser Support

Works in all modern browsers with WebGL support:
- Chrome/Edge 60+
- Firefox 55+
- Safari 11+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Dependencies

- `three`: ^0.182.0
- Standard React hooks (useEffect, useRef)
