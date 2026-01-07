// @ts-nocheck
import { connect, useDispatch } from "react-redux";
import { addToCart, adjustQuantity } from "../redux/reducers/cart-actios";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import { ButtonGroup, Container, Row, Col } from "react-bootstrap";
import * as Icon from "react-bootstrap-icons";
import ReactStars from "react-rating-stars-component";

function CurrentProductPage({ currentItem, addToCart, adjustQuantity }) {
  const dispatch = useDispatch();

  if (!currentItem) return <Container className="my-5 text-center"><h3>Product not found</h3></Container>;

  const handleToWish = (e, data) => {
    e.preventDefault();
    dispatch({ type: "ADD_TO_WISH", payload: { product: data, button: { setAttribute: () => {}, style: {} } } });
    dispatch({ 
      type: "SHOW_NOTIFICATION", 
      payload: { message: `${data.name} has been added to your wishlist!`, title: "Added to Wishlist" } 
    });
  };

  const handleAddToCart = (e) => {
    e.preventDefault();
    addToCart(e, currentItem, currentItem.id);
    dispatch({ 
      type: "SHOW_NOTIFICATION", 
      payload: { message: `${currentItem.name} has been added to your cart!`, title: "Added to Cart" } 
    });
  };

  return (
    <Container className="my-5">
      <Row className="bg-white p-4 rounded shadow-sm">
        <Col md={6}>
          <img src={currentItem.src} className="img-fluid rounded" alt={currentItem.name} style={{ maxHeight: '500px', objectFit: 'contain' }} />
        </Col>
        <Col md={6} className="d-flex flex-column justify-content-center">
          <div className="mb-2 text-muted text-uppercase small">{currentItem.category} | {currentItem.gender}</div>
          <div className="d-flex align-items-center gap-3 mb-3">
            <h2 className="mb-0">{currentItem.name}</h2>
            {currentItem.discountRate > 0 && (
              <span className="badge bg-danger rounded-pill px-3 py-2 fw-bold" style={{ fontSize: '0.9rem' }}>
                -{currentItem.discountRate}% OFF
              </span>
            )}
          </div>
          <ReactStars
            count={5}
            size={24}
            color="gray"
            a11y={true}
            edit={false}
            isHalf={true}
            value={currentItem.rating}
            activeColor="#ffd700"
          />
          <div className="my-4">
            {currentItem.discountRate > 0 ? (
              <div className="d-flex align-items-center gap-3">
                <h3 className="text-danger fw-bold mb-0">
                  {(currentItem.price * (1 - currentItem.discountRate / 100)).toFixed(2)}$
                </h3>
                <span className="text-muted text-decoration-line-through h5 mb-0">
                  {currentItem.price}$
                </span>
              </div>
            ) : (
              <h3 className="text-primary fw-bold mb-0">{currentItem.price}$</h3>
            )}
          </div>
          <p className="text-muted mb-5">{currentItem.description}</p>
          
          <div className="d-flex gap-3">
            <Button
              variant="outline-dark"
              className="px-4 py-2"
              onClick={(e) => handleToWish(e, currentItem)}
              disabled={currentItem.isAddedToWishlist}
            >
              <Icon.Heart className="me-2" color={currentItem.isAddedToWishlist === true ? "red" : "currentColor"} />
              {currentItem.isAddedToWishlist ? "Wishlisted" : "Add to Wishlist"}
            </Button>
            <Button
              variant="dark"
              className="px-5 py-2"
              onClick={handleAddToCart}
            >
              Add To Cart
            </Button>
          </div>
          <div className="mt-4 p-3 bg-light rounded">
            <small className="text-muted d-block">Delivery:</small>
            <strong>Arrives in {currentItem.deliveryDays} business days</strong>
          </div>
        </Col>
      </Row>
    </Container>
  );
}

const mapStatetoProps = (state) => {
  return {
    currentItem: state.rCart.currentItem,
  };
};

const mapDispatchtoProps = (dispatch) => {
  return {
    addToCart: (e, product, id) => dispatch(addToCart(e, product, id)),
    adjustQuantity: (id, value) => dispatch(adjustQuantity(id, value)),
  };
};

export default connect(mapStatetoProps, mapDispatchtoProps)(CurrentProductPage);

/*<span>
              Qty
              <input
                className="ms-2"
                type="number"
                id="qty"
                name="qty"
                min="1"
                max={currentItem.maxQuantity}
                step="1"
                value={inputQty}
                onChange={onChangeQuantity}
              />
            </span>*/