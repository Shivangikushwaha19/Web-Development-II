import "bootstrap/dist/css/bootstrap.min.css";
import TechStoreNavbar from "./components/TechStoreNavbar";
import ProductSection from "./components/ProductSection";
import { Container } from "react-bootstrap";

export default function App() {
  return (
    <div className="d-flex flex-column min-vh-100">
      {/* Navbar */}
      <TechStoreNavbar />

      <main className="flex-grow-1">
        {/* Home Section */}
        <section id="home" className="py-5 bg-light">
          <Container>
            <h1 className="fw-bold">Welcome to TechStore</h1>
            <p className="text-muted">
              Your one-stop shop for the latest tech gadgets.
            </p>
          </Container>
        </section>

        {/* Products Section */}
        <section id="products">
          <ProductSection />
        </section>

        {/* About Section */}
        <section id="about" className="py-5 bg-white">
          <Container>
            <h2 className="fw-bold mb-3">About Us</h2>
            <p className="text-muted mb-2">
              TechStore is your trusted destination for cutting-edge technology
              and premium gadgets. We bring you carefully curated products
              designed to enhance your digital lifestyle.
            </p>
            <p className="text-muted">
              From smart devices to everyday tech essentials, our goal is to
              deliver innovation, quality, and affordability — all in one place.
            </p>
          </Container>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-5 bg-light">
          <Container>
            <h2 className="fw-bold mb-3">Contact Us</h2>
            <p className="text-muted mb-3">
              We'd love to hear from you! Reach out for support, queries, or
              feedback.
            </p>

            <ul className="list-unstyled text-muted">
              <li><strong>Email:</strong> support@techstore.com</li>
              <li><strong>Phone:</strong> +91 98765 43210</li>
              <li><strong>Location:</strong> Ghaziabad, Uttar Pradesh, India</li>
              <li><strong>Working Hours:</strong> Mon - Sat (10 AM - 7 PM)</li>
            </ul>
          </Container>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-dark text-light py-4 mt-auto">
        <Container className="text-center">
          <p className="mb-1 fw-semibold">TechStore</p>
          <small className="text-muted d-block">
            Your one-stop destination for modern tech gadgets.
          </small>

          <div className="my-2">
            <a href="#home" className="text-light me-3 text-decoration-none">
              Home
            </a>
            <a href="#products" className="text-light me-3 text-decoration-none">
              Products
            </a>
            <a href="#about" className="text-light me-3 text-decoration-none">
              About
            </a>
            <a href="#contact" className="text-light text-decoration-none">
              Contact
            </a>
          </div>

          <small className="d-block mt-2">
            © {new Date().getFullYear()} TechStore. All rights reserved.
          </small>
        </Container>
      </footer>
    </div>
  );
}