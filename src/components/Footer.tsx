import { Link } from "react-router-dom";
import { GiLotus } from "react-icons/gi";
import { FaInstagram, FaFacebookF, FaTwitter, FaYoutube } from "react-icons/fa";
import { useState } from "react";

const Footer = () => {
  const [email, setEmail] = useState("");

  return (
    <footer className="bg-background text-foreground border-t border-border">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <GiLotus className="text-3xl text-primary" />
              <span className="font-heading text-2xl font-bold text-foreground">Misa</span>
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground mb-6">
              Premium beauty salon offering luxurious treatments to enhance your natural beauty.
            </p>
            <div className="flex gap-4">
              {[FaInstagram, FaFacebookF, FaTwitter, FaYoutube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 rounded-full border border-border flex items-center justify-center 
                           text-muted-foreground hover:bg-primary hover:border-primary hover:text-primary-foreground transition-all duration-300"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-lg font-semibold text-foreground mb-6">Quick Links</h4>
            <div className="flex flex-col gap-3">
              {["Home", "About", "Services", "Gallery", "Book Appointment", "Contact"].map((link) => (
                <Link
                  key={link}
                  to={`/${link === "Home" ? "" : link === "Book Appointment" ? "book" : link.toLowerCase()}`}
                  className="text-sm text-muted-foreground hover:text-primary transition-colors duration-300"
                >
                  {link}
                </Link>
              ))}
            </div>
          </div>

          {/* Opening Hours */}
          <div>
            <h4 className="font-heading text-lg font-semibold text-foreground mb-6">Opening Hours</h4>
            <div className="flex flex-col gap-3 text-sm text-muted-foreground">
              <div className="flex justify-between"><span>Monday - Friday</span><span>9:00 AM - 8:00 PM</span></div>
              <div className="flex justify-between"><span>Saturday</span><span>9:00 AM - 9:00 PM</span></div>
              <div className="flex justify-between"><span>Sunday</span><span>10:00 AM - 6:00 PM</span></div>
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-heading text-lg font-semibold text-foreground mb-6">Newsletter</h4>
            <p className="text-sm text-muted-foreground mb-4">Subscribe for exclusive offers and beauty tips.</p>
            <form
              onSubmit={(e) => { e.preventDefault(); setEmail(""); }}
              className="flex flex-col gap-3"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                className="bg-muted border border-input rounded-lg px-4 py-3 text-sm text-foreground 
                         placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
              />
              <button type="submit" className="btn-gold text-sm py-2.5">Subscribe</button>
            </form>
          </div>
        </div>

        <div className="border-t border-border mt-12 pt-8 text-center text-sm text-muted-foreground">
          <p>© 2026 Misa Beauty Salon. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
