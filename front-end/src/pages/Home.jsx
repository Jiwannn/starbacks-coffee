import React, { useState } from 'react';
import { Link } from 'react-router-dom';
const Home = () => {
  const [contact, setContact] = useState({
    name: '',
    _replyto: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState(null);

  const onChange = (e) => {
    const { name, value } = e.target;
    setContact((prev) => ({ ...prev, [name]: value }));
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setStatus(null);

    try {
      console.log("Sending contact data:", contact);

      const phpResponse = await fetch("http://localhost/starbacks-php/post_message.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(contact),
      });

      console.log("PHP Response status:", phpResponse.status);

      let phpResult = { success: false, message: "PHP request failed" };
      
      try {
        phpResult = await phpResponse.json();
        console.log("PHP Response data:", phpResult);
      } catch (jsonError) {
        console.error("Failed to parse PHP response:", jsonError);
      }

      const formspreeResponse = await fetch("https://formspree.io/f/xjklekve", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(contact),
      });

      const formspreeResult = await formspreeResponse.json();
      console.log("Formspree Response:", formspreeResult);

      if (phpResponse.ok && formspreeResponse.ok) {
        setStatus({ type: "success", text: "Message sent!" });
        setContact({
          name: "",
          _replyto: "",
          phone: "",
          subject: "",
          message: ""
        });
      } else if (formspreeResponse.ok) {
        setStatus({ type: "warning", text: "Message sent via email, but failed to save to database." });
      } else {
        setStatus({ type: "error", text: "Failed to send message." });
      }

    } catch (err) {
      console.error("Contact form error:", err);
      setStatus({ type: "error", text: "Network error. Please check your connection." });
    }

    setSending(false);
  };

  return (
    <div className="home">
      <section className="content">
        <div className="content-video-bg">
          <video autoPlay muted loop playsInline>
            <source src="/live.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
          <div className="video-overlay"></div>
        </div>
        <div className="content-text">
          <h2>☕StarBacks Coffee</h2>
          <p>Gusto mo bang mag kape?</p>
        </div>
      </section>

      <div className="menu" id="menu">
        <div className="menu-header">
          <h3>Menu</h3>
        </div>
        <div className="menu-content">
          <Link to="/hot-coffees" className="menu-category">
            <div className="hot-coffees">
              <div className="hot-coffees-image">
                <img src="/hotcoffee.jpg" alt="Hot Coffees" />
              </div>
              <div className="hot-coffees-body">
                <h2>Hot Coffees</h2>
                <label>Traditional espresso drinks and brewed coffee</label>
              </div>
            </div>
          </Link>

          <Link to="/cold-coffees" className="menu-category">
            <div className="cold-coffees">
              <div className="cold-coffees-image">
                <img src="/coldcoffees.jpg" alt="Cold Coffees" />
              </div>
              <div className="cold-coffees-body">
                <h2>Cold Coffees</h2>
                <label>Iced versions of our classic drinks</label>
              </div>
            </div>
          </Link>

          <Link to="/frappe" className="menu-category">
            <div className="frappucino-coffees">
              <div className="frappucino-coffees-image">
                <img src="/frappe.jpg" alt="Frappuccino" />
              </div>
              <div className="frappucino-coffees-body">
                <h2>Frappuccino</h2>
                <label>Blended iced coffee drinks</label>
              </div>
            </div>
          </Link>
        </div>
      </div>

      {/* Contact Section */}
      <div className="contact-container" id="contact">
        <div className="contact-info">
          <div className="info-card">
            <i className="fas fa-clock"></i>
            <h3>Business Hours</h3>
            <p>Monday - Friday: 7:00 AM - 10:00 PM</p>
            <p>Saturday - Sunday: 8:00 AM - 11:00 PM</p>
          </div>
          <div className="info-card">
            <i className="fas fa-phone"></i>
            <h3>Phone</h3>
            <p>+63 919 428 6863</p>
          </div>
          <div className="info-card">
            <i className="fas fa-envelope"></i>
            <h3>Email</h3>
            <p>info@starbaks.com</p>
            <p>support@starbaks.com</p>
          </div>
          <div className="info-card">
            <i className="fas fa-map-marker-alt"></i>
            <h3>Main Store</h3>
            <p>123 Coffee Street</p>
            <p>Davao City, Mindanao</p>
          </div>
        </div>

        {/* Contact Form Section */}
        <div className="contact-form-section">
          <h2>Send Us a Message</h2>
          <div className="contact-form-container">
            <form className="contact-form" onSubmit={handleContactSubmit}>
              <input type="hidden" name="_subject" value="New message from StarBacks website" />
              <input type="hidden" name="_captcha" value="false" />

              <div className="form-group">
                <input type="text" id="name" name="name" value={contact.name} onChange={onChange} required />
                <label>Your Name</label>
              </div>
              <div className="form-group">
                <input type="email" id="email" name="_replyto" value={contact._replyto} onChange={onChange} required />
                <label>Email Address</label>
              </div>
              <div className="form-group">
                <input type="tel" id="phone" name="phone" value={contact.phone} onChange={onChange} />
                <label>Phone Number</label>
              </div>
              <div className="form-group">
                <select id="subject" name="subject" value={contact.subject} onChange={onChange} required>
                  <option value="" disabled>
                    Select Subject
                  </option>
                  <option value="general">General Inquiry</option>
                  <option value="feedback">Feedback</option>
                  <option value="complaint">Complaint</option>
                  <option value="partnership">Partnership</option>
                </select>
              </div>
              <div className="form-group">
                <textarea id="message" name="message" value={contact.message} onChange={onChange} required></textarea>
                <label>Your Message</label>
              </div>
              <button type="submit" className="submit-btn" disabled={sending}>
                {sending ? 'Sending...' : 'Send Message'}
              </button>
              {status && <div className={`form-status ${status.type}`}>{status.text}</div>}
            </form>
          </div>
        </div>

        {/* Store Locations Section */}
        <div className="store-locations">
          <h2>Our Locations in Mindanao</h2>
          <div className="location-cards">
            <div className="location-card">
              <h3>Davao City Branch</h3>
              <p><i className="fas fa-map-marker-alt"></i> 123 Coffee Street, Davao City</p>
              <p><i className="fas fa-clock"></i> 7:00 AM - 10:00 PM</p>
            </div>
            <div className="location-card">
              <h3>Cagayan de Oro Branch</h3>
              <p><i className="fas fa-map-marker-alt"></i> 456 Brew Avenue, Cagayan de Oro</p>
              <p><i className="fas fa-clock"></i> 7:00 AM - 10:00 PM</p>
            </div>
            <div className="location-card">
              <h3>General Santos Branch</h3>
              <p><i className="fas fa-map-marker-alt"></i> 789 Roast Road, General Santos</p>
              <p><i className="fas fa-clock"></i> 7:00 AM - 10:00 PM</p>
            </div>
          </div>
        </div>
        {/* Social Media Section */}
        <div className="social-media">
          <h2>Connect With Us</h2>
          <div className="social-links">
            <button className="social-link" aria-label="Facebook">
              <i className="fab fa-facebook"></i>
            </button>
            <button className="social-link" aria-label="Instagram">
              <i className="fab fa-instagram"></i>
            </button>
            <button className="social-link" aria-label="Twitter">
              <i className="fab fa-twitter"></i>
            </button>
            <button className="social-link" aria-label="TikTok">
              <i className="fab fa-tiktok"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;