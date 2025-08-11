import { Footer, Header } from "compositions";
import { AllProviders } from "data";
import { useState } from "react";
import { About } from "./examples/About";
import { Demo } from "./examples/Demo";
import { FAQs } from "./examples/FAQs";
import { PanelSections } from "./examples/PanelSections";
import { PricingGrid } from "./examples/PricingGrid";
import { ProductDetails } from "./examples/ProductDetails";
import { ProductGrid } from "./examples/ProductGrid";
import { WelcomeHero } from "./examples/WelcomeHero";

function App() {
  const [currentPage, setCurrentPage] = useState("home");

  // Simple routing function
  const renderPage = () => {
    switch (currentPage) {
      case "about":
        return <About />;
      case "home":
      default:
        return (
          <>
            <Header />
            <Demo />
            <WelcomeHero />
            <PanelSections />
            <PricingGrid />
            <FAQs />
            <ProductDetails />
            <ProductGrid />
            <Footer />
          </>
        );
    }
  };

  // Expose global navigation function for demo purposes
  (window as any).navigateTo = setCurrentPage;

  return <AllProviders>{renderPage()}</AllProviders>;
}

export default App;
