import { useState } from "react";
import { Badge, Button, Card, Col, Container, Row, Modal } from "react-bootstrap";

const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    desc: "Deep bass, noise cancellation, and all-day comfort.",
    price: "₹3999.99",
    badge: { variant: "success", text: "New" },
    image:
      "https://images.unsplash.com/photo-1545127398-14699f92334b?w=600&auto=format&fit=crop&q=60",
  },
  {
    id: 2,
    name: "Smartwatch Pro",
    desc: "Health tracking with a bright display and fast charging.",
    price: "₹25999.99",
    badge: { variant: "danger", text: "Sale" },
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 3,
    name: "Mechanical Keyboard",
    desc: "Tactile switches, RGB backlight, and durable build.",
    price: "₹499.99",
    badge: { variant: "success", text: "New" },
    image:
      "https://plus.unsplash.com/premium_photo-1664194583917-b0ba07c4ce2a?w=600&auto=format&fit=crop&q=60",
  },
  {
    id: 4,
    name: "4K Action Camera",
    desc: "Stabilized 4K video with waterproof performance.",
    price: "₹35999.99",
    badge: { variant: "danger", text: "Sale" },
    image:
      "https://images.unsplash.com/photo-1562878671-b3efe27953b9?w=600&auto=format&fit=crop&q=60",
  },
  {
    id: 5,
    name: "Gaming Mouse",
    desc: "Precision tracking with customizable DPI profiles.",
    price: "₹599.99",
    badge: { variant: "success", text: "New" },
    image:
      "https://images.unsplash.com/photo-1628832307345-7404b47f1751?w=600&auto=format&fit=crop&q=60",
  },
  {
    id: 6,
    name: "Portable SSD 1TB",
    desc: "Fast transfers for backups and on-the-go storage.",
    price: "₹27999.99",
    badge: { variant: "danger", text: "Sale" },
    image:
      "https://images.unsplash.com/photo-1721333084639-0f64b0583875?w=600&auto=format&fit=crop&q=60",
  },
];

export default function ProductSection() {
  const [show, setShow] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const handleClose = () => setShow(false);
  const handleShow = (product) => {
    setSelectedProduct(product);
    setShow(true);
  };

  return (
    <section id="products" className="py-5">
      <Container>
        <div className="mb-4">
          <h2 className="fw-bold">Featured Products</h2>
          <p className="text-muted mb-0">
            Browse the latest tech deals from TechStore.
          </p>
        </div>

        <Row xs={1} md={2} lg={3} className="g-4">
          {products.map((p) => (
            <Col key={p.id}>
              <Card className="h-100 shadow-sm border-0">
                <div className="position-relative">
                  <Card.Img
                    variant="top"
                    src={p.image}
                    alt={p.name}
                    style={{ height: 210, objectFit: "cover" }}
                  />
                  <div className="position-absolute" style={{ top: 12, left: 12 }}>
                    <Badge bg={p.badge.variant} className="px-3 py-2">
                      {p.badge.text}
                    </Badge>
                  </div>
                </div>

                <Card.Body className="d-flex flex-column">
                  <Card.Title className="mb-2">{p.name}</Card.Title>
                  <Card.Text className="text-muted">
                    {p.desc}
                  </Card.Text>

                  <div className="mt-auto d-flex align-items-center justify-content-between">
                    <div className="fw-bold fs-5">{p.price}</div>
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => handleShow(p)}
                    >
                      View Details
                    </Button>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>

        {/* Modal */}
        <Modal show={show} onHide={handleClose} centered>
          <Modal.Header closeButton>
            <Modal.Title>{selectedProduct?.name}</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            {selectedProduct && (
              <>
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  className="img-fluid mb-3"
                />
                <p className="text-muted">{selectedProduct.desc}</p>
                <h5 className="fw-bold">{selectedProduct.price}</h5>
              </>
            )}
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={handleClose}>
              Close
            </Button>
          </Modal.Footer>
        </Modal>
      </Container>
    </section>
  );
}
