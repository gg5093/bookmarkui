import React from "react";
import logo from "../assets/logo.png";
import { Navbar, Container } from "react-bootstrap";

const Header = () => {
  return (
    <Navbar bg="dark" variant="dark" expand="lg" className="shadow">
      <Container>
        <Navbar.Brand href="/">
          <img
            src={logo}
            alt="Logo"
            width="40"
            height="40"
            className="d-inline-block align-top me-2"
          />
          MyBookmarks
        </Navbar.Brand>
      </Container>
    </Navbar>
  );
};

export default Header;
