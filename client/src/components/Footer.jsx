{/* ================= FOOTER ================= */}

<footer className="food-footer">
  <div className="container">
    <div className="row gy-5">

      {/* Logo & About */}
      <div className="col-lg-4 col-md-6">
        <h2 className="footer-logo">
          Fast<span>Bite</span>
        </h2>

        <p className="footer-text">
          Serving delicious fast food with premium quality ingredients,
          modern taste, and lightning-fast delivery right at your doorstep.
        </p>

        <div className="footer-socials">
          <a href="#"><i className="fab fa-facebook-f"></i></a>
          <a href="#"><i className="fab fa-instagram"></i></a>
          <a href="#"><i className="fab fa-twitter"></i></a>
          <a href="#"><i className="fab fa-tiktok"></i></a>
        </div>
      </div>

      {/* Quick Links */}
      <div className="col-lg-2 col-md-6">
        <h4 className="footer-title">Quick Links</h4>

        <ul className="footer-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#menu">Menu</a></li>
          <li><a href="#deals">Deals</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </div>

      {/* Our Menu */}
      <div className="col-lg-3 col-md-6">
        <h4 className="footer-title">Our Menu</h4>

        <ul className="footer-links">
          <li><a href="#">Burgers</a></li>
          <li><a href="#">Pizzas</a></li>
          <li><a href="#">Fries</a></li>
          <li><a href="#">Sandwiches</a></li>
          <li><a href="#">Cold Drinks</a></li>
        </ul>
      </div>

      {/* Contact */}
      <div className="col-lg-3 col-md-6">
        <h4 className="footer-title">Contact Us</h4>

        <div className="footer-contact">
          <p>📍 Manchester, United Kingdom</p>
          <p>📞 +44 123 456 7890</p>
          <p>📧 info@fastbite.com</p>
          <p>🕒 Open: 10AM - 12AM</p>
        </div>
      </div>

    </div>

    {/* Bottom */}
    <div className="footer-bottom">
      <p>
        © 2026 FastBite. All Rights Reserved.
      </p>
    </div>
  </div>
</footer>

{/* ================= FOOTER CSS ================= */}

<style>{`

.food-footer{
  background:#0b0b0b;
  padding:90px 0 25px;
  position:relative;
  overflow:hidden;
  border-top:1px solid rgba(255,255,255,0.08);
}

.food-footer::before{
  content:"";
  position:absolute;
  width:350px;
  height:350px;
  background:rgba(255,183,3,0.08);
  border-radius:50%;
  top:-150px;
  left:-120px;
  filter:blur(90px);
}

.food-footer::after{
  content:"";
  position:absolute;
  width:300px;
  height:300px;
  background:rgba(251,86,7,0.08);
  border-radius:50%;
  bottom:-120px;
  right:-120px;
  filter:blur(90px);
}

.footer-logo{
  color:#fff;
  font-size:40px;
  font-weight:900;
  margin-bottom:20px;
  position:relative;
  z-index:2;
}

.footer-logo span{
  color:#ffb703;
}

.footer-text{
  color:#bdbdbd;
  line-height:1.9;
  margin-bottom:28px;
  font-size:15px;
  max-width:340px;
  position:relative;
  z-index:2;
}

.footer-title{
  color:#fff;
  font-size:22px;
  font-weight:700;
  margin-bottom:28px;
  position:relative;
  padding-bottom:12px;
}

.footer-title::after{
  content:"";
  position:absolute;
  left:0;
  bottom:0;
  width:55px;
  height:4px;
  border-radius:30px;
  background:linear-gradient(90deg,#ffb703,#fb5607);
}

.footer-links{
  list-style:none;
  padding:0;
  margin:0;
}

.footer-links li{
  margin-bottom:14px;
}

.footer-links a{
  color:#cfcfcf;
  text-decoration:none;
  transition:0.3s;
  font-size:15px;
  position:relative;
}

.footer-links a:hover{
  color:#ffb703;
  padding-left:8px;
}

.footer-contact p{
  color:#cfcfcf;
  margin-bottom:16px;
  line-height:1.7;
  font-size:15px;
}

.footer-socials{
  display:flex;
  gap:14px;
  position:relative;
  z-index:2;
}

.footer-socials a{
  width:45px;
  height:45px;
  border-radius:50%;
  background:rgba(255,255,255,0.08);
  display:flex;
  align-items:center;
  justify-content:center;
  color:#fff;
  font-size:17px;
  transition:0.3s;
  text-decoration:none;
}

.footer-socials a:hover{
  background:linear-gradient(135deg,#ffb703,#fb5607);
  color:#111;
  transform:translateY(-5px);
}

.footer-bottom{
  margin-top:65px;
  padding-top:25px;
  border-top:1px solid rgba(255,255,255,0.08);
  text-align:center;
  position:relative;
  z-index:2;
}

.footer-bottom p{
  color:#9e9e9e;
  margin:0;
  font-size:14px;
  letter-spacing:0.5px;
}

@media(max-width:991px){

  .food-footer{
    padding:70px 0 20px;
  }

  .footer-logo{
    font-size:34px;
  }

}

@media(max-width:576px){

  .footer-title{
    margin-top:10px;
  }

  .footer-bottom{
    margin-top:45px;
  }

}

`}</style>

{/* ================= FONT AWESOME CDN ================= */}

<link
  rel="stylesheet"
  href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"
/>

