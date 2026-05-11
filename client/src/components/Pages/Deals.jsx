import React, { useMemo, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Container, Row, Col, Button, Card, Offcanvas } from "react-bootstrap";
import {
  FaShoppingCart,
  FaSearch,
  FaPlus,
  FaMinus,
  FaTrash,
  FaStar,
  FaFire,
  FaClock,
  FaPercent,
} from "react-icons/fa";

const Deals = () => {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);

  const deals = [
    {
      id: 1,
      name: "Family Burger Combo",
      category: "Family Deals",
      oldPrice: 34.99,
      price: 24.99,
      badge: "30% OFF",
      img: "https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=900&auto=format&fit=crop",
      desc: "4 burgers, 2 large fries, 4 drinks and special dipping sauces.",
    },
    {
      id: 2,
      name: "Pizza Party Deal",
      category: "Pizza Deals",
      oldPrice: 39.99,
      price: 27.99,
      badge: "HOT DEAL",
      img: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?q=80&w=900&auto=format&fit=crop",
      desc: "2 large pizzas, garlic bread, fries and 2 chilled drinks.",
    },
    {
      id: 3,
      name: "Crispy Chicken Box",
      category: "Chicken Deals",
      oldPrice: 22.99,
      price: 16.99,
      badge: "SAVE $6",
      img: "https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?q=80&w=900&auto=format&fit=crop",
      desc: "Fried chicken pieces, wings, fries, coleslaw and sauce.",
    },
    {
      id: 4,
      name: "Student Saver Meal",
      category: "Saver Deals",
      oldPrice: 13.99,
      price: 9.99,
      badge: "BEST VALUE",
      img: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?q=80&w=900&auto=format&fit=crop",
      desc: "Cheese burger, crispy fries and cold drink at a budget price.",
    },
    {
      id: 5,
      name: "Loaded Fries Deal",
      category: "Saver Deals",
      oldPrice: 11.99,
      price: 7.99,
      badge: "LIMITED",
      img: "https://images.unsplash.com/photo-1576107232684-1279f390859f?q=80&w=900&auto=format&fit=crop",
      desc: "Loaded cheesy fries with spicy chicken topping and sauces.",
    },
    {
      id: 6,
      name: "Weekend Feast",
      category: "Family Deals",
      oldPrice: 49.99,
      price: 34.99,
      badge: "WEEKEND",
      img: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=900&auto=format&fit=crop",
      desc: "Burgers, pizza, wings, fries, drinks and family side box.",
    },
    {
      id: 7,
      name: "Wings & Fries Deal",
      category: "Chicken Deals",
      oldPrice: 18.99,
      price: 12.99,
      badge: "SPICY",
      img: "https://images.unsplash.com/photo-1567620832903-9fc6debc209f?q=80&w=900&auto=format&fit=crop",
      desc: "Hot chicken wings with crispy fries and signature sauce.",
    },
    {
      id: 8,
      name: "Double Pizza Offer",
      category: "Pizza Deals",
      oldPrice: 29.99,
      price: 21.99,
      badge: "2 PIZZAS",
      img: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?q=80&w=900&auto=format&fit=crop",
      desc: "Choose any 2 medium pizzas with garlic sauce and drinks.",
    },
  ];

  const categories = [
    "All",
    "Family Deals",
    "Pizza Deals",
    "Chicken Deals",
    "Saver Deals",
  ];

  const filteredDeals = useMemo(() => {
    return deals.filter((item) => {
      const matchCategory = category === "All" || item.category === category;
      const matchSearch = item.name.toLowerCase().includes(search.toLowerCase());
      return matchCategory && matchSearch;
    });
  }, [category, search]);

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

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const deliveryFee = cart.length > 0 ? 2.5 : 0;
  const total = subtotal + deliveryFee;
  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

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

        .deals-page {
          min-height: 100vh;
          background: #101010;
          color: #fff;
          overflow-x: hidden;
        }

        .deals-hero {
          padding: 150px 0 85px;
          text-align: center;
          background:
            radial-gradient(circle at top left, rgba(255,183,3,0.22), transparent 35%),
            linear-gradient(rgba(0,0,0,0.68), rgba(0,0,0,0.86)),
            url("https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1600&auto=format&fit=crop");
          background-size: cover;
          background-position: center;
        }

        .deals-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 10px 22px;
          border-radius: 50px;
          background: rgba(255,255,255,0.12);
          color: #ffb703;
          font-weight: 900;
          margin-bottom: 22px;
          backdrop-filter: blur(10px);
          animation: fadeUp 0.8s ease forwards;
        }

        .deals-hero h1 {
          font-size: 68px;
          font-weight: 900;
          margin-bottom: 18px;
          animation: fadeUp 1s ease forwards;
        }

        .deals-hero h1 span {
          color: #ffb703;
        }

        .deals-hero p {
          color: #ddd;
          max-width: 760px;
          margin: auto;
          font-size: 18px;
          line-height: 1.8;
          animation: fadeUp 1.2s ease forwards;
        }

        .deals-section {
          padding: 80px 0;
        }

        .top-offer {
          background:
            linear-gradient(135deg, rgba(255,183,3,0.95), rgba(251,86,7,0.92)),
            url("https://images.unsplash.com/photo-1551782450-a2132b4ba21d?q=80&w=1600&auto=format&fit=crop");
          background-size: cover;
          background-position: center;
          border-radius: 34px;
          padding: 45px;
          color: #111;
          margin-bottom: 45px;
          position: relative;
          overflow: hidden;
          animation: fadeUp 0.9s ease forwards;
        }

        .top-offer::after {
          content: "";
          position: absolute;
          width: 220px;
          height: 220px;
          border-radius: 50%;
          background: rgba(255,255,255,0.18);
          right: -70px;
          top: -70px;
        }

        .top-offer h2 {
          font-size: 42px;
          font-weight: 900;
          margin-bottom: 12px;
          position: relative;
          z-index: 2;
        }

        .top-offer p {
          max-width: 650px;
          line-height: 1.8;
          font-weight: 600;
          position: relative;
          z-index: 2;
        }

        .offer-meta {
          display: flex;
          gap: 15px;
          flex-wrap: wrap;
          margin: 22px 0;
          position: relative;
          z-index: 2;
        }

        .offer-pill {
          background: rgba(17,17,17,0.15);
          border-radius: 50px;
          padding: 10px 18px;
          font-weight: 900;
        }

        .filter-box {
          background: #181818;
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 28px;
          padding: 24px;
          margin-bottom: 40px;
          box-shadow: 0 20px 60px rgba(0,0,0,0.25);
        }

        .search-wrap {
          position: relative;
        }

        .search-wrap svg {
          position: absolute;
          top: 50%;
          left: 18px;
          transform: translateY(-50%);
          color: #ffb703;
        }

        .search-input {
          width: 100%;
          background: #101010;
          color: #fff;
          border: 1px solid rgba(255,255,255,0.12);
          border-radius: 50px;
          padding: 14px 18px 14px 48px;
          outline: none;
        }

        .search-input:focus {
          border-color: #ffb703;
        }

        .category-buttons {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          justify-content: flex-end;
        }

        .category-btn {
          border: 1px solid rgba(255,255,255,0.12);
          background: #101010;
          color: #fff;
          border-radius: 50px;
          padding: 12px 20px;
          font-weight: 800;
          transition: 0.3s;
        }

        .category-btn:hover,
        .category-btn.active {
          background: linear-gradient(135deg, #ffb703, #fb5607);
          color: #111;
          border-color: transparent;
          transform: translateY(-3px);
        }

        .deal-card {
          background: #181818 !important;
          border: 1px solid rgba(255,255,255,0.08) !important;
          border-radius: 30px !important;
          overflow: hidden;
          color: #fff !important;
          height: 100%;
          transition: 0.4s;
          animation: fadeUp 0.8s ease forwards;
        }

        .deal-card:hover {
          transform: translateY(-12px);
          box-shadow: 0 25px 70px rgba(251,86,7,0.24);
          border-color: rgba(255,183,3,0.35) !important;
        }

        .deal-img-wrap {
          height: 235px;
          overflow: hidden;
          position: relative;
        }

        .deal-img-wrap img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: 0.5s;
        }

        .deal-card:hover img {
          transform: scale(1.1);
        }

        .deal-badge {
          position: absolute;
          top: 16px;
          left: 16px;
          background: linear-gradient(135deg, #ffb703, #fb5607);
          color: #111;
          padding: 8px 14px;
          border-radius: 50px;
          font-weight: 900;
          font-size: 13px;
        }

        .category-tag {
          position: absolute;
          right: 16px;
          bottom: 16px;
          background: rgba(0,0,0,0.65);
          color: #fff;
          padding: 8px 14px;
          border-radius: 50px;
          font-size: 12px;
          font-weight: 800;
          backdrop-filter: blur(8px);
        }

        .stars {
          color: #ffb703;
          font-size: 13px;
          margin-bottom: 12px;
        }

        .deal-card .card-title {
          font-weight: 900;
          font-size: 22px;
          margin-bottom: 10px;
        }

        .deal-desc {
          color: #bdbdbd;
          font-size: 14px;
          line-height: 1.7;
          min-height: 72px;
        }

        .price-wrap {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .old-price {
          color: #888;
          text-decoration: line-through;
          font-weight: 800;
        }

        .new-price {
          color: #ffb703;
          font-size: 25px;
          font-weight: 900;
        }

        .add-btn {
          background: linear-gradient(135deg, #ffb703, #fb5607) !important;
          border: none !important;
          color: #111 !important;
          font-weight: 900 !important;
          border-radius: 50px !important;
          padding: 11px 20px !important;
          transition: 0.3s !important;
        }

        .add-btn:hover {
          transform: translateY(-3px);
        }

        .floating-cart-btn {
          position: fixed;
          right: 25px;
          bottom: 25px;
          width: 62px;
          height: 62px;
          border-radius: 50%;
          border: none;
          background: linear-gradient(135deg, #ffb703, #fb5607);
          color: #111;
          font-size: 23px;
          z-index: 998;
          box-shadow: 0 18px 45px rgba(251,86,7,0.45);
          transition: 0.3s;
        }

        .floating-cart-btn:hover {
          transform: translateY(-5px) scale(1.05);
        }

        .floating-cart-btn span {
          position: absolute;
          top: -4px;
          right: -4px;
          background: #fff;
          color: #fb5607;
          width: 24px;
          height: 24px;
          border-radius: 50%;
          font-size: 12px;
          font-weight: 900;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .cart-offcanvas {
          background: #111 !important;
          color: #fff !important;
        }

        .cart-header {
          border-bottom: 1px solid rgba(255,255,255,0.08);
        }

        .cart-title {
          font-weight: 900;
          font-size: 26px;
        }

        .btn-close {
          filter: invert(1);
        }

        .empty-cart {
          text-align: center;
          padding: 60px 20px;
          color: #bdbdbd;
        }

        .empty-cart svg {
          font-size: 50px;
          color: #ffb703;
          margin-bottom: 18px;
        }

        .cart-item {
          background: #1b1b1b;
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 20px;
          padding: 14px;
          margin-bottom: 14px;
          display: flex;
          gap: 12px;
        }

        .cart-item img {
          width: 78px;
          height: 78px;
          object-fit: cover;
          border-radius: 16px;
        }

        .cart-item-info {
          flex: 1;
        }

        .cart-item-info h5 {
          font-size: 16px;
          font-weight: 900;
          margin-bottom: 5px;
        }

        .cart-price {
          color: #ffb703;
          font-weight: 900;
          margin-bottom: 8px;
        }

        .qty-controls {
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
          color: #dcdcdc;
        }

        .summary-row.total {
          font-size: 22px;
          color: #ffb703;
          font-weight: 900;
        }

        .checkout-btn {
          width: 100%;
          background: linear-gradient(135deg, #ffb703, #fb5607) !important;
          border: none !important;
          color: #111 !important;
          font-weight: 900 !important;
          border-radius: 50px !important;
          padding: 14px !important;
          margin-top: 14px;
        }

        .no-result {
          text-align: center;
          padding: 50px 20px;
          color: #bdbdbd;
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
          .deals-hero h1 {
            font-size: 52px;
          }

          .category-buttons {
            justify-content: center;
            margin-top: 18px;
          }

          .top-offer {
            padding: 34px;
          }

          .top-offer h2 {
            font-size: 34px;
          }
        }

        @media (max-width: 576px) {
          .deals-hero {
            padding: 120px 0 60px;
          }

          .deals-hero h1 {
            font-size: 38px;
          }

          .deals-hero p {
            font-size: 15px;
          }

          .deals-section {
            padding: 55px 0;
          }

          .top-offer {
            border-radius: 24px;
            padding: 26px 20px;
          }

          .top-offer h2 {
            font-size: 28px;
          }

          .top-offer p {
            font-size: 14px;
          }

          .offer-pill {
            font-size: 13px;
            padding: 8px 13px;
          }

          .filter-box {
            padding: 18px;
            border-radius: 22px;
          }

          .category-buttons {
            gap: 8px;
            justify-content: flex-start;
            overflow-x: auto;
            flex-wrap: nowrap;
            padding-bottom: 6px;
          }

          .category-btn {
            white-space: nowrap;
            padding: 10px 16px;
            font-size: 14px;
          }

          .deal-img-wrap {
            height: 215px;
          }

          .deal-desc {
            min-height: auto;
          }

          .floating-cart-btn {
            right: 18px;
            bottom: 18px;
            width: 56px;
            height: 56px;
          }

          .cart-item {
            padding: 12px;
          }

          .cart-item img {
            width: 68px;
            height: 68px;
          }
        }
      `}</style>

      <main className="deals-page">
        <section className="deals-hero">
          <Container>
            <div className="deals-badge">
              <FaFire /> Today’s Hot Offers
            </div>

            <h1>
              Special <span>Deals</span>
            </h1>

            <p>
              Grab our best fast food offers, family combos, pizza deals,
              chicken boxes and budget saver meals. Add deals to cart and
              calculate your full bill instantly.
            </p>
          </Container>
        </section>

        <section className="deals-section">
          <Container>
            <div className="top-offer">
              <h2>🔥 Limited Time Family Feast Deal</h2>
              <p>
                Get burgers, pizza, fries, wings and chilled drinks in one
                mouthwatering combo. Perfect for family dinners, friends and
                weekend cravings.
              </p>

              <div className="offer-meta">
                <div className="offer-pill">
                  <FaPercent /> Up to 30% Off
                </div>
                <div className="offer-pill">
                  <FaClock /> Limited Time
                </div>
                <div className="offer-pill">
                  <FaFire /> Best Seller
                </div>
              </div>

              <Button
                className="add-btn"
                onClick={() => addToCart(deals[5])}
              >
                <FaPlus style={{ marginRight: "6px" }} />
                Add Weekend Feast
              </Button>
            </div>

            <div className="filter-box">
              <Row className="align-items-center">
                <Col lg={4}>
                  <div className="search-wrap">
                    <FaSearch />
                    <input
                      className="search-input"
                      type="text"
                      placeholder="Search deals..."
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                    />
                  </div>
                </Col>

                <Col lg={8}>
                  <div className="category-buttons">
                    {categories.map((cat) => (
                      <button
                        key={cat}
                        className={`category-btn ${
                          category === cat ? "active" : ""
                        }`}
                        onClick={() => setCategory(cat)}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </Col>
              </Row>
            </div>

            {filteredDeals.length === 0 ? (
              <div className="no-result">
                <h3>No deal found</h3>
                <p>Try another category or search keyword.</p>
              </div>
            ) : (
              <Row className="g-4">
                {filteredDeals.map((item) => (
                  <Col lg={3} md={6} sm={6} key={item.id}>
                    <Card className="deal-card">
                      <div className="deal-img-wrap">
                        <img src={item.img} alt={item.name} />
                        <div className="deal-badge">{item.badge}</div>
                        <div className="category-tag">{item.category}</div>
                      </div>

                      <Card.Body>
                        <div className="stars">
                          <FaStar /> <FaStar /> <FaStar /> <FaStar /> <FaStar />
                        </div>

                        <Card.Title>{item.name}</Card.Title>

                        <p className="deal-desc">{item.desc}</p>

                        <div className="d-flex justify-content-between align-items-center gap-2">
                          <div className="price-wrap">
                            <span className="old-price">
                              ${item.oldPrice.toFixed(2)}
                            </span>
                            <span className="new-price">
                              ${item.price.toFixed(2)}
                            </span>
                          </div>

                          <Button
                            className="add-btn"
                            onClick={() => addToCart(item)}
                          >
                            <FaPlus style={{ marginRight: "6px" }} />
                            Add
                          </Button>
                        </div>
                      </Card.Body>
                    </Card>
                  </Col>
                ))}
              </Row>
            )}
          </Container>
        </section>

        <button className="floating-cart-btn" onClick={() => setShowCart(true)}>
          <FaShoppingCart />
          <span>{cartCount}</span>
        </button>

        <Offcanvas
          show={showCart}
          onHide={() => setShowCart(false)}
          placement="end"
          className="cart-offcanvas"
        >
          <Offcanvas.Header closeButton className="cart-header">
            <Offcanvas.Title className="cart-title">Your Deals Cart</Offcanvas.Title>
          </Offcanvas.Header>

          <Offcanvas.Body>
            {cart.length === 0 ? (
              <div className="empty-cart">
                <FaShoppingCart />
                <h4>Your cart is empty</h4>
                <p>Add your favorite deal to cart.</p>
              </div>
            ) : (
              <>
                {cart.map((item) => (
                  <div className="cart-item" key={item.id}>
                    <img src={item.img} alt={item.name} />

                    <div className="cart-item-info">
                      <h5>{item.name}</h5>
                      <div className="cart-price">
                        ${(item.price * item.qty).toFixed(2)}
                      </div>

                      <div className="qty-controls">
                        <button
                          className="qty-btn"
                          onClick={() => decreaseQty(item.id)}
                        >
                          <FaMinus />
                        </button>

                        <strong>{item.qty}</strong>

                        <button
                          className="qty-btn"
                          onClick={() => increaseQty(item.id)}
                        >
                          <FaPlus />
                        </button>

                        <button
                          className="remove-btn"
                          onClick={() => removeItem(item.id)}
                        >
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

                  <Button className="checkout-btn">Checkout Deal</Button>
                </div>
              </>
            )}
          </Offcanvas.Body>
        </Offcanvas>
      </main>
    </>
  );
};

export default Deals;