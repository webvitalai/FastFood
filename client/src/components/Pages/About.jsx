import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Container, Row, Col, Button } from "react-bootstrap";
import {
  FaStar,
  FaMotorcycle,
  FaHamburger,
  FaPizzaSlice,
  FaCheckCircle,
  FaUsers,
  FaAward,
  FaClock,
} from "react-icons/fa";

const About = () => {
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

        .about-page {
          background: #101010;
          color: #fff;
          overflow-x: hidden;
        }

        .about-hero {
          min-height: 70vh;
          padding: 150px 0 90px;
          background:
            linear-gradient(rgba(0,0,0,0.68), rgba(0,0,0,0.82)),
            url("https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=1600&auto=format&fit=crop");
          background-size: cover;
          background-position: center;
          display: flex;
          align-items: center;
          text-align: center;
        }

        .about-badge {
          display: inline-block;
          padding: 10px 22px;
          border-radius: 50px;
          background: rgba(255,255,255,0.12);
          color: #ffb703;
          font-weight: 800;
          margin-bottom: 22px;
          backdrop-filter: blur(10px);
          animation: fadeUp 0.8s ease forwards;
        }

        .about-hero h1 {
          font-size: 68px;
          font-weight: 900;
          line-height: 1.05;
          margin-bottom: 22px;
          animation: fadeUp 1s ease forwards;
        }

        .about-hero h1 span {
          color: #ffb703;
        }

        .about-hero p {
          color: #ddd;
          font-size: 19px;
          line-height: 1.8;
          max-width: 760px;
          margin: auto;
          animation: fadeUp 1.2s ease forwards;
        }

        .section-padding {
          padding: 90px 0;
        }

        .section-title {
          margin-bottom: 30px;
        }

        .section-title h2 {
          font-size: 46px;
          font-weight: 900;
          margin-bottom: 18px;
        }

        .section-title h2 span {
          color: #ffb703;
        }

        .section-title p {
          color: #cfcfcf;
          line-height: 1.9;
          font-size: 16px;
        }

        .about-img-wrap {
          position: relative;
          animation: floatFood 4s ease-in-out infinite;
        }

        .about-main-img {
          width: 100%;
          border-radius: 34px;
          box-shadow: 0 35px 80px rgba(0,0,0,0.5);
        }

        .experience-box {
          position: absolute;
          bottom: 25px;
          left: -20px;
          background: linear-gradient(135deg, #ffb703, #fb5607);
          color: #111;
          padding: 22px 26px;
          border-radius: 24px;
          box-shadow: 0 20px 50px rgba(251,86,7,0.35);
          animation: pulseBox 2.5s infinite;
        }

        .experience-box h3 {
          font-size: 34px;
          font-weight: 900;
          margin: 0;
        }

        .experience-box p {
          margin: 0;
          font-weight: 800;
        }

        .check-list {
          margin-top: 25px;
        }

        .check-list p {
          color: #ddd;
          margin-bottom: 14px;
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .check-list svg {
          color: #ffb703;
        }

        .order-btn {
          background: linear-gradient(135deg, #ffb703, #fb5607) !important;
          border: none !important;
          color: #111 !important;
          font-weight: 900 !important;
          border-radius: 50px !important;
          padding: 13px 30px !important;
          box-shadow: 0 12px 30px rgba(251,86,7,0.35);
          transition: 0.3s !important;
        }

        .order-btn:hover {
          transform: translateY(-4px);
        }

        .stats-section {
          background:
            radial-gradient(circle at top right, rgba(255,183,3,0.16), transparent 35%),
            #151515;
        }

        .stat-card {
          background: #1d1d1d;
          padding: 35px 25px;
          border-radius: 28px;
          text-align: center;
          border: 1px solid rgba(255,255,255,0.08);
          height: 100%;
          transition: 0.4s;
        }

        .stat-card:hover {
          transform: translateY(-12px);
          border-color: rgba(255,183,3,0.45);
          box-shadow: 0 25px 65px rgba(0,0,0,0.35);
        }

        .stat-icon {
          width: 72px;
          height: 72px;
          margin: 0 auto 20px;
          border-radius: 50%;
          background: linear-gradient(135deg, #ffb703, #fb5607);
          color: #111;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 28px;
        }

        .stat-card h3 {
          font-size: 38px;
          font-weight: 900;
          color: #ffb703;
        }

        .stat-card p {
          color: #cfcfcf;
          margin: 0;
        }

        .values-card {
          background: #181818;
          padding: 34px 26px;
          border-radius: 28px;
          border: 1px solid rgba(255,255,255,0.08);
          height: 100%;
          transition: 0.4s;
          animation: fadeUp 1s ease forwards;
        }

        .values-card:hover {
          transform: translateY(-12px);
          box-shadow: 0 25px 65px rgba(251,86,7,0.18);
        }

        .values-icon {
          width: 68px;
          height: 68px;
          border-radius: 20px;
          background: rgba(255,183,3,0.12);
          color: #ffb703;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 28px;
          margin-bottom: 22px;
        }

        .values-card h4 {
          font-weight: 900;
          margin-bottom: 14px;
        }

        .values-card p {
          color: #cfcfcf;
          line-height: 1.8;
          margin: 0;
        }

        .chef-section {
          background:
            linear-gradient(rgba(0,0,0,0.76), rgba(0,0,0,0.86)),
            url("https://images.unsplash.com/photo-1577219491135-ce391730fb2c?q=80&w=1600&auto=format&fit=crop");
          background-size: cover;
          background-position: center;
        }

        .chef-box {
          background: rgba(255,255,255,0.08);
          border: 1px solid rgba(255,255,255,0.12);
          backdrop-filter: blur(14px);
          border-radius: 34px;
          padding: 45px;
        }

        .chef-box h2 {
          font-size: 44px;
          font-weight: 900;
        }

        .chef-box h2 span {
          color: #ffb703;
        }

        .chef-box p {
          color: #ddd;
          line-height: 1.9;
        }

        .cta-section {
          padding: 80px 0;
          background: linear-gradient(135deg, #ffb703, #fb5607);
          color: #111;
          text-align: center;
        }

        .cta-section h2 {
          font-size: 46px;
          font-weight: 900;
          margin-bottom: 15px;
        }

        .cta-section p {
          font-size: 18px;
          max-width: 650px;
          margin: 0 auto 25px;
          color: #1a1a1a;
        }

        .dark-btn {
          background: #111 !important;
          color: #fff !important;
          border: none !important;
          border-radius: 50px !important;
          padding: 14px 34px !important;
          font-weight: 800 !important;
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

        @keyframes floatFood {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-18px);
          }
        }

        @keyframes pulseBox {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.05);
          }
        }

        @media (max-width: 991px) {
          .about-hero h1 {
            font-size: 52px;
          }

          .about-hero {
            min-height: 60vh;
            padding: 130px 0 70px;
          }

          .about-img-wrap {
            margin-bottom: 45px;
          }

          .experience-box {
            left: 20px;
          }

          .section-title {
            text-align: center;
          }

          .chef-box {
            padding: 32px;
            text-align: center;
          }
        }

        @media (max-width: 576px) {
          .about-hero {
            min-height: auto;
            padding: 120px 0 60px;
          }

          .about-hero h1 {
            font-size: 38px;
          }

          .about-hero p {
            font-size: 15px;
          }

          .section-padding {
            padding: 60px 0;
          }

          .section-title h2,
          .chef-box h2,
          .cta-section h2 {
            font-size: 32px;
          }

          .about-main-img {
            border-radius: 24px;
          }

          .experience-box {
            position: relative;
            left: 0;
            bottom: 0;
            margin-top: 20px;
            text-align: center;
          }

          .stat-card,
          .values-card {
            padding: 28px 20px;
          }

          .cta-section {
            padding: 60px 15px;
          }

          .cta-section p {
            font-size: 15px;
          }
        }
      `}</style>

      <main className="about-page">
        {/* Hero */}
        <section className="about-hero">
          <Container>
            <div className="about-badge">🍔 Our Story • Fresh Taste • Fast Service</div>
            <h1>
              About <span>FastBite</span>
            </h1>
            <p>
              We are a modern fast food brand serving fresh burgers, crispy fries,
              cheesy pizzas, fried chicken, and delicious meals made with passion,
              quality ingredients, and fast delivery.
            </p>
          </Container>
        </section>

        {/* Story */}
        <section className="section-padding">
          <Container>
            <Row className="align-items-center g-5">
              <Col lg={6}>
                <div className="about-img-wrap">
                  <img
                    src="https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=1200&auto=format&fit=crop"
                    alt="Fast food burger"
                    className="about-main-img"
                  />

                  <div className="experience-box">
                    <h3>5+</h3>
                    <p>Years of Taste</p>
                  </div>
                </div>
              </Col>

              <Col lg={6}>
                <div className="section-title">
                  <h2>
                    Serving Happiness With <span>Every Bite</span>
                  </h2>
                  <p>
                    FastBite was created with one simple mission: to deliver hot,
                    fresh, and flavorful fast food that customers can enjoy anytime.
                    From juicy burgers to loaded fries and family combo meals, every
                    order is prepared with care and served with quality.
                  </p>
                </div>

                <div className="check-list">
                  <p><FaCheckCircle /> Freshly prepared meals every day</p>
                  <p><FaCheckCircle /> Premium quality ingredients</p>
                  <p><FaCheckCircle /> Fast delivery and friendly service</p>
                  <p><FaCheckCircle /> Perfect meals for family, friends and parties</p>
                </div>

                <Button className="order-btn mt-4">Explore Our Menu</Button>
              </Col>
            </Row>
          </Container>
        </section>

        {/* Stats */}
        <section className="section-padding stats-section">
          <Container>
            <Row className="g-4">
              <Col lg={3} md={6}>
                <div className="stat-card">
                  <div className="stat-icon"><FaUsers /></div>
                  <h3>10K+</h3>
                  <p>Happy Customers</p>
                </div>
              </Col>

              <Col lg={3} md={6}>
                <div className="stat-card">
                  <div className="stat-icon"><FaHamburger /></div>
                  <h3>25K+</h3>
                  <p>Meals Served</p>
                </div>
              </Col>

              <Col lg={3} md={6}>
                <div className="stat-card">
                  <div className="stat-icon"><FaMotorcycle /></div>
                  <h3>30Min</h3>
                  <p>Fast Delivery</p>
                </div>
              </Col>

              <Col lg={3} md={6}>
                <div className="stat-card">
                  <div className="stat-icon"><FaStar /></div>
                  <h3>4.9</h3>
                  <p>Customer Rating</p>
                </div>
              </Col>
            </Row>
          </Container>
        </section>

        {/* Values */}
        <section className="section-padding">
          <Container>
            <div className="section-title text-center">
              <h2>
                What Makes Us <span>Different?</span>
              </h2>
              <p>
                We focus on taste, speed, presentation, and customer satisfaction.
              </p>
            </div>

            <Row className="g-4">
              <Col lg={4} md={6}>
                <div className="values-card">
                  <div className="values-icon"><FaHamburger /></div>
                  <h4>Fresh Food</h4>
                  <p>
                    Every item is prepared fresh with carefully selected ingredients
                    to deliver rich taste and consistent quality.
                  </p>
                </div>
              </Col>

              <Col lg={4} md={6}>
                <div className="values-card">
                  <div className="values-icon"><FaPizzaSlice /></div>
                  <h4>Bold Flavours</h4>
                  <p>
                    Our menu is designed with mouthwatering flavors, delicious sauces,
                    crispy textures, and satisfying portions.
                  </p>
                </div>
              </Col>

              <Col lg={4} md={6}>
                <div className="values-card">
                  <div className="values-icon"><FaClock /></div>
                  <h4>Quick Service</h4>
                  <p>
                    We keep your experience smooth with quick preparation, reliable
                    delivery, and friendly customer service.
                  </p>
                </div>
              </Col>
            </Row>
          </Container>
        </section>

        {/* Chef / Quality */}
        <section className="section-padding chef-section">
          <Container>
            <Row className="justify-content-center">
              <Col lg={8}>
                <div className="chef-box">
                  <h2>
                    Crafted By Food Lovers, <span>Made For You</span>
                  </h2>
                  <p>
                    Our kitchen team carefully prepares every meal to make sure you
                    receive fresh, hot, and delicious food every time. Whether you are
                    ordering lunch, dinner, party meals, or quick snacks, FastBite is
                    built to satisfy your cravings.
                  </p>
                  <Button className="order-btn mt-3">
                    <FaAward style={{ marginRight: "8px" }} />
                    Quality You Can Taste
                  </Button>
                </div>
              </Col>
            </Row>
          </Container>
        </section>

        {/* CTA */}
        <section className="cta-section">
          <Container>
            <h2>Hungry? Let’s Order Something Delicious</h2>
            <p>
              Choose your favorite burger, pizza, fries, or combo meal and enjoy
              fresh fast food delivered straight to your door.
            </p>
            <Button className="dark-btn">
              <FaPhoneAlt style={{ marginRight: "8px" }} />
              Order Now
            </Button>
          </Container>
        </section>
      </main>
    </>
  );
};

export default About;