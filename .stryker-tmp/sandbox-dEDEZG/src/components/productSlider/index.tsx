// @ts-nocheck
import { Container } from "react-bootstrap";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import "./style.css";
import "./../MainSlider/style.css";
import ProductCardElement from "./utility";
import { ProductsResponsive } from "../../services/responsive";
import { useDispatch, connect } from "react-redux";
import { useEffect, MouseEvent } from "react";
import { Product } from "../../types";

interface ProductCardProps {
  slides: Product[];
}

function ProductCard(props: ProductCardProps) {
  let slidess = props.slides;

  return (
    <div className="productSlider mb-5 mt-5">
      <Container>
        <h5 className="text-left mb-4 ms-4">SELECTED FOR YOU</h5>
        <Carousel responsive={ProductsResponsive}>
          {slidess.map((slide: Product) => (
            <ProductCardElement key={slide.id} slidePro={slide} />
          ))}
        </Carousel>
      </Container>
    </div>
  );
}

export default ProductCard;
