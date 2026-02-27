import { Analytics } from "@vercel/analytics/react";

export default function App() {
  return (
    <div>

      {/* Hero */}
      <section className="hero fade-in">
        <h1>Grow Your Business With a Modern Website</h1>
        <p>Fast, futuristic, and client-ready websites that increase sales.</p>
        <a href="https://wa.me/923259388131"><button>Chat on WhatsApp</button></a>
      </section>

      {/* About */}
      <section className="fade-in">
        <h2>About Us</h2>
        <p>We help local businesses look futuristic online and increase customer engagement through modern, responsive websites delivered in just 3 days.</p>
      </section>

      {/* Services */}
      <section className="fade-in">
        <h2>Our Services</h2>
        <div className="grid">
          <div className="card">
            <h3>Business Website</h3>
            <p>Landing page with contact & WhatsApp integration.</p>
          </div>
          <div className="card">
            <h3>Product Showcase</h3>
            <p>Modern gallery layouts for your products or services.</p>
          </div>
          <div className="card">
            <h3>Basic SEO Setup</h3>
            <p>Optimized structure for Google & local search visibility.</p>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="fade-in">
        <h2>Why Choose Us?</h2>
        <div className="grid">
          <div className="card">
            <h3>Fast Delivery</h3>
            <p>Website ready in 3 days.</p>
          </div>
          <div className="card">
            <h3>Affordable</h3>
            <p>One-time cost. No hidden fees.</p>
          </div>
          <div className="card">
            <h3>Mobile Friendly</h3>
            <p>Looks perfect on all devices.</p>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="contact fade-in">
        <h2>Get Your Website Today</h2>
        <p>Eid Special Offer – Limited Slots Available</p>
        <a href="https://wa.me/923259388131"><button>Order Now on WhatsApp</button></a>
      </section>

      <Analytics />

    </div>
  );
}