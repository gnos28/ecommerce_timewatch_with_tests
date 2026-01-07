import { Tab, TabContent, Container, Tabs } from "react-bootstrap";
import ProductCard from "../productSlider";
import allProducts from "../../services/watches";
import "./style.css";
import React, { useMemo } from "react";

function ProductTabs() {
  const [key, setKey] = React.useState('offers');

  const offersPro = useMemo(() => {
    return [...allProducts]
      .filter(p => p.discountRate > 0)
      .sort((a, b) => b.discountRate - a.discountRate)
      .slice(0, 8);
  }, []);

  const latestPro = useMemo(() => {
    return [...allProducts]
      .sort((a, b) => new Date(b.addedDate).getTime() - new Date(a.addedDate).getTime())
      .slice(0, 8);
  }, []);

  const specialPro = useMemo(() => {
    return allProducts.filter(p => p.isSpecial);
  }, []);

  const bestPro = useMemo(() => {
    return [...allProducts]
      .sort((a, b) => b.salesCount - a.salesCount)
      .slice(0, 8);
  }, []);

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
