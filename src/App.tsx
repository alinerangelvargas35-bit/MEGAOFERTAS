import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useState } from "react";

import Index from "./pages/Index.tsx";
import ProductPage from "./pages/ProductPage.tsx";
import NotFound from "./pages/NotFound.tsx";
import CartPage from "./pages/CartPage.tsx";
import LoginPage from "./pages/LoginPage.tsx";
import MyOrdersPage from "./pages/MyOrdersPage.tsx";
import CheckoutPage from "./pages/CheckoutPage";

import { CartProvider } from "./context/CartContext";
import { CartDrawer } from "@/components/CartDrawer";

const queryClient = new QueryClient();

const App = () => {
  const [openCart, setOpenCart] = useState(false);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <CartProvider>
            <Routes>
              <Route path="/" element={<Index setOpenCart={setOpenCart} />} />
              <Route
                path="/produto/:id"
                element={<ProductPage setOpenCart={setOpenCart} />}
              />
              <Route path="/carrinho" element={<CartPage />} />
              <Route
                path="/login"
                element={<LoginPage setOpenCart={setOpenCart} />}
              />
              <Route
                path="/meus-pedidos"
                element={<MyOrdersPage setOpenCart={setOpenCart} />}
              />
              <Route path="/checkout" element={<CheckoutPage />} />
              <Route path="*" element={<NotFound />} />
            </Routes>

            <CartDrawer open={openCart} setOpen={setOpenCart} />
          </CartProvider>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;