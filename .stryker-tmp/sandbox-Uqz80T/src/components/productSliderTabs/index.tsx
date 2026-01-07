// @ts-nocheck
import { Tab, TabContent, Container, Tabs } from "react-bootstrap";
import ProductCard from "../productSlider";
import allProducts from "../../services/watches";
import "./style.css";
import React, { useMemo } from "react";
import { getOfferProducts, getLatestProducts, getSpecialProducts, getBestSellerProducts } from "../../services/productFilters";

function ProductTabs() {
  const [key, setKey] = React.useState('offers');

  const offersPro = useMemo(() => getOfferProducts(allProducts), []);
  const latestPro = useMemo(() => getLatestProducts(allProducts), []);
  const specialPro = useMemo(() => getSpecialProducts(allProducts), []);
  const bestPro = useMemo(() => getBestSellerProducts(allProducts), []);

  return (
    <div className="productTabs">
        <Container>
      <Tabs
        activeKey={key}
        onSelect={(k) => setKey(k)}
        id="controlled-tab-example"
        className="mb-3 ms-4"
      >
         <Tab eventKey="offers" title="Offers">
          <TabContent>
            <ProductCard slides={offersPro}/>
          </TabContent>
        </Tab>
        <Tab eventKey="latest" title="Latest Products">
          <TabContent>
            <ProductCard slides={latestPro} />
          </TabContent>
        </Tab>
        <Tab eventKey="special" title="Special Products">
          <TabContent>
            <ProductCard slides={specialPro}/>
          </TabContent>
        </Tab>
        <Tab eventKey="best" title="BestSeller Products">
          <TabContent>
            <ProductCard slides={bestPro}/>
          </TabContent>
        </Tab>
      </Tabs>
      </Container>
    </div>
  );
}

export default ProductTabs;
