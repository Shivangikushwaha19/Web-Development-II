import { useState } from "react";
import { Container, Nav, Navbar, NavDropdown } from "react-bootstrap";

export default function TechStoreNavbar() {
  const [expanded, setExpanded] = useState(false);

  const handleClick = () => {
    setExpanded(false); // closes navbar on click (mobile fix)
  };

  return (
    <Navbar
      bg="dark"
      variant="dark"
      expand="lg"
      sticky="top"
      expanded={expanded}
    >
      <Container>
        <Navbar.Brand
          href="#home"
          className="fw-bold"
          onClick={handleClick}
        >
          TechStore
        </Navbar.Brand>

        <Navbar.Toggle
          aria-controls="basic-navbar-nav"
          onClick={() => setExpanded(!expanded)}
        />

        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link href="#home" onClick={handleClick}>Home</Nav.Link>
            <Nav.Link href="#products" onClick={handleClick}>Products</Nav.Link>
            <Nav.Link href="#about" onClick={handleClick}>About</Nav.Link>
            <Nav.Link href="#contact" onClick={handleClick}>Contact</Nav.Link>
          </Nav>

          <Nav>
            <NavDropdown title="More" id="nav-dropdown">
              <NavDropdown.Item href="#contact" onClick={handleClick}>
                Support
              </NavDropdown.Item>
              <NavDropdown.Item href="#products" onClick={handleClick}>
                Pricing
              </NavDropdown.Item>
            </NavDropdown>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}