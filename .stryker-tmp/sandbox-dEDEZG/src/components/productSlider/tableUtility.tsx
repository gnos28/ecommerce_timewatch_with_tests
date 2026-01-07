// @ts-nocheck
import "./style.css";
import { Button, Form } from "react-bootstrap";
import * as Icon from "react-bootstrap-icons";
import { Link } from "react-router-dom";
import { useDispatch, connect } from "react-redux";
import { useState, useEffect } from "react";
import {
  addToCart,
  adjustQuantity,
  deleteFromCart,
  LoadCurrentItem,
} from "../../redux/reducers/cart-actios";

function ProductTrElement(props) {
  const dispatch = useDispatch();

  const { product, isWish, isCart, deleteFromWish, addToCart, adjustQuantity, deleteFromCart, LoadCurrentItem } = props;

  const [inputQty, setinputQty] = useState(product.qty || 1);

  const onChangeQuantity = (event) => {
    const value = parseInt(event.target.value);
    setinputQty(value);
    adjustQuantity(product.id, value);
    
    if (value >= product.maxQuantity) {
      dispatch({ 
        type: "SHOW_NOTIFICATION", 
        payload: { message: "This is the maximum available quantity for this product.", title: "Limit Reached" } 
      });
    }
  };

  const handleAddToCart = (e) => {
    e.preventDefault();
    addToCart(e, product, product.id);
    dispatch({ 
      type: "SHOW_NOTIFICATION", 
      payload: { message: `${product.name} has been added to your cart!`, title: "Added to Cart" } 
    });
  };

  return (
    <tr key={product.id}>
      <td className="text-center" style={{ width: '120px' }}>
        <Link to={`/product/${product.id}`} onClick={() => LoadCurrentItem(product)}>
          <img
            src={product.src}
            alt={product.name}
            style={{ width: '80px', height: 'auto', borderRadius: '4px' }}
          />
        </Link>
      </td>
      <td>
        <Link to={`/product/${product.id}`} onClick={() => LoadCurrentItem(product)} className="fw-bold text-dark text-decoration-none">
          {product.name}
        </Link>
        <div className="small text-muted">{product.category}</div>
      </td>
      <td className="text-center text-nowrap">
        {product.discountRate > 0 ? (
          <div>
            <div className="text-muted text-decoration-line-through small">{product.price.toFixed(2)}$</div>
            <div className="text-danger fw-bold">{(product.price * (1 - product.discountRate / 100)).toFixed(2)}$</div>
          </div>
        ) : (
          <div>{product.price.toFixed(2)}$</div>
        )}
      </td>
      {!isWish ? (
        <td style={{ width: '100px' }}>
          <Form.Control
            type="number"
            min="1"
            max={product.maxQuantity}
            value={inputQty}
            onChange={onChangeQuantity}
            size="sm"
          />
        </td>
      ) : null}
      {!isWish ? (
        <td className="text-center fw-bold">
          {product.discountRate > 0 
            ? (inputQty * product.price * (1 - product.discountRate / 100)).toFixed(2)
            : (inputQty * product.price).toFixed(2)
          }$
        </td>
      ) : null}
      <td className="text-center">
        {!isCart ? (
          <Button
            variant="dark"
            size="sm"
            onClick={handleAddToCart}
          >
            Add To Cart
          </Button>
        ) : (
          <Button
            variant="outline-danger"
            size="sm"
            onClick={(e) => deleteFromCart(e, product.id)}
          >
            <Icon.Trash />
          </Button>
        )}
        {isWish && (
          <Button
            variant="outline-danger"
            size="sm"
            className="ms-2"
            onClick={(e) => deleteFromWish(e, product)}
          >
            <Icon.Trash />
          </Button>
        )}
      </td>
    </tr>
  );
}

const mapStatetoProps = (state) => {
  return {
    currentItem: state.rCart.currentItem,
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    addToCart: (e, product, id) => dispatch(addToCart(e, product, id)),
    adjustQuantity: (id, value) => dispatch(adjustQuantity(id, value)),
    deleteFromCart: (e, id) => dispatch(deleteFromCart(e, id)),
    LoadCurrentItem: (product) => dispatch(LoadCurrentItem(product)),
  };
};

export default connect(mapStatetoProps, mapDispatchToProps)(ProductTrElement);
