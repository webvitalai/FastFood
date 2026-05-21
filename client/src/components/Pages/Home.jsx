import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Container, Row, Col, Button, Card, Offcanvas } from "react-bootstrap";
import {
  FaBars,
  FaShoppingCart,
  FaStar,
  FaMotorcycle,
  FaFacebookF,
  FaInstagram,
  FaTiktok,
  FaTwitter,
  FaPlus,
  FaMinus,
  FaTrash,
} from "react-icons/fa";

const Home = () => {
  const [show, setShow] = useState(false);
  const [showCart, setShowCart] = useState(false);
  const [cart, setCart] = useState([]);

  const LOGO = "/Images/Logo.png";

  const menuItems = [
    {
      id: 1,
      title: "Cheese Burger",
      price: 8.99,
      img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=900&auto=format&fit=crop",
    },
    {
      id: 2,
      title: "Italian Pizza",
      price: 12.99,
      img: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?q=80&w=900&auto=format&fit=crop",
    },
    {
      id: 3,
      title: "Crispy Fries",
      price: 4.99,
      img: "https://images.unsplash.com/photo-1576107232684-1279f390859f?q=80&w=900&auto=format&fit=crop",
    },
    {
      id: 4,
      title: "Fried Chicken",
      price: 10.99,
      img: "https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?q=80&w=900&auto=format&fit=crop",
    },
  ];

  const familyDeal = {
    id: 100,
    title: "Family Combo Deal",
    price: 24.99,
    img: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=900&auto=format&fit=crop",
  };

  const addToCart = (item) => {
    setCart((prev) => {
      const exists = prev.find((cartItem) => cartItem.id === item.id);
      if (exists) {
        return prev.map((cartItem) =>
          cartItem.id === item.id
            ? { ...cartItem, qty: cartItem.qty + 1 }
            : cartItem
        );
      }
      return [...prev, { ...item, qty: 1 }];
    });
    setShowCart(true);
  };

  const increaseQty = (id) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, qty: item.qty + 1 } : item
      )
    );
  };

  const decreaseQty = (id) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, qty: item.qty - 1 } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const removeItem = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const deliveryFee = cart.length > 0 ? 2.5 : 0;
  const total = subtotal + deliveryFee;

  return (
    <>
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          font-family: Arial, sans-serif;
          background: #101010;
          overflow-x: hidden;
        }

        .page-wrapper {
          background: #101010;
          color: #fff;
          overflow-x: hidden;
        }

        .main-header {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          z-index: 999;
          padding: 10px 0;
          background: rgba(15, 15, 15, 0.88);
          backdrop-filter: blur(14px);
          border-bottom: 1px solid rgba(255,255,255,0.08);
        }

        .logo {
          display: flex;
          align-items: center;
          gap: 12px;
          color: #fff;
          text-decoration: none;
        }

        .logo-img {
          width: 72px;
          height: 72px;
          object-fit: contain;
          filter: drop-shadow(0 0 10px rgba(255,183,3,0.35));
        }

        .logo-text {
          display: flex;
          flex-direction: column;
          line-height: 1;
        }

        .logo-main {
          font-size: 30px;
          font-weight: 900;
          color: #fff;
          text-transform: uppercase;
          letter-spacing: -1px;
        }

        .logo-sub {
          margin-top: 6px;
          color: #fff;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 3px;
          text-transform: uppercase;
        }

        .logo-main span {
          color: #ffb703;
        }

        .nav-links {
          display: flex;
          align-items: center;
          gap: 26px;
        }

        .nav-links a {
          color: #fff;
          text-decoration: none;
          font-weight: 600;
          transition: 0.3s;
        }

        .nav-links a:hover {
          color: #ffb703;
        }

        .header-actions {
          display: flex;
          align-items: center;
          gap: 14px;
        }

        .cart-btn {
          width: 45px;
          height: 45px;
          border-radius: 50%;
          border: none;
          background: #fff;
          color: #fb5607;
          position: relative;
          transition: 0.3s;
        }

        .cart-btn:hover {
          background: #ffb703;
          transform: translateY(-3px);
        }

        .cart-btn span,
        .floating-cart span {
          position: absolute;
          top: -5px;
          right: -5px;
          background: #fb5607;
          color: #fff;
          width: 22px;
          height: 22px;
          border-radius: 50%;
          font-size: 12px;
          font-weight: 900;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .order-btn {
          background: linear-gradient(135deg, #ffb703, #fb5607) !important;
          border: none !important;
          color: #111 !important;
          font-weight: 800 !important;
          border-radius: 50px !important;
          padding: 12px 26px !important;
          box-shadow: 0 10px 25px rgba(251,86,7,0.35);
          transition: 0.3s !important;
        }

        .order-btn:hover {
          transform: translateY(-3px);
        }

        .menu-toggle {
          display: none;
          background: none;
          border: none;
          color: #fff;
          font-size: 28px;
        }

        .hero {
          min-height: 100vh;
          padding: 150px 0 80px;
          background:
            radial-gradient(circle at top left, rgba(255,183,3,0.2), transparent 35%),
            linear-gradient(rgba(0,0,0,0.65), rgba(0,0,0,0.78)),
            url("https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1600&auto=format&fit=crop");
          background-size: cover;
          background-position: center;
          display: flex;
          align-items: center;
        }

        .hero-badge {
          display: inline-block;
          padding: 10px 20px;
          border-radius: 50px;
          background: rgba(255,255,255,0.12);
          color: #ffb703;
          font-weight: 700;
          margin-bottom: 20px;
        }

        .hero-title {
          font-size: 72px;
          font-weight: 900;
          line-height: 1.05;
          margin-bottom: 24px;
        }

        .hero-title span {
          color: #ffb703;
        }

        .hero-text {
          font-size: 19px;
          color: #ddd;
          line-height: 1.8;
          max-width: 620px;
          margin-bottom: 34px;
        }

        .hero-buttons {
          display: flex;
          gap: 16px;
          flex-wrap: wrap;
        }

        .outline-btn {
          border: 2px solid #fff !important;
          background: transparent !important;
          color: #fff !important;
          border-radius: 50px !important;
          padding: 12px 26px !important;
          font-weight: 700 !important;
        }

        .hero-image-box {
          position: relative;
          animation: floatFood 4s ease-in-out infinite;
        }

        .hero-food-img {
          width: 100%;
          border-radius: 35px;
          box-shadow: 0 30px 80px rgba(0,0,0,0.55);
        }

        .floating-card {
          position: absolute;
          bottom: 30px;
          left: -25px;
          background: rgba(255,255,255,0.12);
          backdrop-filter: blur(14px);
          padding: 18px 22px;
          border-radius: 22px;
          border: 1px solid rgba(255,255,255,0.15);
        }

        .section-padding {
          padding: 90px 0;
        }

        .section-title {
          text-align: center;
          margin-bottom: 55px;
        }

        .section-title h2 {
          font-size: 46px;
          font-weight: 900;
          margin-bottom: 12px;
        }

        .section-title span {
          color: #ffb703;
        }

        .section-title p {
          color: #bdbdbd;
          max-width: 620px;
          margin: auto;
        }

        .feature-card {
          background: #181818;
          padding: 35px 25px;
          border-radius: 28px;
          text-align: center;
          border: 1px solid rgba(255,255,255,0.08);
          height: 100%;
          transition: 0.4s;
        }

        .feature-card:hover {
          transform: translateY(-12px);
          border-color: rgba(255,183,3,0.4);
        }

        .feature-icon {
          width: 72px;
          height: 72px;
          margin: 0 auto 22px;
          border-radius: 50%;
          background: linear-gradient(135deg, #ffb703, #fb5607);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #111;
          font-size: 28px;
        }

        .menu-card {
          background: #181818 !important;
          border: 1px solid rgba(255,255,255,0.08) !important;
          border-radius: 30px !important;
          overflow: hidden;
          color: #fff !important;
          height: 100%;
          transition: 0.4s;
        }

        .menu-card:hover {
          transform: translateY(-12px) scale(1.02);
          box-shadow: 0 25px 70px rgba(251,86,7,0.25);
        }

        .menu-img-wrap {
          height: 240px;
          overflow: hidden;
        }

        .menu-img-wrap img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: 0.4s;
        }

        .menu-card:hover img {
          transform: scale(1.08);
        }

        .price {
          color: #ffb703;
          font-size: 24px;
          font-weight: 900;
        }

        .deal-section {
          background:
            linear-gradient(135deg, rgba(251,86,7,0.9), rgba(255,183,3,0.85)),
            url("https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1600&auto=format&fit=crop");
          background-size: cover;
          background-position: center;
          padding: 90px 0;
        }

        .deal-box h2 {
          font-size: 52px;
          font-weight: 900;
          color: #111;
        }

        .deal-box p {
          color: #1a1a1a;
          font-size: 18px;
          max-width: 600px;
        }

        .testimonial-card {
          background: #181818;
          padding: 30px;
          border-radius: 26px;
          border: 1px solid rgba(255,255,255,0.08);
          height: 100%;
          transition: 0.3s;
        }

        .testimonial-card:hover {
          transform: translateY(-10px);
        }

        .stars {
          color: #ffb703;
          margin-bottom: 15px;
        }

        .food-footer {
          background: #070707;
          padding: 80px 0 25px;
          border-top: 1px solid rgba(255,255,255,0.08);
        }

        .footer-brand {
          display: flex;
          align-items: center;
          gap: 14px;
          margin-bottom: 18px;
        }

        .footer-logo-img {
          width: 82px;
          height: 82px;
          object-fit: contain;
          filter: drop-shadow(0 0 10px rgba(255,183,3,0.35));
        }

        .footer-logo {
          font-size: 34px;
          font-weight: 900;
          color: #fff;
          line-height: 1;
          text-transform: uppercase;
        }

        .footer-logo span {
          color: #ffb703;
        }

        .footer-tag {
          margin-top: 6px;
          color: #fff;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 3px;
          text-transform: uppercase;
        }

        .footer-text,
        .footer-links a,
        .footer-contact p {
          color: #bdbdbd;
          text-decoration: none;
          line-height: 1.8;
        }

        .footer-links {
          list-style: none;
          padding: 0;
        }

        .footer-links li {
          margin-bottom: 12px;
        }

        .footer-title {
          font-size: 22px;
          font-weight: 800;
          margin-bottom: 22px;
        }

        .socials {
          display: flex;
          gap: 12px;
          margin-top: 22px;
        }

        .socials a {
          width: 42px;
          height: 42px;
          background: rgba(255,255,255,0.08);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #fff;
          transition: 0.3s;
        }

        .socials a:hover {
          background: linear-gradient(135deg, #ffb703, #fb5607);
          color: #111;
          transform: translateY(-5px);
        }

        .footer-bottom {
          margin-top: 55px;
          padding-top: 22px;
          border-top: 1px solid rgba(255,255,255,0.08);
          text-align: center;
          color: #999;
        }

        .offcanvas {
          background: #111 !important;
          color: #fff !important;
        }

        .offcanvas-title {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .offcanvas-logo {
          width: 66px;
          height: 66px;
          object-fit: contain;
        }

        .offcanvas-brand {
          color: #fff;
          font-size: 26px;
          font-weight: 900;
          text-transform: uppercase;
        }

        .offcanvas-brand span {
          color: #ffb703;
        }

        .btn-close {
          filter: invert(1);
        }

        .mobile-nav a {
          display: block;
          color: #fff;
          text-decoration: none;
          background: rgba(255,255,255,0.06);
          padding: 15px;
          border-radius: 14px;
          margin-bottom: 12px;
          font-weight: 700;
        }

        .floating-cart {
          position: fixed;
          right: 24px;
          bottom: 24px;
          width: 62px;
          height: 62px;
          border-radius: 50%;
          border: none;
          background: linear-gradient(135deg, #ffb703, #fb5607);
          color: #111;
          font-size: 24px;
          z-index: 998;
          box-shadow: 0 18px 45px rgba(251,86,7,0.45);
          transition: 0.3s;
        }

        .floating-cart:hover {
          transform: translateY(-5px) scale(1.05);
        }

        .cart-title {
          font-weight: 900;
          font-size: 26px;
        }

        .cart-item {
          display: flex;
          gap: 12px;
          background: #1b1b1b;
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 20px;
          padding: 14px;
          margin-bottom: 14px;
        }

        .cart-item img {
          width: 78px;
          height: 78px;
          object-fit: cover;
          border-radius: 16px;
        }

        .cart-info {
          flex: 1;
        }

        .cart-info h5 {
          font-size: 16px;
          font-weight: 900;
          margin-bottom: 5px;
        }

        .cart-price {
          color: #ffb703;
          font-weight: 900;
          margin-bottom: 8px;
        }

        .qty-row {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .qty-btn {
          width: 30px;
          height: 30px;
          border-radius: 50%;
          border: none;
          background: #ffb703;
          color: #111;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 12px;
        }

        .remove-btn {
          width: 34px;
          height: 34px;
          border-radius: 50%;
          border: none;
          background: rgba(251,86,7,0.15);
          color: #fb5607;
          margin-left: auto;
        }

        .cart-summary {
          border-top: 1px solid rgba(255,255,255,0.08);
          padding-top: 20px;
          margin-top: 20px;
        }

        .summary-row {
          display: flex;
          justify-content: space-between;
          margin-bottom: 12px;
          color: #ddd;
        }

        .summary-row.total {
          font-size: 22px;
          font-weight: 900;
          color: #ffb703;
        }

        .empty-cart {
          text-align: center;
          padding: 60px 20px;
          color: #bdbdbd;
        }

        .empty-cart svg {
          font-size: 52px;
          color: #ffb703;
          margin-bottom: 18px;
        }

        @keyframes floatFood {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }

        @media (max-width: 991px) {
          .nav-links,
          .header-actions {
            display: none;
          }

          .menu-toggle {
            display: block;
          }

          .hero {
            text-align: center;
            padding-top: 135px;
          }

          .hero-title {
            font-size: 52px;
          }

          .hero-text {
            margin-left: auto;
            margin-right: auto;
          }

          .hero-buttons {
            justify-content: center;
          }

          .hero-image-box {
            margin-top: 45px;
          }

          .floating-card {
            left: 15px;
            bottom: 15px;
          }
        }

        @media (max-width: 576px) {
          .main-header {
            padding: 8px 0;
          }

          .logo-img {
            width: 58px;
            height: 58px;
          }

          .logo-main {
            font-size: 22px;
          }

          .logo-sub {
            font-size: 10px;
            letter-spacing: 2px;
          }

          .hero {
            min-height: auto;
            padding: 120px 0 60px;
          }

          .hero-title {
            font-size: 38px;
          }

          .hero-text {
            font-size: 15px;
            line-height: 1.7;
          }

          .hero-buttons .btn {
            width: 100%;
          }

          .section-padding {
            padding: 60px 0;
          }

          .section-title h2 {
            font-size: 34px;
          }

          .menu-img-wrap {
            height: 210px;
          }

          .deal-box h2 {
            font-size: 36px;
          }

          .deal-box p {
            font-size: 15px;
          }

          .food-footer {
            padding-top: 60px;
          }

          .footer-brand {
            align-items: flex-start;
          }

          .footer-logo-img {
            width: 68px;
            height: 68px;
          }

          .footer-logo {
            font-size: 28px;
          }

          .floating-cart {
            right: 16px;
            bottom: 16px;
            width: 56px;
            height: 56px;
          }

          .cart-item img {
            width: 68px;
            height: 68px;
          }
        }
      `}</style>

      <div className="page-wrapper">
        <header className="main-header">
          <Container>
            <div className="d-flex justify-content-between align-items-center">
              <a href="#home" className="logo">
                <img src={LOGO} alt="Fast Food Logo" className="logo-img" />
                <div className="logo-text">
                  <div className="logo-main">
                    Fast <span>Bite</span>
                  </div>
                  <div className="logo-sub">Hot & Fresh</div>
                </div>
              </a>

              <nav className="nav-links">
                <a href="#home">Home</a>
                <a href="#menu">Menu</a>
                <a href="#deals">Deals</a>
                <a href="#about">About</a>
                <a href="#contact">Contact</a>
              </nav>

              <div className="header-actions">
                <button className="cart-btn" onClick={() => setShowCart(true)}>
                  <FaShoppingCart />
                  <span>{cartCount}</span>
                </button>

                <Button
                  className="order-btn"
                  onClick={() =>
                    document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" })
                  }
                >
                  Order Now
                </Button>
              </div>

              <button className="menu-toggle" onClick={() => setShow(true)}>
                <FaBars />
              </button>
            </div>
          </Container>
        </header>

        <Offcanvas show={show} onHide={() => setShow(false)} placement="end">
          <Offcanvas.Header closeButton>
            <Offcanvas.Title>
              <img src={LOGO} alt="Fast Food Logo" className="offcanvas-logo" />
              <div className="offcanvas-brand">
                Fast <span>Food</span>
              </div>
            </Offcanvas.Title>
          </Offcanvas.Header>

          <Offcanvas.Body>
            <div className="mobile-nav">
              <a onClick={() => setShow(false)} href="#home">Home</a>
              <a onClick={() => setShow(false)} href="#menu">Menu</a>
              <a onClick={() => setShow(false)} href="#deals">Deals</a>
              <a onClick={() => setShow(false)} href="#about">About</a>
              <a onClick={() => setShow(false)} href="#contact">Contact</a>
            </div>

            <Button
              className="order-btn w-100 mt-4"
              onClick={() => {
                setShow(false);
                document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Order Now
            </Button>
          </Offcanvas.Body>
        </Offcanvas>

        <section className="hero" id="home">
          <Container>
            <Row className="align-items-center">
              <Col lg={6}>
                <div className="hero-badge">🍔 Fresh Food • Fast Delivery</div>
                <h1 className="hero-title">
                  Hot & Fresh <span>Fast Food</span> Delivered
                </h1>
                <p className="hero-text">
                  Enjoy juicy burgers, crispy fries, cheesy pizzas and delicious
                  meals made fresh every day with premium ingredients.
                </p>

                <div className="hero-buttons">
                  <Button
                    className="order-btn"
                    onClick={() =>
                      document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" })
                    }
                  >
                    Order Food Now
                  </Button>

                  <Button
                    className="outline-btn"
                    onClick={() =>
                      document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" })
                    }
                  >
                    View Full Menu
                  </Button>
                </div>
              </Col>

              <Col lg={6}>
                <div className="hero-image-box">
                  <img
                    className="hero-food-img"
                    src="https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=900&auto=format&fit=crop"
                    alt="Fast Food"
                  />
                  <div className="floating-card">
                    <h5 className="mb-1">30 Min Delivery</h5>
                    <small>
                      <FaMotorcycle /> Hot & fresh at your door
                    </small>
                  </div>
                </div>
              </Col>
            </Row>
          </Container>
        </section>

        <section className="section-padding">
          <Container>
            <div className="section-title">
              <h2>
                Why Choose <span>Us?</span>
              </h2>
              <p>Fresh taste, quick service and premium fast food experience.</p>
            </div>

            <Row className="g-4">
              <Col lg={4} md={6}>
                <div className="feature-card">
                  <div className="feature-icon">🍔</div>
                  <h4>Fresh Ingredients</h4>
                  <p>We prepare every meal with fresh and quality ingredients.</p>
                </div>
              </Col>

              <Col lg={4} md={6}>
                <div className="feature-card">
                  <div className="feature-icon"><FaMotorcycle /></div>
                  <h4>Fast Delivery</h4>
                  <p>Quick delivery service to keep your food hot and tasty.</p>
                </div>
              </Col>

              <Col lg={4} md={6}>
                <div className="feature-card">
                  <div className="feature-icon">🔥</div>
                  <h4>Hot Deals</h4>
                  <p>Enjoy amazing combo offers and daily discount deals.</p>
                </div>
              </Col>
            </Row>
          </Container>
        </section>

        <section className="section-padding" id="menu">
          <Container>
            <div className="section-title">
              <h2>
                Popular <span>Menu</span>
              </h2>
              <p>Customer favorite meals with delicious taste and fair prices.</p>
            </div>

            <Row className="g-4">
              {menuItems.map((item) => (
                <Col lg={3} md={6} sm={6} key={item.id}>
                  <Card className="menu-card">
                    <div className="menu-img-wrap">
                      <Card.Img variant="top" src={item.img} />
                    </div>

                    <Card.Body>
                      <div className="stars">
                        <FaStar /> <FaStar /> <FaStar /> <FaStar /> <FaStar />
                      </div>

                      <Card.Title>{item.title}</Card.Title>

                      <div className="d-flex justify-content-between align-items-center mt-3">
                        <span className="price">${item.price.toFixed(2)}</span>

                        <Button className="order-btn" onClick={() => addToCart(item)}>
                          <FaPlus style={{ marginRight: "6px" }} />
                          Add
                        </Button>
                      </div>
                    </Card.Body>
                  </Card>
                </Col>
              ))}
            </Row>
          </Container>
        </section>

        <section className="deal-section" id="deals">
          <Container>
            <Row>
              <Col lg={7}>
                <div className="deal-box">
                  <h2>Get 30% Off On Family Combo</h2>
                  <p>
                    Order your favorite burgers, pizza, fries and drinks in one
                    special combo deal. Perfect for friends and family.
                  </p>

                  <Button className="order-btn mt-3" onClick={() => addToCart(familyDeal)}>
                    <FaPlus style={{ marginRight: "6px" }} />
                    Grab Deal Now
                  </Button>
                </div>
              </Col>
            </Row>
          </Container>
        </section>

        <section className="section-padding" id="about">
          <Container>
            <Row className="align-items-center g-5">
              <Col lg={6}>
                <img
                  className="w-100 rounded-5"
                  src="https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=1200&auto=format&fit=crop"
                  alt="Restaurant"
                />
              </Col>

              <Col lg={6}>
                <div className="section-title text-lg-start text-center mb-4">
                  <h2>
                    About <span>FastFood</span>
                  </h2>
                  <p className="mx-lg-0">
                    We are passionate about serving high-quality fast food with
                    bold flavors, fresh ingredients and friendly service.
                  </p>
                </div>

                <p style={{ color: "#ccc", lineHeight: "1.9" }}>
                  From mouthwatering burgers to cheesy pizzas and crispy sides,
                  our food is made to satisfy cravings and deliver a premium
                  fast food experience for every customer.
                </p>

                <Button className="order-btn mt-3">Learn More</Button>
              </Col>
            </Row>
          </Container>
        </section>

        <section className="section-padding">
          <Container>
            <div className="section-title">
              <h2>
                Customer <span>Reviews</span>
              </h2>
              <p>What our happy customers say about our food and service.</p>
            </div>

            <Row className="g-4">
              {["Jhon Doe", "Alex", "Emma Wilson"].map((name, index) => (
                <Col lg={4} md={6} key={index}>
                  <div className="testimonial-card">
                    <div className="stars">
                      <FaStar /> <FaStar /> <FaStar /> <FaStar /> <FaStar />
                    </div>
                    <p>
                      “Amazing taste, fast delivery and the food was fresh.
                      Highly recommended!”
                    </p>
                    <h5>— {name}</h5>
                  </div>
                </Col>
              ))}
            </Row>
          </Container>
        </section>

        <footer className="food-footer" id="contact">
          <Container>
            <Row className="gy-5">
              <Col lg={4} md={6}>
                <div className="footer-brand">
                  <img src={LOGO} alt="Fast Food Logo" className="footer-logo-img" />
                  <div>
                    <h2 className="footer-logo">
                      Fast<span> Bite</span>
                    </h2>
                    <div className="footer-tag">Hot & Fresh</div>
                  </div>
                </div>

                <p className="footer-text">
                  Premium fast food restaurant serving fresh burgers, pizzas,
                  fries and delicious meals with fast delivery.
                </p>

                <div className="socials">
                  <a href="#"><FaFacebookF /></a>
                  <a href="#"><FaInstagram /></a>
                  <a href="#"><FaTiktok /></a>
                  <a href="#"><FaTwitter /></a>
                </div>
              </Col>

              <Col lg={2} md={6}>
                <h4 className="footer-title">Links</h4>
                <ul className="footer-links">
                  <li><a href="#home">Home</a></li>
                  <li><a href="#menu">Menu</a></li>
                  <li><a href="#deals">Deals</a></li>
                  <li><a href="#about">About</a></li>
                </ul>
              </Col>

              <Col lg={3} md={6}>
                <h4 className="footer-title">Menu</h4>
                <ul className="footer-links">
                  <li><a href="#menu">Burgers</a></li>
                  <li><a href="#menu">Pizza</a></li>
                  <li><a href="#menu">Fries</a></li>
                  <li><a href="#menu">Cold Drinks</a></li>
                </ul>
              </Col>

              <Col lg={3} md={6}>
                <h4 className="footer-title">Contact</h4>
                <div className="footer-contact">
                  <p>📍 129 Lemon st, London E1 8EY, United Kingdom</p>
                  <p>📞 +44 207 680 0696</p>
                  <p>📧 info@fastfood.com</p>
                  <p>🕒 10AM - 12AM</p>
                </div>
              </Col>
            </Row>

            <div className="footer-bottom">
              © 2026 Fastfood. All Rights Reserved.
            </div>
          </Container>
        </footer>

        <button className="floating-cart" onClick={() => setShowCart(true)}>
          <FaShoppingCart />
          <span>{cartCount}</span>
        </button>

        <Offcanvas show={showCart} onHide={() => setShowCart(false)} placement="end">
          <Offcanvas.Header closeButton>
            <Offcanvas.Title className="cart-title">Your Cart</Offcanvas.Title>
          </Offcanvas.Header>

          <Offcanvas.Body>
            {cart.length === 0 ? (
              <div className="empty-cart">
                <FaShoppingCart />
                <h4>Your cart is empty</h4>
                <p>Add food items to see quantity, price and total bill.</p>
              </div>
            ) : (
              <>
                {cart.map((item) => (
                  <div className="cart-item" key={item.id}>
                    <img src={item.img} alt={item.title} />

                    <div className="cart-info">
                      <h5>{item.title}</h5>
                      <div className="cart-price">
                        ${(item.price * item.qty).toFixed(2)}
                      </div>

                      <div className="qty-row">
                        <button className="qty-btn" onClick={() => decreaseQty(item.id)}>
                          <FaMinus />
                        </button>

                        <strong>{item.qty}</strong>

                        <button className="qty-btn" onClick={() => increaseQty(item.id)}>
                          <FaPlus />
                        </button>

                        <button className="remove-btn" onClick={() => removeItem(item.id)}>
                          <FaTrash />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}

                <div className="cart-summary">
                  <div className="summary-row">
                    <span>Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>

                  <div className="summary-row">
                    <span>Delivery Fee</span>
                    <span>${deliveryFee.toFixed(2)}</span>
                  </div>

                  <div className="summary-row total">
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                  </div>

                  <Button className="order-btn w-100 mt-3">
                    Checkout Order
                  </Button>
                </div>
              </>
            )}
          </Offcanvas.Body>
        </Offcanvas>
      </div>
    </>
  );
};

export default Home;