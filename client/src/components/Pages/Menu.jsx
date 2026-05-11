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
} from "react-icons/fa";

const Menu = () => {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);

  const menuItems = [
    {
      id: 1,
      name: "Classic Cheese Burger",
      category: "Burgers",
      price: 8.99,
      img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=900&auto=format&fit=crop",
      desc: "Juicy beef patty, melted cheese, lettuce, tomato and signature sauce.",
    },
    {
      id: 2,
      name: "Double Beef Burger",
      category: "Burgers",
      price: 11.99,
      img: "https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=900&auto=format&fit=crop",
      desc: "Double beef, double cheese, crispy lettuce and rich burger sauce.",
    },
    {
      id: 3,
      name: "Pepperoni Pizza",
      category: "Pizza",
      price: 13.99,
      img: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?q=80&w=900&auto=format&fit=crop",
      desc: "Freshly baked pizza with mozzarella cheese and pepperoni slices.",
    },
    {
      id: 4,
      name: "Margherita Pizza",
      category: "Pizza",
      price: 10.99,
      img: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?q=80&w=900&auto=format&fit=crop",
      desc: "Classic tomato sauce, mozzarella cheese and fresh herbs.",
    },
    {
      id: 5,
      name: "Crispy Fries",
      category: "Sides",
      price: 4.99,
      img: "https://images.unsplash.com/photo-1576107232684-1279f390859f?q=80&w=900&auto=format&fit=crop",
      desc: "Golden crispy fries served hot with special seasoning.",
    },
    {
      id: 6,
      name: "Fried Chicken",
      category: "Chicken",
      price: 9.99,
      img: "https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?q=80&w=900&auto=format&fit=crop",
      desc: "Crunchy fried chicken with juicy inside and spicy coating.",
    },
    {
      id: 7,
      name: "Chicken Wings",
      category: "Chicken",
      price: 7.99,
      img: "https://images.unsplash.com/photo-1567620832903-9fc6debc209f?q=80&w=900&auto=format&fit=crop",
      desc: "Spicy chicken wings tossed in our signature hot sauce.",
    },
    {
      id: 8,
      name: "Cold Drink",
      category: "Drinks",
      price: 2.99,
      img: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=900&auto=format&fit=crop",
      desc: "Chilled soft drink to complete your meal.",
    },
  ];

  const categories = ["All", "Burgers", "Pizza", "Chicken", "Sides", "Drinks"];

  const filteredItems = useMemo(() => {
    return menuItems.filter((item) => {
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

        .menu-page {
          background: #101010;
          color: #fff;
          min-height: 100vh;
          overflow-x: hidden;
        }

        .menu-hero {
          padding: 150px 0 80px;
          text-align: center;
          background:
            linear-gradient(rgba(0,0,0,0.70), rgba(0,0,0,0.85)),
            url("https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1600&auto=format&fit=crop");
          background-size: cover;
          background-position: center;
        }

        .menu-badge {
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

        .menu-hero h1 {
          font-size: 68px;
          font-weight: 900;
          margin-bottom: 18px;
          animation: fadeUp 1s ease forwards;
        }

        .menu-hero h1 span {
          color: #ffb703;
        }

        .menu-hero p {
          color: #ddd;
          max-width: 720px;
          margin: auto;
          font-size: 18px;
          line-height: 1.8;
          animation: fadeUp 1.2s ease forwards;
        }

        .menu-section {
          padding: 80px 0;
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
          padding: 12px 22px;
          font-weight: 700;
          transition: 0.3s;
        }

        .category-btn:hover,
        .category-btn.active {
          background: linear-gradient(135deg, #ffb703, #fb5607);
          color: #111;
          border-color: transparent;
          transform: translateY(-3px);
        }

        .menu-card {
          background: #181818 !important;
          border: 1px solid rgba(255,255,255,0.08) !important;
          border-radius: 30px !important;
          overflow: hidden;
          color: #fff !important;
          height: 100%;
          transition: 0.4s;
          animation: fadeUp 0.8s ease forwards;
        }

        .menu-card:hover {
          transform: translateY(-12px);
          box-shadow: 0 25px 70px rgba(251,86,7,0.22);
          border-color: rgba(255,183,3,0.35) !important;
        }

        .menu-img-wrap {
          height: 235px;
          overflow: hidden;
          position: relative;
        }

        .menu-card img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: 0.5s;
        }

        .menu-card:hover img {
          transform: scale(1.1);
        }

        .category-tag {
          position: absolute;
          top: 16px;
          left: 16px;
          background: linear-gradient(135deg, #ffb703, #fb5607);
          color: #111;
          padding: 7px 14px;
          border-radius: 50px;
          font-weight: 800;
          font-size: 13px;
        }

        .stars {
          color: #ffb703;
          font-size: 13px;
          margin-bottom: 12px;
        }

        .menu-card .card-title {
          font-weight: 900;
          font-size: 22px;
          margin-bottom: 10px;
        }

        .menu-desc {
          color: #bdbdbd;
          font-size: 14px;
          line-height: 1.7;
          min-height: 72px;
        }

        .price {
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
          padding: 11px 22px !important;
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
          .menu-hero h1 {
            font-size: 52px;
          }

          .category-buttons {
            justify-content: center;
            margin-top: 18px;
          }
        }

        @media (max-width: 576px) {
          .menu-hero {
            padding: 120px 0 60px;
          }

          .menu-hero h1 {
            font-size: 38px;
          }

          .menu-hero p {
            font-size: 15px;
          }

          .menu-section {
            padding: 55px 0;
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

          .menu-img-wrap {
            height: 215px;
          }

          .menu-desc {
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

      <main className="menu-page">
        <section className="menu-hero">
          <Container>
            <div className="menu-badge">🍕 Fresh Menu • Hot Deals • Fast Delivery</div>
            <h1>
              Our <span>Menu</span>
            </h1>
            <p>
              Choose your favorite burgers, pizzas, chicken, fries and drinks.
              Add items to your cart and see your full order total instantly.
            </p>
          </Container>
        </section>

        <section className="menu-section">
          <Container>
            <div className="filter-box">
              <Row className="align-items-center">
                <Col lg={4}>
                  <div className="search-wrap">
                    <FaSearch />
                    <input
                      className="search-input"
                      type="text"
                      placeholder="Search your food..."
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
                        className={`category-btn ${category === cat ? "active" : ""}`}
                        onClick={() => setCategory(cat)}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </Col>
              </Row>
            </div>

            {filteredItems.length === 0 ? (
              <div className="no-result">
                <h3>No food item found</h3>
                <p>Try another category or search keyword.</p>
              </div>
            ) : (
              <Row className="g-4">
                {filteredItems.map((item) => (
                  <Col lg={3} md={6} sm={6} key={item.id}>
                    <Card className="menu-card">
                      <div className="menu-img-wrap">
                        <img src={item.img} alt={item.name} />
                        <div className="category-tag">{item.category}</div>
                      </div>

                      <Card.Body>
                        <div className="stars">
                          <FaStar /> <FaStar /> <FaStar /> <FaStar /> <FaStar />
                        </div>

                        <Card.Title>{item.name}</Card.Title>

                        <p className="menu-desc">{item.desc}</p>

                        <div className="d-flex justify-content-between align-items-center">
                          <span className="price">${item.price.toFixed(2)}</span>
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
            <Offcanvas.Title className="cart-title">
              Your Cart
            </Offcanvas.Title>
          </Offcanvas.Header>

          <Offcanvas.Body>
            {cart.length === 0 ? (
              <div className="empty-cart">
                <FaShoppingCart />
                <h4>Your cart is empty</h4>
                <p>Add delicious food items to your cart.</p>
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

                  <Button className="checkout-btn">
                    Checkout Order
                  </Button>
                </div>
              </>
            )}
          </Offcanvas.Body>
        </Offcanvas>
      </main>
    </>
  );
};

export default Menu;