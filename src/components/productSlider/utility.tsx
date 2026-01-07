import React from "react";
import { ButtonGroup } from "react-bootstrap";
import "../../../node_modules/react-multi-carousel/lib/styles.css";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import ReactStars from "react-rating-stars-component";
import { Link } from "react-router-dom";
import * as Icon from "react-bootstrap-icons";
import "./style.css";
import "./../MainSlider/style.css";
import { connect } from "react-redux";
import { addToCart, LoadCurrentItem } from "../../redux/reducers/cart-actios";
import { Product } from "../../types";
import { Dispatch } from "redux";

interface ProductCardElementProps {
  slidePro: Product;
  clickWish: (product: Product) => void;
  addToCart: (product: Product) => void;
  LoadCurrentItem: (product: Product) => void;
  showNotification: (message: string, title?: string) => void;
}

function ProductCardElement(props: ProductCardElementProps) {
  const { slidePro, clickWish, addToCart, LoadCurrentItem, showNotification } = props;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart(slidePro);
    showNotification(`${slidePro.name} has been added to your cart!`, "Added to Cart");
  };

  const handleAddToWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    clickWish(slidePro);
    showNotification(`${slidePro.name} has been added to your wishlist!`, "Added to Wishlist");
  };

  return (
    <div className="text-center" key={slidePro.id}>
      <Card className="border-0 position-relative product-card-premium">
        <Link to={`/product/${slidePro.id}`} onClick={() => LoadCurrentItem(slidePro)}>
          <Card.Img
            variant="top"
            src={slidePro.src}
          />
        </Link>
        <ButtonGroup className="btnGroup d-flex justify-content-center mb-3 position-absolute">
          <Button
            variant="dark"
            className="wish"
            onClick={handleAddToWishlist}
            disabled={slidePro.isAddedToWishlist}
          >
            <Icon.Heart
              color={slidePro.isAddedToWishlist ? "red" : "white"}
            />
          </Button>
          <Button
            variant="dark"
            size="sm"
            onClick={handleAddToCart}
          >
            Add to Cart
          </Button>
          <Link to={`/product/${slidePro.id}`}>
            <Button
              variant="dark"
              size="sm"
              onClick={() => LoadCurrentItem(slidePro)}
            >
              <Icon.Eye />
            </Button>
          </Link>
        </ButtonGroup>
        <Card.Body>
          <Link to={`/product/${slidePro.id}`} onClick={() => LoadCurrentItem(slidePro)} className="text-decoration-none text-dark">
            <Card.Title>
              {slidePro.name}
            </Card.Title>
          </Link>
          <div className="d-flex justify-content-between align-items-center mt-2">
            <div className="d-flex flex-column align-items-start">
              <span className="badge bg-secondary mb-1">{slidePro.category}</span>
              <Card.Text className="price-new mb-0 fw-bold">
                {slidePro.price}$
              </Card.Text>
            </div>
            <ReactStars
              count={5}
              size={20}
              color="gray"
              a11y={true}
              edit={false}
              isHalf={true}
              value={slidePro.rating}
              activeColor="#ffd700"
            />
          </div>
        </Card.Body>
      </Card>
    </div>
  );
}

const mapDispatchtoProps = (dispatch: Dispatch) => {
  return {
    addToCart: (product: Product) => dispatch(addToCart({ preventDefault: () => {} }, product, product.id) as any),
    clickWish: (product: Product) => dispatch({ type: "ADD_TO_WISH", payload: { product, button: { setAttribute: () => {}, style: {} } } }),
    LoadCurrentItem: (product: Product) => dispatch(LoadCurrentItem(product)),
    showNotification: (message: string, title?: string) => dispatch({ type: "SHOW_NOTIFICATION", payload: { message, title } }),
  };
};

export default connect(null, mapDispatchtoProps)(ProductCardElement);
