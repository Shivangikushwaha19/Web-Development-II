import React, { useState, useEffect } from "react";
import "./App.css";

function Header() {
  return (
    <header className="app-header py-5 text-white text-center">
      <div className="container">
        <h1 className="fw-bold">Grid System</h1>
        <p className="lead">
          Responsive Web Page using Bootstrap Grid System
        </p>
      </div>
    </header>
  );
}

function Navigation() {
  const scrollToSection = (id) => {
    document.getElementById(id).scrollIntoView({ behavior: "smooth" });
  };

  const handleServicesClick = () => {
    scrollToSection("services");
    window.dispatchEvent(new Event("showServices"));
  };

  return (
    <nav className="app-nav sticky-top bg-white shadow-sm">
      <div className="container py-2 d-flex justify-content-between align-items-center">
        <div className="fw-bold fs-5">My Website</div>

        <div>
          <button onClick={() => scrollToSection("home")} className="nav-btn">Home</button>
          <button onClick={() => scrollToSection("about")} className="nav-btn">About</button>
          <button onClick={handleServicesClick} className="nav-btn">Services</button>
          <button onClick={() => scrollToSection("contact")} className="nav-btn">Contact</button>
        </div>
      </div>
    </nav>
  );
}

function Content() {
  const [showServices, setShowServices] = useState(false);
  const [selectedService, setSelectedService] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [showLearnMore, setShowLearnMore] = useState(false);
  const [activeColumn, setActiveColumn] = useState(null);
  const [formData, setFormData] = useState({ name: "", email: "" });

  const servicesData = {
    "Web Design": {
      desc: "We create modern, responsive websites with user-friendly UI/UX design.",
      icon: "🎨"
    },
    "Development": {
      desc: "We build fast, scalable web applications using React and modern tools.",
      icon: "💻"
    },
    "SEO": {
      desc: "We improve your website ranking and visibility on search engines.",
      icon: "📈"
    },
    "Support": {
      desc: "We provide continuous maintenance and technical support.",
      icon: "🛠️"
    }
  };

  const columnData = {
    A: "This column demonstrates how Bootstrap stacks content on small screens and aligns them horizontally on larger screens using col-md-4.",
    B: "Bootstrap uses a 12-grid system. Each column here takes equal width ensuring proper spacing and responsive layout.",
    C: "This column shows responsiveness where layout adjusts automatically for mobile, tablet, and desktop screens."
  };

  useEffect(() => {
    const handler = () => setShowServices(true);
    window.addEventListener("showServices", handler);
    return () => window.removeEventListener("showServices", handler);
  }, []);

  const openModal = (service) => {
    setSelectedService(service);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setTimeout(() => setSelectedService(null), 300);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email) {
      alert("Please fill all fields");
    } else {
      alert(`Thank you ${formData.name}!`);
      setFormData({ name: "", email: "" });
    }
  };

  return (
    <main className="py-5">
      <div className="container">

        {/* HOME */}
        <section id="home" className="mb-5">
          <div className="row g-4">

            <div className="col-lg-8">
              <div className="card-box">
                <h3>Responsive Web Design</h3>
                <p>
                  Websites adapt automatically across devices using Bootstrap grid system.
                </p>

                <button
                  className="btn btn-primary"
                  onClick={() => setShowLearnMore(true)}
                >
                  Learn More
                </button>

                {showLearnMore && (
                  <div className="mt-3 p-3 bg-light rounded position-relative fade-in">
                    <button
                      className="btn-close position-absolute top-0 end-0 m-2"
                      onClick={() => setShowLearnMore(false)}
                    ></button>
                    <h5>About Responsive Design</h5>
                    <p>
                      Responsive design ensures websites adjust automatically to different screen sizes
                      using flexible grids, images, and layouts.
                    </p>
                  </div>
                )}
              </div>
            </div>

            <div className="col-lg-4">
              <div className="card-box bg-light">
                <h5>Key Features</h5>
                <ul>
                  <li>Mobile-first design</li>
                  <li>Flexible grid system</li>
                  <li>Responsive layout</li>
                </ul>
              </div>
            </div>

          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="mb-5">
          <h2 className="section-title">Bootstrap Columns</h2>

          <div className="row g-4">

            {["A", "B", "C"].map((col) => (
              <div className="col-md-4" key={col}>
                <div className="card-box">
                  <h5>Column {col}</h5>

                  <button
                    className="btn btn-primary btn-sm mb-2"
                    onClick={() =>
                      setActiveColumn(activeColumn === col ? null : col)
                    }
                  >
                    {activeColumn === col ? "Hide Info" : "View Info"}
                  </button>

                  {activeColumn === col && (
                    <div className="bg-light p-3 rounded position-relative fade-in">
                      <button
                        className="btn-close position-absolute top-0 end-0 m-2"
                        onClick={() => setActiveColumn(null)}
                      ></button>
                      <p>{columnData[col]}</p>
                    </div>
                  )}
                </div>
              </div>
            ))}

          </div>
        </section>

        {/* SERVICES */}
        <section id="services" className="mb-5">
          <h2 className="section-title">Main Services Area</h2>

          <div className="row g-4">

            <div className="col-xl-3">
              <div className="card-box">
                <h5>Sidebar</h5>
                <button
                  className="btn btn-outline-primary w-100"
                  onClick={() => setShowServices(!showServices)}
                >
                  Toggle Details
                </button>
              </div>
            </div>

            <div className="col-xl-9">
              <div className="card-box">

                <div className="row g-3">
                  {Object.keys(servicesData).map((s) => (
                    <div className="col-6" key={s}>
                      <button
                        className="mini-box w-100 border-0"
                        onClick={() => openModal(s)}
                      >
                        {servicesData[s].icon} {s}
                      </button>
                    </div>
                  ))}
                </div>

                {showServices && (
                  <div className="mt-3 p-3 bg-light rounded fade-in">
                    <h5>Service Details</h5>
                    <ul>
                      <li>Responsive Web Development</li>
                      <li>React & Bootstrap Integration</li>
                      <li>SEO Optimization</li>
                      <li>Technical Support</li>
                    </ul>
                  </div>
                )}

              </div>
            </div>

          </div>
        </section>

        {/* CONTACT */}
        <section id="contact">
          <h2 className="section-title">Contact Us</h2>

          <div className="row g-4">

            <div className="col-md-6">
              <div className="card-box">
                <form onSubmit={handleSubmit}>
                  <input
                    className="form-control mb-3"
                    placeholder="Name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                  />

                  <input
                    className="form-control mb-3"
                    placeholder="Email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                  />

                  <button className="btn btn-success w-100">Submit</button>
                </form>
              </div>
            </div>

            <div className="col-md-6">
              <div className="card-box bg-light">
                <h5>Get in Touch</h5>
                <p>Email: support@mywebsite.com</p>
                <p>Phone: +1 234 567 890</p>
                <p>Address: 123 Web Street, Tech City</p>
              </div>
            </div>

          </div>
        </section>

      </div>

      {/* MODAL */}
      {selectedService && (
        <div className={`custom-modal ${showModal ? "show" : ""}`} onClick={closeModal}>
          <div className="modal-content-custom" onClick={(e) => e.stopPropagation()}>
            <button className="btn-close float-end" onClick={closeModal}></button>
            <h4>
              {servicesData[selectedService].icon} {selectedService}
            </h4>
            <p>{servicesData[selectedService].desc}</p>
          </div>
        </div>
      )}
    </main>
  );
}

function Footer() {
  return (
    <footer className="app-footer text-center py-4">
      <p>© {new Date().getFullYear()} My Website. All rights reserved.</p>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <Navigation />
      <Content />
      <Footer />
    </>
  );
}