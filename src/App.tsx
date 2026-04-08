import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/contexts/AuthContext";
import { CartProvider } from "@/contexts/CartContext";
import Index from "./pages/Index.tsx";
import Signup from "./pages/Signup.tsx";
import NotFound from "./pages/NotFound.tsx";
import UpdatePassword from "./pages/UpdatePassword.tsx";
import AuthCallback from "./pages/AuthCallback.tsx";
import CategoryPage from "./pages/CategoryPage.tsx";
import ProductPage from "./pages/ProductPage.tsx";
import Checkout from "./pages/Checkout.tsx";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <CartProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              <Route path="/"                element={<Index />} />
              <Route path="/signup"          element={<Signup />} />
              <Route path="/update-password" element={<UpdatePassword />} />
              <Route path="/auth/callback"   element={<AuthCallback />} />
              <Route path="/category/:slug"  element={<CategoryPage />} />
              <Route path="/product/:id"     element={<ProductPage />} />
              <Route path="/checkout"        element={<Checkout />} />
              <Route path="*"               element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </CartProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
