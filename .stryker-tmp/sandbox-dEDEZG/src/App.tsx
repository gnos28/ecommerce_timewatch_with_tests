// @ts-nocheck
import "./style.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import TopHeader from "./components/topHeader";
import NavBar from "./components/navbar";
import Footer from "./components/footer";
import WishListPage from "./pages/wishList";
import CartListPage from "./pages/cartList";
import CurrentProductPage from "./pages/currentProduct";
import Home from "./pages/home";
import React, { useState } from "react";
import SuccessModal from "./components/SuccessModal";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "./types";

import About from "./pages/About";
import Contact from "./pages/Contact";

function App() {
  
  const [quantity, setQuantity] = useState(0);
  const notification = useSelector((state: RootState) => state.notification);
  const dispatch = useDispatch();

  return (
    <Router>
      <div id="App">
        <TopHeader />
        <NavBar />
        <Routes>
          <Route path="/" element={<Home />}></Route>
          <Route path="/about" element={<About />}></Route>
          <Route path="/contact" element={<Contact />}></Route>
          <Route path="/wishList" element={<WishListPage />}></Route>
          <Route
            path="/shoppingCart"
            element={<CartListPage qVal={quantity} setqVal={setQuantity} />}
          ></Route>
          <Route path="/product/:id" element={<CurrentProductPage />}></Route>
        </Routes>
        <Footer />
        <SuccessModal 
          isOpen={notification.isOpen} 
          onClose={() => dispatch({ type: "HIDE_NOTIFICATION" })}
          message={notification.message}
          title={notification.title}
        />
      </div>
    </Router>
  );
}

export default App;
