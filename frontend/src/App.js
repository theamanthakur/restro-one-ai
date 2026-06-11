import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CartProvider } from "@/context/CartContext";
import OrderingPage from "@/pages/OrderingPage";

function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<OrderingPage />} />
        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;
