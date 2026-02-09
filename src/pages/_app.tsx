import "bootstrap/dist/css/bootstrap.min.css"; 
import "@/styles/globals.css";

import type { AppProps } from "next/app";
import { useEffect } from "react";
import { CartProvider } from "../../context/CartContext";
import Footer from "../../components/Footer";


import Navbar from "../../components/Navbar";

export default function App({ Component, pageProps }: AppProps) {
  
  useEffect(() => {
require("bootstrap/dist/js/bootstrap.bundle.min.js");

  }, []);

  return (
    <CartProvider>
      <Navbar />
      <div className="container mt-4" style={{ minHeight: "100vh" }}>
        <Component {...pageProps} />
      </div>
      <Footer />
    </CartProvider>
  );
}
