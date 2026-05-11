import React, { useState } from "react";
import {
  Navbar,
  Nav,
  Container,
  Button,
  Offcanvas,
} from "react-bootstrap";
import {
  FaBars,
  FaTimes,
  FaShoppingCart,
  FaPhoneAlt,
} from "react-icons/fa";
import "bootstrap/dist/css/bootstrap.min.css";

const Header = () => {
  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  return (
    <>
      {/* ================= CSS ================= */}
      <style>{`
        *{
          margin:0;
          padding:0;
          box-sizing:border-box;
        }

        body{
          font-family: Arial, sans-serif;
          background:#0f0f0f;
        }

        .food-navbar{
          background: rgba(15,15,15,0.92);
          backdrop-filter: blur(12px);
          padding: 15px 0;
          position: fixed;
          width:100%;
          top:0;
          z-index:999;
          border-bottom:1px solid rgba(255,255,255,0.08);
        }

        .food-logo{
          font-size: 34px;
          font-weight: 900;
          color: #fff !important;
          text-decoration:none;
          letter-spacing:-1px;
        }

        .food-logo span{
          color:#ffb703;
        }

        .desktop-nav{
          display:flex;
          align-items:center;
          gap:12px;
        }

        .desktop-nav a{
          color:#fff !important;
          text-decoration:none;
          font-size:16px;
          font-weight:600;
          padding:10px 14px;
          position:relative;
          transition:0.3s;
        }

        .desktop-nav a:hover{
          color:#ffb703 !important;
        }

        .desktop-nav a::after{
          content:"";
          position:absolute;
          bottom:0;
          left:14px;
          width:0%;
          height:3px;
          border-radius:20px;
          background:linear-gradient(90deg,#ffb703,#fb5607);
          transition:0.3s;
        }

        .desktop-nav a:hover::after{
          width:45%;
        }

        .header-right{
          display:flex;
          align-items:center;
          gap:15px;
        }

        .cart-btn{
          width:46px;
          height:46px;
          border:none;
          border-radius:50%;
          background:#fff;
          display:flex;
          align-items:center;
          justify-content:center;
          color:#fb5607;
          position:relative;
          font-size:18px;
          transition:0.3s;
        }

        .cart-btn:hover{
          background:#ffb703;
          transform:translateY(-3px);
        }

        .cart-count{
          position:absolute;
          top:-5px;
          right:-4px;
          width:20px;
          height:20px;
          border-radius:50%;
          background:#fb5607;
          color:#fff;
          font-size:11px;
          font-weight:700;
          display:flex;
          align-items:center;
          justify-content:center;
        }

        .order-btn{
          border:none !important;
          padding:12px 24px !important;
          border-radius:50px !important;
          background:linear-gradient(135deg,#ffb703,#fb5607) !important;
          color:#111 !important;
          font-weight:800 !important;
          transition:0.3s !important;
          box-shadow:0 10px 25px rgba(251,86,7,0.35);
        }

        .order-btn:hover{
          transform:translateY(-3px);
          box-shadow:0 15px 35px rgba(251,86,7,0.45);
        }

        .mobile-toggle{
          border:none;
          background:none;
          color:#fff;
          font-size:28px;
          display:none;
        }

        .offcanvas{
          background:#111 !important;
        }

        .offcanvas-header{
          border-bottom:1px solid rgba(255,255,255,0.08);
        }

        .offcanvas-title{
          color:#fff !important;
          font-size:30px;
          font-weight:900;
        }

        .offcanvas-title span{
          color:#ffb703;
        }

        .btn-close{
          filter:invert(1);
        }

        .mobile-nav{
          display:flex;
          flex-direction:column;
          gap:8px;
          margin-top:25px;
        }

        .mobile-nav a{
          color:#fff;
          text-decoration:none;
          font-size:18px;
          font-weight:600;
          padding:14px 16px;
          border-radius:12px;
          transition:0.3s;
          background:rgba(255,255,255,0.03);
        }

        .mobile-nav a:hover{
          background:linear-gradient(135deg,#ffb703,#fb5607);
          color:#111;
        }

        .mobile-actions{
          display:flex;
          gap:15px;
          margin-top:30px;
        }

        .mobile-cart{
          width:50px;
          height:50px;
          border:none;
          border-radius:50%;
          background:#fff;
          color:#fb5607;
          font-size:18px;
          position:relative;
        }

        .hero-section{
          min-height:100vh;
          background:
          linear-gradient(rgba(0,0,0,0.65),rgba(0,0,0,0.65)),
          url("https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1600&auto=format&fit=crop");
          background-size:cover;
          background-position:center;
          display:flex;
          align-items:center;
          justify-content:center;
          text-align:center;
          padding:120px 20px 80px;
        }

        .hero-content{
          max-width:850px;
        }

        .hero-badge{
          display:inline-block;
          padding:10px 22px;
          border-radius:50px;
          background:rgba(255,255,255,0.12);
          color:#ffb703;
          font-weight:700;
          margin-bottom:25px;
          backdrop-filter:blur(8px);
        }

        .hero-title{
          font-size:72px;
          font-weight:900;
          color:#fff;
          line-height:1.1;
          margin-bottom:25px;
        }

        .hero-title span{
          color:#ffb703;
        }

        .hero-text{
          color:#ddd;
          font-size:20px;
          line-height:1.8;
          margin-bottom:35px;
        }

        .hero-buttons{
          display:flex;
          gap:20px;
          justify-content:center;
          flex-wrap:wrap;
        }

        .primary-btn{
          border:none;
          background:linear-gradient(135deg,#ffb703,#fb5607);
          color:#111;
          font-weight:800;
          padding:16px 34px;
          border-radius:60px;
          font-size:17px;
          transition:0.3s;
        }

        .primary-btn:hover{
          transform:translateY(-4px);
        }

        .secondary-btn{
          border:2px solid #fff;
          background:transparent;
          color:#fff;
          font-weight:700;
          padding:15px 32px;
          border-radius:60px;
          transition:0.3s;
        }

        .secondary-btn:hover{
          background:#fff;
          color:#111;
        }

        @media(max-width:991px){

          .desktop-nav,
          .header-right{
            display:none;
          }

          .mobile-toggle{
            display:block;
          }

          .hero-title{
            font-size:48px;
          }

          .hero-text{
            font-size:17px;
          }
        }

        @media(max-width:576px){

          .food-logo{
            font-size:28px;
          }

          .hero-title{
            font-size:38px;
          }

          .hero-text{
            font-size:15px;
          }

          .primary-btn,
          .secondary-btn{
            width:100%;
          }
        }
      `}</style>

      {/* ================= HEADER ================= */}
      <Navbar className="food-navbar">
        <Container>
          <a href="/" className="food-logo">
            Fast<span>Bite</span>
          </a>

          {/* Desktop Menu */}
          <div className="desktop-nav">
            <a href="/home">Home</a>
            <a href="/menu">Menu</a>
            <a href="/deals">Deals</a>
            <a href="/about">About</a>
            <a href="/contact">Contact</a>
          </div>

          {/* Desktop Right */}
          <div className="header-right">
            <button className="cart-btn">
              <FaShoppingCart />
              <div className="cart-count">2</div>
            </button>

            <Button className="order-btn">
              Order Now
            </Button>
          </div>

          {/* Mobile Toggle */}
          <button className="mobile-toggle" onClick={handleShow}>
            <FaBars />
          </button>
        </Container>
      </Navbar>

      {/* ================= MOBILE MENU ================= */}
      <Offcanvas show={show} onHide={handleClose} placement="end">
        <Offcanvas.Header closeButton>
          <Offcanvas.Title>
            Fast<span>Bite</span>
          </Offcanvas.Title>
        </Offcanvas.Header>

        <Offcanvas.Body>
          <div className="mobile-nav">
            <a href="#home" onClick={handleClose}>
              Home
            </a>

            <a href="#menu" onClick={handleClose}>
              Menu
            </a>

            <a href="#deals" onClick={handleClose}>
              Deals
            </a>

            <a href="#about" onClick={handleClose}>
              About
            </a>

            <a href="#contact" onClick={handleClose}>
              Contact
            </a>
          </div>

          <div className="mobile-actions">
            <button className="mobile-cart">
              <FaShoppingCart />
              <div className="cart-count">2</div>
            </button>

            <Button className="order-btn w-100">
              <FaPhoneAlt style={{ marginRight: "8px" }} />
              Order Now
            </Button>
          </div>
        </Offcanvas.Body>
      </Offcanvas>

      {/* ================= HERO SECTION ================= */}
      <section className="hero-section" id="home">
        <div className="hero-content">
          <div className="hero-badge">
            🍔 Fresh Taste • Fast Delivery • Hot Deals
          </div>

          <h1 className="hero-title">
            Delicious Food <br />
            Delivered <span>Fast</span>
          </h1>

          <p className="hero-text">
            Experience premium burgers, pizzas, fries and fast food
            with modern taste and ultra-fast delivery service.
            Fresh ingredients, unbeatable flavors, and mouthwatering meals.
          </p>

          <div className="hero-buttons">
            <button className="primary-btn">
              Order Food
            </button>

            <button className="secondary-btn">
              View Menu
            </button>
          </div>
        </div>
      </section>
    </>
  );
};

export default Header;