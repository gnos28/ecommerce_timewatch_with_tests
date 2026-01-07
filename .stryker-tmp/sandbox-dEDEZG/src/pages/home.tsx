// @ts-nocheck
import React, { useMemo } from "react";
import MainSlider from "../components/MainSlider/index";
import Types from "../components/classifications";
import ProductTabs from "../components/productSliderTabs";
import Brandslogo from "../components/brandsLogo/index";
import ClientCarousel from "../components/clientCarousel/index";
import ProductCard from "../components/productSlider";
import allProducts from "../services/watches";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { Container, Row, Col, Form } from "react-bootstrap";

function Home() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const genderFilter = searchParams.get("gender");
  const categoryFilter = searchParams.get("category");

  const filteredProducts = useMemo(() => {
    return allProducts.filter((product) => {
      let matches = true;
      if (genderFilter && product.gender !== genderFilter) matches = false;
      if (categoryFilter && product.category !== categoryFilter) matches = false;
      return matches;
    });
  }, [genderFilter, categoryFilter]);

  const handleFilterChange = (key: string, value: string | null) => {
    const newParams = new URLSearchParams(searchParams);
    if (value) {
      newParams.set(key, value);
    } else {
      newParams.delete(key);
    }
    setSearchParams(newParams);
  };

  return (
    <div>
      <MainSlider />
      <Types />
      <ProductTabs />
      <Brandslogo />
      <Container className="mt-5 mb-5" id="products-section">
        <Row>
          <Col md={3}>
            <div className="filter-sidebar p-4 bg-light rounded shadow-sm">
              <h5 className="mb-4">Filters</h5>
              <Form>
                <Form.Group className="mb-4">
                  <Form.Label className="fw-bold text-muted small text-uppercase">Category</Form.Label>
                  <Form.Select 
                    onChange={(e) => handleFilterChange("category", e.target.value || null)}
                    value={categoryFilter || ""}
                    className="border-0 shadow-sm"
                  >
                    <option value="">All Categories</option>
                    <option value="watch">Watches</option>
                    <option value="accessory">Accessories</option>
                    <option value="luxury">Luxury</option>
                    <option value="sport">Sport</option>
                  </Form.Select>
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label className="fw-bold text-muted small text-uppercase">Gender</Form.Label>
                  <div className="d-flex flex-column gap-2">
                    <Form.Check 
                      type="radio" 
                      label="All" 
                      name="gender" 
                      id="gender-all"
                      checked={!genderFilter}
                      onChange={() => handleFilterChange("gender", null)}
                    />
                    <Form.Check 
                      type="radio" 
                      label="Men" 
                      name="gender" 
                      id="gender-men"
                      checked={genderFilter === "men"}
                      onChange={() => handleFilterChange("gender", "men")}
                    />
                    <Form.Check 
                      type="radio" 
                      label="Women" 
                      name="gender" 
                      id="gender-women"
                      checked={genderFilter === "women"}
                      onChange={() => handleFilterChange("gender", "women")}
                    />
                  </div>
                </Form.Group>
              </Form>
            </div>
          </Col>
          <Col md={9}>
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h4>{genderFilter ? `${genderFilter.charAt(0).toUpperCase() + genderFilter.slice(1)}'s Collection` : categoryFilter ? `${categoryFilter.charAt(0).toUpperCase() + categoryFilter.slice(1)} Items` : "Our Collection"}</h4>
              <p className="text-muted">{filteredProducts.length} items found</p>
            </div>
            <ProductCard slides={filteredProducts} />
          </Col>
        </Row>
      </Container>
      <ClientCarousel />
    </div>
  );
}

export default Home;
