import React, { useState } from "react";
import { Instagram } from "lucide-react";
import { createRoot } from "react-dom/client";
import {
  ShieldCheck,
  CarFront,
  Sparkles,
  UserRound,
  Phone,
  Mail,
  MapPin,
  ArrowUpRight,
  Menu,
  X,
  Clock3,
  MessageCircle,
  ChevronRight,
} from "lucide-react";
import "./styles.css";

const phone = "9615237777";
const email = "shreevaletservice77@gmail.com";
const address =
  "Office No. 103, 1st Floor, Building 45, Baner Street, In Front of D-Mart, Baner, Pune – 411045";

const services = [
  {
    title: "Security Services",
    text: "Professional security services focused on dependable support and peace of mind.",
    Icon: ShieldCheck,
    number: "01",
    image: "shreesecurity.jpeg",
  },
  {
    title: "Valet Parking Services",
    text: "A welcoming and organised parking experience for your guests and visitors.",
    Icon: CarFront,
    number: "02",
    image: "shreevalet.png",
  },
  {
    title: "Housekeeping Services",
    text: "Reliable housekeeping support to help maintain clean, comfortable spaces.",
    Icon: Sparkles,
    number: "03",
    image: "shreehouse.png",
  },
  {
    title: "Bouncer Services",
    text: "Professional bouncer services for events, venues and business requirements.",
    Icon: UserRound,
    number: "04",
    image: "shreebouncer.png",
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    service: "General enquiry",
    message: "",
  });

  const [sent, setSent] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const enquiryText = `Hello Shree Multiservices, I would like to enquire about your services.

Name: ${form.name}
Phone: ${form.phone}
Email: ${form.email || "Not provided"}
Service required: ${form.service}
Requirements: ${form.message}`;

  const handleSubmit = (e) => {
    e.preventDefault();

    const subject = encodeURIComponent(`Website enquiry from ${form.name}`);

    const body = encodeURIComponent(enquiryText);

    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;

    setSent(true);
  };

  const sendWhatsApp = () => {
    if (!form.name.trim() || !form.phone.trim()) {
      document.querySelector(".contact-form")?.reportValidity();
      return;
    }

    window.open(
      `https://wa.me/91${phone}?text=${encodeURIComponent(enquiryText)}`,
      "_blank",
      "noopener,noreferrer",
    );
  };

  return (
    <>
      {/* HEADER */}
      <header className="header">
        <a
          className="brand"
          href="#home"
          onClick={closeMenu}
          aria-label="Shree Multiservices home"
        >
          <span className="brand-mark" aria-hidden="true">
            <span>SK</span>
          </span>

          <span className="brand-copy">
            <strong>SHREE MULTISERVICES</strong>
            <small>BEYOND BUSINESS, BUILDING TRUST.</small>
          </span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className={menuOpen ? "nav open" : "nav"}>
          <a href="#home" onClick={closeMenu}>
            Home
          </a>
          <a href="#about" onClick={closeMenu}>
            About
          </a>
          <a href="#services" onClick={closeMenu}>
            Services
          </a>
          <a href="#contact" onClick={closeMenu}>
            Contact
          </a>

          <a className="nav-cta" href={`tel:+91${phone}`} onClick={closeMenu}>
            Call Us <Phone size={15} />
          </a>
        </nav>
      </header>

      <main>
        {/* HOME SECTION - NO PHOTO COLLAGE */}
        <section className="hero" id="home">
          <div className="hero-pattern" />

          <div className="hero-content">
            <div className="eyebrow">
              <span /> YOUR TRUSTED SERVICE PARTNER
            </div>

            <h1>
              People you can
              <br />
              <em>count on.</em>
            </h1>

            <p>
              Professional manpower and facility services, delivered with
              reliability, care and a commitment to quality.
            </p>

            <div className="hero-actions">
              <a className="button button-gold" href="#contact">
                Get in touch <ArrowUpRight size={17} />
              </a>

              <a className="text-link" href="#services">
                Explore our services <ChevronRight size={16} />
              </a>
            </div>

            <div className="hero-trust">
              <span className="trust-icon">
                <ShieldCheck size={19} />
              </span>

              <span>
                <b>Reliable. Professional. Quality-focused.</b>
                <small>Beyond Business, Building Trust.</small>
              </span>
            </div>
          </div>

          <div className="hero-bottom">
            <span>PUNE, MAHARASHTRA</span>
            <span>SECURITY · VALET · HOUSEKEEPING · BOUNCER</span>
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section className="intro section" id="about">
          <div className="section-kicker">WELCOME TO SHREE MULTISERVICES</div>

          <div className="intro-grid">
            <h2>
              Beyond business,
              <br />
              <em>building trust.</em>
            </h2>

            <div className="intro-copy">
              <p>
                Shree Multiservices is a manpower and facility services provider
                based in Baner, Pune. We support businesses, venues and event
                requirements with a focused range of services designed to help
                day-to-day operations run smoothly.
              </p>

              <p>
                Our services include security, valet parking, housekeeping and
                bouncer services. We understand that every workplace and
                occasion has different needs, so we aim to offer dependable
                support, professional conduct and service that reflects the
                standards our clients expect.
              </p>

              <p>
                From welcoming guests and managing parking to maintaining clean
                spaces and supporting security requirements, our goal is to make
                arranging essential services straightforward. We believe in
                clear communication, attention to detail and building lasting
                relationships through consistent service.
              </p>

              <a className="inline-link" href="#contact">
                Let's talk about your requirements
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </section>

        {/* SERVICES SECTION - ALL FOUR PHOTOS RETAINED */}
        <section className="services-section section" id="services">
          <div className="section-heading">
            <div>
              <div className="section-kicker">WHAT WE DO</div>

              <h2>
                Services built around
                <br />
                <em>your needs.</em>
              </h2>
            </div>
          </div>

          <div className="service-grid">
            {services.map(({ title, text, Icon, number, image }) => (
              <article
                className="service-card"
                key={title}
                style={{
                  backgroundImage: `linear-gradient(
                      180deg,
                      rgba(5,19,38,.08) 0%,
                      rgba(5,19,38,.88) 100%
                    ), url(${image})`,
                }}
              >
                <div className="service-top">
                  <span>{number}</span>

                  <div className="service-icon">
                    <Icon size={25} />
                  </div>
                </div>

                <div className="service-card-copy">
                  <h3>{title}</h3>
                  <p>{text}</p>

                  <a href="#contact" aria-label={`Enquire about ${title}`}>
                    Enquire <ArrowUpRight size={17} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* WHY CHOOSE US */}
        <section className="why-section section">
          <div className="why-copy">
            <div className="section-kicker">
              THE SHREE MULTISERVICES APPROACH
            </div>

            <h2>
              Essential support.
              <br />
              <em>Handled professionally.</em>
            </h2>

            <p>
              Whether you are planning an event, welcoming visitors or looking
              for ongoing facility support, Shree Multiservices brings four
              practical service areas together under one point of contact.
            </p>

            <a
              className="button button-dark"
              href={`https://wa.me/91${phone}`}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={17} />
              Discuss your requirement
            </a>
          </div>

          <div className="why-points">
            <div>
              <span>01</span>
              <section>
                <b>One point of contact</b>
                <p>
                  Reach out to discuss the service support your business or
                  event needs.
                </p>
              </section>
            </div>

            <div>
              <span>02</span>
              <section>
                <b>Service-focused approach</b>
                <p>
                  Choose from security, valet parking, housekeeping and bouncer
                  services.
                </p>
              </section>
            </div>

            <div>
              <span>03</span>
              <section>
                <b>Clear communication</b>
                <p>
                  Contact us directly by phone or email to discuss requirements
                  and details.
                </p>
              </section>
            </div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section className="contact-section section" id="contact">
          <div className="contact-heading">
            <div className="section-kicker">GET IN TOUCH</div>

            <h2>
              Let's start a<br />
              <em>conversation.</em>
            </h2>

            <p>
              Have a requirement or question? Contact Shree Multiservices using
              the details below or send us an enquiry.
            </p>

            <div className="contact-details">
              <div className="contact-row">
                <span className="detail-icon">
                  <Phone size={19} />
                </span>

                <span>
                  <small>CALL US</small>

                  <b>
                    <a href="tel:+919615237777">+91 9615237777</a>
                  </b>

                  <b>
                    <a href="tel:+918888109003">+91 8888109003</a>
                  </b>
                </span>

                <ArrowUpRight className="detail-arrow" size={17} />
              </div>

              <a className="contact-row" href={`mailto:${email}`}>
                <span className="detail-icon">
                  <Mail size={19} />
                </span>

                <span>
                  <small>EMAIL US</small>
                  <b>{email}</b>
                </span>

                <ArrowUpRight className="detail-arrow" size={17} />
              </a>

              <div className="contact-row address-row">
                <span className="detail-icon">
                  <MapPin size={19} />
                </span>

                <span>
                  <small>VISIT OUR OFFICE</small>
                  <b>{address}</b>
                </span>
              </div>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-title">
              <span>ENQUIRY FORM</span>
              <small>We'd be happy to hear from you.</small>
            </div>

            <label>
              Your name
              <input
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Enter your name"
              />
            </label>

            <div className="form-two">
              <label>
                Phone number
                <input
                  required
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="Your phone number"
                />
              </label>

              <label>
                Email address
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                />
              </label>
            </div>

            <label>
              Service interested in
              <select
                value={form.service}
                onChange={(e) => setForm({ ...form, service: e.target.value })}
              >
                <option>General enquiry</option>
                <option>Security Services</option>
                <option>Valet Parking Services</option>
                <option>Housekeeping Services</option>
                <option>Bouncer Services</option>
              </select>
            </label>

            <label>
              Your message
              <textarea
                rows="4"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell us briefly how we can help..."
              />
            </label>

            <div className="enquiry-actions">
              <button
                className="button button-gold submit-button"
                type="submit"
              >
                <Mail size={16} /> Send by Email
              </button>

              <button
                className="button button-whatsapp submit-button"
                type="button"
                onClick={sendWhatsApp}
              >
                <MessageCircle size={17} />
                Send by WhatsApp
              </button>
            </div>

            {sent && (
              <p className="form-note">
                Your email app should open with your enquiry details ready to
                send. If it doesn't, email us directly at
                {email}.
              </p>
            )}

            <p className="form-note">
              This form opens your email app; it does not store submissions on
              this website.
            </p>
          </form>
        </section>

        {/* OFFICE LOCATION */}
        <section className="location-section section" id="location">
          <div className="location-heading">
            <div>
              <div className="section-kicker">FIND US</div>

              <h2>
                Our office <em>location.</em>
              </h2>
            </div>

            <a
              className="inline-link"
              href="https://www.google.com/maps/search/?api=1&query=Office+No.+103%2C+1st+Floor%2C+Building+45%2C+Baner+Street%2C+D-Mart+Off+Side%2C+Baner%2C+Pune+411045"
              target="_blank"
              rel="noreferrer"
            >
              Get directions <ArrowUpRight size={16} />
            </a>
          </div>

          <div className="location-card">
            <div className="location-info">
              <div className="location-topline">
                <div className="location-pin">
                  <MapPin size={22} />
                </div>

                <span>OUR OFFICE · PUNE</span>
              </div>

              <h3>
                Visit <em>Shree Multiservices.</em>
              </h3>

              <p className="location-address">{address}</p>

              <div className="location-meta">
                <span>
                  <MapPin size={15} /> Baner, Pune
                </span>

                <span>
                  <Clock3 size={15} /> Contact for office hours
                </span>
              </div>

              <div className="location-note">
                We welcome enquiries about our security, valet parking,
                housekeeping and bouncer services. Call or email us before
                visiting.
              </div>

              <a
                className="button button-gold"
                href="https://www.google.com/maps/search/?api=1&query=Office+No.+103%2C+1st+Floor%2C+Building+45%2C+Baner+Street%2C+D-Mart+Off+Side%2C+Baner%2C+Pune+411045"
                target="_blank"
                rel="noreferrer"
              >
                Open in Google Maps <ArrowUpRight size={16} />
              </a>
            </div>

            <iframe
              title="Map showing Shree Multiservices office in Baner, Pune"
              src="https://www.google.com/maps?q=Office%20No.%20103%2C%201st%20Floor%2C%20Building%2045%2C%20Baner%20Street%2C%20D-Mart%20Off%20Side%2C%20Baner%2C%20Pune%20411045&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <a className="footer-brand" href="#home">
          <span className="brand-mark" aria-hidden="true">
            <span>SK</span>
          </span>

          <span>
            <b>SHREE MULTISERVICES</b>
            <small>BEYOND BUSINESS, BUILDING TRUST.</small>
          </span>
        </a>

        <p>Your Trusted Service Partner!</p>

        <div className="footer-links">
          <a href="#home">Home</a>
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>
          <a href="#location">Location</a>
          <a
            href="https://www.instagram.com/shreemultiservicesbaner/"
            target="_blank"
            rel="noopener noreferrer"
            className="instagram-link"
          >
            <Instagram size={20} strokeWidth={2.2} />
            Instagram
          </a>
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} Shree Multiservices. All rights
            reserved.
          </span>

          <span>Pune, Maharashtra</span>
        </div>
      </footer>

      {/* FLOATING WHATSAPP BUTTON */}
      <a
        className="whatsapp-float"
        href={`https://wa.me/91${phone}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with Shree Multiservices on WhatsApp"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 32 32"
          width="32"
          height="32"
          fill="white"
          aria-hidden="true"
        >
          <path d="M16 .5C7.45.5.5 7.45.5 16c0 2.73.72 5.4 2.08 7.76L.5 31.5l7.96-2.08A15.4 15.4 0 0 0 16 31.5c8.55 0 15.5-6.95 15.5-15.5S24.55.5 16 .5zm0 28.3c-2.4 0-4.76-.65-6.8-1.89l-.49-.29-4.72 1.24 1.26-4.6-.32-.51A12.75 12.75 0 0 1 3.05 16C3.05 8.85 8.85 3.05 16 3.05S28.95 8.85 28.95 16 23.15 28.8 16 28.8zm7.05-9.55c-.39-.2-2.3-1.14-2.66-1.27-.36-.13-.62-.2-.88.2-.26.39-1.01 1.27-1.24 1.53-.23.26-.46.29-.85.1-.39-.2-1.65-.61-3.14-1.94-1.16-1.03-1.95-2.3-2.18-2.69-.23-.39-.02-.6.17-.79.18-.17.39-.46.59-.69.2-.23.26-.39.39-.65.13-.26.07-.49-.03-.69-.1-.2-.88-2.12-1.2-2.9-.32-.76-.65-.66-.88-.67h-.75c-.26 0-.69.1-1.05.49-.36.39-1.38 1.34-1.38 3.25s1.41 3.77 1.61 4.03c.2.26 2.77 4.23 6.71 5.93.94.4 1.67.65 2.24.83.94.3 1.79.26 2.46.16.75-.11 2.3-.94 2.63-1.85.33-.91.33-1.69.23-1.85-.1-.16-.36-.26-.75-.46z" />
        </svg>
      </a>
    </>
  );
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
