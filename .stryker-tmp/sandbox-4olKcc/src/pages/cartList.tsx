// @ts-nocheck
import "./style.css";
import { Container, Table, Row, Button, Col } from "react-bootstrap";
import { connect, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import ProductTrElement from "../components/productSlider/tableUtility";
import { RootState, CartItem } from "../types";

function CartListPage(props: any) {
  let cart = props.cart as CartItem[];
  
  const [subTotalPrice, setsubTotalPrice] = useState(0);
  const [tax, setTax] = useState(0);
  const [deliveryFee, setDeliveryFee] = useState(0);
  const [totalPrice, setTotalPrice] = useState(0);
  const [deliveryDate, setDeliveryDate] = useState<string>("");

  useEffect(() => {
    let price = 0;
    let maxDays = 0;

    cart.forEach((item: CartItem) => {
      const itemPrice = item.discountRate > 0 
        ? item.price * (1 - item.discountRate / 100) 
        : item.price;
      price += item.qty * itemPrice;
      if (item.deliveryDays > maxDays) maxDays = item.deliveryDays;
    });

    const calculatedTax = price * 0.20; // 20% VAT
    const calculatedDeliveryFee = cart.length > 0 ? 10 : 0; // $10 flat fee

    setsubTotalPrice(price);
    setTax(calculatedTax);
    setDeliveryFee(calculatedDeliveryFee);
    setTotalPrice(price + calculatedTax + calculatedDeliveryFee);

    if (maxDays > 0) {
      const date = new Date();
      date.setDate(date.getDate() + maxDays);
      setDeliveryDate(date.toLocaleDateString("en-US", { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }));
    } else {
      setDeliveryDate("");
    }

    if (cart.length === 0) {
      let cartShow = document.querySelector(".cartShow") as HTMLElement;
      let table = document.querySelector("Table") as HTMLElement;
      if (table) table.style.display = "none";
      if (cartShow && !cartShow.innerText.includes("No Products")) cartShow.innerHTML = "No Products in cart list";
    }
  }, [cart]);

  return (
    <div className="productSlider mb-5 mt-5">
      <Container>
        <h5 className="text-left mb-4 ps-2">Shopping Cart</h5>
        <Row>
          <Col md={9} className="cartShow">
            <Table bordered hover responsive="sm">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Name</th>
                  <th>Price</th>
                  <th>Quantity</th>
                  <th>Sub Total</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {cart.map((product) => (
                  <ProductTrElement
                    key={product.id}
                    product={product}
                    isWish={false}
                    isCart={true}
                  />
                ))}
              </tbody>
            </Table>
          </Col>
          <Col md={3}>
            <div className="cartSum boxShadaw bg-white p-4 rounded shadow-sm">
              <h5 className="text-left mb-4 border-bottom pb-2">Order Summary</h5>
              <div className="d-flex justify-content-between mb-2">
                <h6 className="fw-normal text-muted">Subtotal :</h6>
                <span>{subTotalPrice.toFixed(2)}$</span>
              </div>
              <div className="d-flex justify-content-between mb-2">
                <h6 className="fw-normal text-muted">VAT (20%) :</h6>
                <span>{tax.toFixed(2)}$</span>
              </div>
              <div className="d-flex justify-content-between mb-3 border-bottom pb-3">
                <h6 className="fw-normal text-muted">Delivery :</h6>
                <span>{deliveryFee.toFixed(2)}$</span>
              </div>
              <div className="d-flex justify-content-between fw-bold mb-4">
                <h6>Total :</h6>
                <span className="text-primary">{totalPrice.toFixed(2)}$</span>
              </div>
              
              {deliveryDate && (
                <div className="delivery-info mb-4 p-2 bg-light rounded text-center">
                  <small className="text-muted d-block">Estimated Delivery Date:</small>
                  <strong className="text-dark small">{deliveryDate}</strong>
                </div>
              )}
              
              <Button variant="dark" className="w-100 py-2">
                Proceed to Checkout
              </Button>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

const mapStateToProps = (state: RootState) => {
  return {
    cart: state.rCart.cart,
  };
};

export default connect(mapStateToProps)(CartListPage);
