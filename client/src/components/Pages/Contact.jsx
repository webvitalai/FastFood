import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Container, Row, Col, Button, Form } from "react-bootstrap";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock,
  FaFacebookF,
  FaInstagram,
  FaTiktok,
  FaWhatsapp,
} from "react-icons/fa";

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);

    setTimeout(() => {
      setSubmitted(false);
      setForm({
        name: "",
        phone: "",
        email: "",
        message: "",
      });
    }, 2500);
  };

  return (
    <>
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          background: #101010;
          font-family: Arial, sans-serif;
          overflow-x: hidden;
        }

        .contact-page {
          min-height: 100vh;
          background: #101010;
          color: #fff;
          overflow-x: hidden;
        }

        .contact-hero {
          padding: 150px 0 85px;
          text-align: center;
          background:
            linear-gradient(rgba(0,0,0,0.72), rgba(0,0,0,0.86)),
            url("https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=1600&auto=format&fit=crop");
          background-size: cover;
          background-position: center;
        }

        .contact-badge {
          display: inline-block;
          padding: 10px 22px;
          border-radius: 50px;
          background: rgba(255,255,255,0.12);
          color: #ffb703;
          font-weight: 900;
          margin-bottom: 22px;
          backdrop-filter: blur(10px);
          animation: fadeUp 0.8s ease forwards;
        }

        .contact-hero h1 {
          font-size: 68px;
          font-weight: 900;
          margin-bottom: 18px;
          animation: fadeUp 1s ease forwards;
        }

        .contact-hero h1 span {
          color: #ffb703;
        }

        .contact-hero p {
          color: #ddd;
          max-width: 720px;
          margin: auto;
          font-size: 18px;
          line-height: 1.8;
          animation: fadeUp 1.2s ease forwards;
        }

        .contact-section {
          padding: 85px 0;
        }

        .contact-info-card {
          background: #181818;
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 28px;
          padding: 30px;
          height: 100%;
          transition: 0.4s;
          animation: fadeUp 0.9s ease forwards;
        }

        .contact-info-card:hover {
          transform: translateY(-10px);
          border-color: rgba(255,183,3,0.45);
          box-shadow: 0 25px 65px rgba(251,86,7,0.18);
        }

        .info-icon {
          width: 68px;
          height: 68px;
          border-radius: 22px;
          background: linear-gradient(135deg, #ffb703, #fb5607);
          color: #111;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 26px;
          margin-bottom: 20px;
        }

        .contact-info-card h4 {
          font-weight: 900;
          margin-bottom: 10px;
        }

        .contact-info-card p,
        .contact-info-card a {
          color: #cfcfcf;
          text-decoration: none;
          line-height: 1.8;
          margin: 0;
        }

        .form-wrapper {
          background: #181818;
          border-radius: 34px;
          padding: 38px;
          border: 1px solid rgba(255,255,255,0.08);
          box-shadow: 0 25px 70px rgba(0,0,0,0.3);
          animation: fadeUp 1s ease forwards;
        }

        .form-title h2 {
          font-size: 42px;
          font-weight: 900;
          margin-bottom: 12px;
        }

        .form-title h2 span {
          color: #ffb703;
        }

        .form-title p {
          color: #bdbdbd;
          line-height: 1.8;
          margin-bottom: 28px;
        }

        .form-control {
          background: #101010 !important;
          border: 1px solid rgba(255,255,255,0.12) !important;
          color: #fff !important;
          border-radius: 16px !important;
          padding: 14px 16px !important;
          box-shadow: none !important;
        }

        .form-control:focus {
          border-color: #ffb703 !important;
        }

        .form-control::placeholder {
          color: #888;
        }

        .form-label {
          color: #fff;
          font-weight: 700;
          margin-bottom: 8px;
        }

        textarea.form-control {
          min-height: 150px;
          resize: none;
        }

        .submit-btn {
          width: 100%;
          background: linear-gradient(135deg, #ffb703, #fb5607) !important;
          border: none !important;
          color: #111 !important;
          font-weight: 900 !important;
          border-radius: 50px !important;
          padding: 15px !important;
          margin-top: 8px;
          transition: 0.3s !important;
        }

        .submit-btn:hover {
          transform: translateY(-3px);
          box-shadow: 0 15px 35px rgba(251,86,7,0.35);
        }

        .success-message {
          background: rgba(255,183,3,0.12);
          border: 1px solid rgba(255,183,3,0.35);
          color: #ffb703;
          padding: 14px 18px;
          border-radius: 16px;
          margin-top: 18px;
          font-weight: 800;
          text-align: center;
        }

        .map-box {
          margin-top: 60px;
          border-radius: 34px;
          overflow: hidden;
          border: 1px solid rgba(255,255,255,0.08);
          box-shadow: 0 25px 70px rgba(0,0,0,0.35);
          animation: fadeUp 1.1s ease forwards;
        }

        .map-box iframe {
          width: 100%;
          height: 420px;
          border: 0;
          display: block;
          filter: grayscale(20%) contrast(95%);
        }

        .social-box {
          background:
            linear-gradient(135deg, rgba(255,183,3,0.95), rgba(251,86,7,0.92));
          color: #111;
          border-radius: 34px;
          padding: 40px;
          margin-top: 60px;
          text-align: center;
          animation: fadeUp 1.2s ease forwards;
        }

        .social-box h2 {
          font-size: 40px;
          font-weight: 900;
          margin-bottom: 12px;
        }

        .social-box p {
          font-weight: 600;
          max-width: 650px;
          margin: 0 auto 25px;
          line-height: 1.8;
        }

        .social-icons {
          display: flex;
          justify-content: center;
          gap: 14px;
          flex-wrap: wrap;
        }

        .social-icons a {
          width: 48px;
          height: 48px;
          border-radius: 50%;
          background: #111;
          color: #fff;
          display: flex;
          align-items: center;
          justify-content: center;
          text-decoration: none;
          transition: 0.3s;
        }

        .social-icons a:hover {
          transform: translateY(-6px);
          background: #fff;
          color: #fb5607;
        }

        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(35px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (max-width: 991px) {
          .contact-hero h1 {
            font-size: 52px;
          }

          .form-wrapper {
            margin-top: 35px;
          }
        }

        @media (max-width: 576px) {
          .contact-hero {
            padding: 120px 0 60px;
          }

          .contact-hero h1 {
            font-size: 38px;
          }

          .contact-hero p {
            font-size: 15px;
          }

          .contact-section {
            padding: 60px 0;
          }

          .contact-info-card {
            padding: 24px;
          }

          .form-wrapper {
            padding: 24px;
            border-radius: 24px;
          }

          .form-title h2,
          .social-box h2 {
            font-size: 32px;
          }

          .map-box {
            border-radius: 24px;
            margin-top: 40px;
          }

          .map-box iframe {
            height: 320px;
          }

          .social-box {
            padding: 28px 20px;
            border-radius: 24px;
            margin-top: 40px;
          }
        }
      `}</style>

      <main className="contact-page">
        <section className="contact-hero">
          <Container>
            <div className="contact-badge">📞 Contact Us • Order Support • Fast Response</div>
            <h1>
              Get In <span>Touch</span>
            </h1>
            <p>
              Have a question, want to place an order, or need support? Contact
              FastBite and our team will respond quickly.
            </p>
          </Container>
        </section>

        <section className="contact-section">
          <Container>
            <Row className="g-4 mb-5">
              <Col lg={3} md={6}>
                <div className="contact-info-card">
                  <div className="info-icon">
                    <FaPhoneAlt />
                  </div>
                  <h4>Call Us</h4>
                  <a href="tel:+441234567890">+44 123 456 7890</a>
                </div>
              </Col>

              <Col lg={3} md={6}>
                <div className="contact-info-card">
                  <div className="info-icon">
                    <FaEnvelope />
                  </div>
                  <h4>Email Us</h4>
                  <a href="mailto:info@fastbite.com">info@fastbite.com</a>
                </div>
              </Col>

              <Col lg={3} md={6}>
                <div className="contact-info-card">
                  <div className="info-icon">
                    <FaMapMarkerAlt />
                  </div>
                  <h4>Location</h4>
                  <p>Manchester, United Kingdom</p>
                </div>
              </Col>

              <Col lg={3} md={6}>
                <div className="contact-info-card">
                  <div className="info-icon">
                    <FaClock />
                  </div>
                  <h4>Opening Hours</h4>
                  <p>10:00 AM - 12:00 AM</p>
                </div>
              </Col>
            </Row>

            <Row className="align-items-center g-5">
              <Col lg={6}>
                <div className="form-title">
                  <h2>
                    Send Us A <span>Message</span>
                  </h2>
                  <p>
                    Fill out the form below for food orders, delivery questions,
                    party bookings, complaints, or general support.
                  </p>
                </div>

                <div className="contact-info-card">
                  <h4>Quick Order Support</h4>
                  <p>
                    For urgent orders, call us directly or message us on WhatsApp
                    for faster response.
                  </p>

                  <Button
                    className="submit-btn mt-4"
                    as="a"
                    href="https://wa.me/441234567890"
                    target="_blank"
                  >
                    <FaWhatsapp style={{ marginRight: "8px" }} />
                    WhatsApp Order
                  </Button>
                </div>
              </Col>

              <Col lg={6}>
                <div className="form-wrapper">
                  <div className="form-title">
                    <h2>
                      Contact <span>Form</span>
                    </h2>
                    <p>Submit your details and we will get back to you.</p>
                  </div>

                  <Form onSubmit={handleSubmit}>
                    <Row>
                      <Col md={6}>
                        <Form.Group className="mb-3">
                          <Form.Label>Your Name</Form.Label>
                          <Form.Control
                            type="text"
                            name="name"
                            placeholder="Enter your name"
                            value={form.name}
                            onChange={handleChange}
                            required
                          />
                        </Form.Group>
                      </Col>

                      <Col md={6}>
                        <Form.Group className="mb-3">
                          <Form.Label>Phone Number</Form.Label>
                          <Form.Control
                            type="tel"
                            name="phone"
                            placeholder="Enter phone number"
                            value={form.phone}
                            onChange={handleChange}
                            required
                          />
                        </Form.Group>
                      </Col>
                    </Row>

                    <Form.Group className="mb-3">
                      <Form.Label>Email Address</Form.Label>
                      <Form.Control
                        type="email"
                        name="email"
                        placeholder="Enter email address"
                        value={form.email}
                        onChange={handleChange}
                        required
                      />
                    </Form.Group>

                    <Form.Group className="mb-3">
                      <Form.Label>Your Message</Form.Label>
                      <Form.Control
                        as="textarea"
                        name="message"
                        placeholder="Write your message..."
                        value={form.message}
                        onChange={handleChange}
                        required
                      />
                    </Form.Group>

                    <Button type="submit" className="submit-btn">
                      Send Message
                    </Button>

                    {submitted && (
                      <div className="success-message">
                        ✅ Message submitted successfully!
                      </div>
                    )}
                  </Form>
                </div>
              </Col>
            </Row>

            <div className="map-box">
              <iframe
                title="FastBite Location"
                src="https://www.google.com/maps?q=Manchester%20United%20Kingdom&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>

            <div className="social-box">
              <h2>Follow FastBite Online</h2>
              <p>
                Stay updated with our latest food deals, new menu items, offers,
                and delicious updates on social media.
              </p>

              <div className="social-icons">
                <a href="#"><FaFacebookF /></a>
                <a href="#"><FaInstagram /></a>
                <a href="#"><FaTiktok /></a>
                <a href="#"><FaWhatsapp /></a>
              </div>
            </div>
          </Container>
        </section>
      </main>
    </>
  );
};

export default Contact;