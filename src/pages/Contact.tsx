import { useState } from "react";
import { motion } from "framer-motion";
import SectionWrapper from "@/components/SectionWrapper";
import { FiPhone, FiMail, FiMapPin, FiClock } from "react-icons/fi";

const contactInfo = [
  { icon: FiPhone, title: "Phone", value: "+91 98765 43210", href: "tel:+919876543210" },
  { icon: FiMail, title: "Email", value: "hello@naturals.salon", href: "mailto:hello@naturals.salon" },
  { icon: FiMapPin, title: "Address", value: "123, MG Road, Bengaluru, Karnataka 560001" },
  { icon: FiClock, title: "Hours", value: "Mon-Sat: 9AM-8PM, Sun: 10AM-6PM" },
];

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  return (
    <div className="pt-20">
      <section className="relative h-[30vh] flex items-center justify-center bg-muted">
        <div className="text-center">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="section-heading mb-2">
            Contact Us
          </motion.h1>
          <p className="text-primary text-sm uppercase tracking-[0.3em]">Get In Touch</p>
        </div>
      </section>

      <SectionWrapper>
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Info + Map */}
            <div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                {contactInfo.map((c, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="glass-card p-6"
                  >
                    <c.icon className="text-2xl text-primary mb-3" />
                    <h4 className="font-heading font-semibold text-foreground mb-1">{c.title}</h4>
                    {c.href ? (
                      <a href={c.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">{c.value}</a>
                    ) : (
                      <p className="text-sm text-muted-foreground">{c.value}</p>
                    )}
                  </motion.div>
                ))}
              </div>
              {/* Map */}
              <div className="rounded-xl overflow-hidden shadow-lg h-64">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.0!2d77.607!3d12.972!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDU4JzE5LjIiTiA3N8KwMzYnMjUuMiJF!5e0!3m2!1sen!2sin!4v1"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  title="Salon Location"
                />
              </div>
            </div>

            {/* Form */}
            <motion.form
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              onSubmit={(e) => { e.preventDefault(); setForm({ name: "", email: "", subject: "", message: "" }); }}
              className="glass-card p-8 md:p-10"
            >
              <h3 className="font-heading text-2xl font-bold text-foreground mb-6">Send Us a Message</h3>
              <div className="flex flex-col gap-5">
                <input
                  required value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your Name"
                  className="bg-background border border-border rounded-lg px-4 py-3 text-foreground 
                           focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                />
                <input
                  required type="email" value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="Your Email"
                  className="bg-background border border-border rounded-lg px-4 py-3 text-foreground 
                           focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                />
                <input
                  required value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="Subject"
                  className="bg-background border border-border rounded-lg px-4 py-3 text-foreground 
                           focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
                />
                <textarea
                  required value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Your Message"
                  rows={5}
                  className="bg-background border border-border rounded-lg px-4 py-3 text-foreground 
                           focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all resize-none"
                />
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  type="submit"
                  className="btn-gold"
                >
                  Send Message
                </motion.button>
              </div>
            </motion.form>
          </div>
        </div>
      </SectionWrapper>
    </div>
  );
};

export default Contact;
