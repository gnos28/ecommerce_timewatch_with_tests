import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import "./About.css";

const About: React.FC = () => {
  return (
    <div className="about-page py-5">
      <Container>
        <Row className="mb-5 align-items-center">
          <Col md={6}>
            <h2 className="mb-4">Our Heritage</h2>
            <p className="lead">Crafting timeless elegance since 1995.</p>
            <p>
              At TimeWatch, we believe a watch is more than just a tool to tell time; it's a reflection of your personality, your achievements, and your style. Our journey began in a small workshop in Switzerland, and today we bring the finest timepieces to enthusiasts worldwide.
            </p>
          </Col>
          <Col md={6}>
            <img src="https://images.unsplash.com/photo-1542491595-3015cbbfe62c?auto=format&fit=crop&q=80&w=800" alt="Watch workbench" className="img-fluid rounded shadow" />
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default About;
