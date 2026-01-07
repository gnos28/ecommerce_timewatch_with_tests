// @ts-nocheck
import Navbar from "react-bootstrap/Navbar";
import { Nav, Container } from "react-bootstrap";
import logo from "../../images/logo.png";
import "./style.css";

import { Link } from "react-router-dom";

const NavBar = () => {
  return (
    <Navbar expand="lg" bg="white" className="boxShadaw p-3 sticky-top">
      <Container>
        <Navbar.Brand as={Link} to="/">
          <img alt="logo" src={logo} />
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link as={Link} to="/">Home</Nav.Link>
            <Nav.Link as={Link} to="/about">About</Nav.Link>
            <Nav.Link as={Link} to="/?gender=women">Women</Nav.Link>
            <Nav.Link as={Link} to="/?gender=men">Men</Nav.Link>
            <Nav.Link as={Link} to="/?category=accessory">Accessories</Nav.Link>
            <Nav.Link as={Link} to="/contact">Contact</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default NavBar;
