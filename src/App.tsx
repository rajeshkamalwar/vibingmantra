import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import { AppLayout } from "./components/AppLayout";
import { Home } from "./pages/Home";
import { Shop } from "./pages/Shop";
import { CategoryDetail } from "./pages/CategoryDetail";
import { ProductDetail } from "./pages/ProductDetail";
import { CartPage } from "./pages/CartPage";
import { Checkout } from "./pages/Checkout";
import { About } from "./pages/About";
import { RitualGuide } from "./pages/RitualGuide";
import { Contact } from "./pages/Contact";
import { Wishlist } from "./pages/Wishlist";
import { Policies } from "./pages/Policies";
import { SpiritualTattoo } from "./pages/SpiritualTattoo";

const App: React.FC = () => {
  return (
    <CartProvider>
      <BrowserRouter>
        <Routes>
          {/* Shared Header/Footer Layout Shell */}
          <Route path="/" element={<AppLayout />}>
            <Route index element={<Home />} />
            
            {/* Catalog Routes */}
            <Route path="shop" element={<Shop />} />
            <Route path="category/:slug" element={<CategoryDetail />} />
            <Route path="product/:slug" element={<ProductDetail />} />
            
            {/* Interactive Cart */}
            <Route path="cart" element={<CartPage />} />
            <Route path="checkout" element={<Checkout />} />
            
            {/* Editorial / Info Routes */}
            <Route path="about" element={<About />} />
            <Route path="ritual-guide" element={<RitualGuide />} />
            <Route path="tattoo-design" element={<SpiritualTattoo />} />
            <Route path="contact" element={<Contact />} />
            <Route path="wishlist" element={<Wishlist />} />
            <Route path="policies" element={<Policies />} />
            
            {/* Fallback to Home */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
};

export default App;
