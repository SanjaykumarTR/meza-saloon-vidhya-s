import { useState } from "react";
import SectionWrapper from "@/components/SectionWrapper";
import ServiceCard from "@/components/ServiceCard";
import BookingModal from "@/components/BookingModal";
import { motion } from "framer-motion";

// ─── Service images ────────────────────────────────────────────────────────────
// These Unsplash URLs serve as high-quality placeholders.
// Replace each URL with the corresponding local image once you place it at:
//   src/assets/services/<filename>.jpg
// e.g.  import hdMakeup from "@/assets/services/hd-makeup.jpg"
// ──────────────────────────────────────────────────────────────────────────────

const services = [
  {
    title: "HD Makeup",
    description: "Flawless, camera-ready HD makeup using premium pigments for a picture-perfect look that lasts all day.",
    image: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=600&h=400&fit=crop&q=80",
  },
  {
    title: "Saree Draping Specialist",
    description: "Elegant saree draping in various regional styles — perfect for weddings, festivals, and special occasions.",
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&h=400&fit=crop&q=80",
  },
  {
    title: "Complete Beauty & Hair Services",
    description: "A full-service beauty experience covering hair, skin, and makeup — everything you need under one roof.",
    image: "https://images.unsplash.com/photo-1560066984-138daaa0a828?w=600&h=400&fit=crop&q=80",
  },
  {
    title: "Bridal Makeup",
    description: "Stunning bridal transformations with HD and airbrush techniques tailored to your skin tone and theme.",
    image: "https://images.unsplash.com/photo-1596704017254-9b121068fb31?w=600&h=400&fit=crop&q=80",
  },
  {
    title: "Party Makeup",
    description: "Bold, glamorous party looks crafted to make you stand out and shine at any celebration.",
    image: "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=600&h=400&fit=crop&q=80",
  },
  {
    title: "Engagement Makeup",
    description: "Romantic and radiant engagement looks that beautifully capture your joy on this milestone day.",
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&h=400&fit=crop&q=80",
  },
  {
    title: "Eyebrow + Upper Lip",
    description: "Precise eyebrow shaping and upper lip threading to frame your face and enhance your natural beauty.",
    image: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=600&h=400&fit=crop&q=80",
  },
  {
    title: "Cleanup",
    description: "A refreshing deep-cleansing facial that removes impurities, unclogs pores, and leaves skin smooth and bright.",
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600&h=400&fit=crop&q=80",
  },
  {
    title: "Glow Facial",
    description: "Targeted glow-boosting facial with vitamin-rich serums that restore radiance and even out skin texture.",
    image: "https://images.unsplash.com/photo-1500840216050-6ffa99d75160?w=600&h=400&fit=crop&q=80",
  },
  {
    title: "Skin Polish",
    description: "Exfoliating skin polish treatment that buffs away dead cells, revealing smoother, more luminous skin.",
    image: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=600&h=400&fit=crop&q=80",
  },
  {
    title: "Even Skin Tone Treatment",
    description: "Brightening treatment that targets dark spots, hyperpigmentation, and uneven patches for a balanced complexion.",
    image: "https://images.unsplash.com/photo-1552693673-1bf958298935?w=600&h=400&fit=crop&q=80",
  },
  {
    title: "Gentle Face Scrub",
    description: "Mild yet effective face scrub using natural ingredients to gently slough away dullness without irritation.",
    image: "https://images.unsplash.com/photo-1526758097130-bab247274f58?w=600&h=400&fit=crop&q=80",
  },
  {
    title: "Face Steam & Mask",
    description: "Pore-opening steam followed by a nourishing face mask to deeply hydrate and detoxify your skin.",
    image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600&h=400&fit=crop&q=80",
  },
  {
    title: "Firming Treatment",
    description: "Advanced firming therapy that tightens and lifts skin, reducing fine lines for a youthful, sculpted appearance.",
    image: "https://images.unsplash.com/photo-1531299244174-d247dd4e5a66?w=600&h=400&fit=crop&q=80",
  },
  {
    title: "Glass Skin Routine",
    description: "Korean-inspired multi-step routine that delivers ultra-hydrated, translucent, mirror-like glass skin perfection.",
    image: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=600&h=400&fit=crop&q=80",
  },
];

// ──────────────────────────────────────────────────────────────────────────────

const Services = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState("");

  const handleBook = (serviceName: string) => {
    setSelectedService(serviceName);
    setModalOpen(true);
  };

  return (
    <div className="pt-20">
      {/* ── Hero banner ── */}
      <section className="relative h-[36vh] flex items-center justify-center bg-muted overflow-hidden">
        {/* Decorative glow */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-primary/5 pointer-events-none" />

        <div className="text-center px-4">
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-primary text-xs uppercase tracking-[0.35em] mb-2 font-semibold"
          >
            Welcome to
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-3"
          >
            Meza Beauty Parlour
          </motion.h1>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="h-0.5 w-24 bg-gradient-to-r from-transparent via-primary to-transparent mx-auto mb-3"
          />

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-primary text-sm uppercase tracking-[0.3em]"
          >
            Complete Beauty &amp; Hair Services
          </motion.p>
        </div>
      </section>

      {/* ── Services grid ── */}
      <SectionWrapper>
        <div className="container mx-auto px-4">
          {/* Section label */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-primary text-xs uppercase tracking-[0.3em] font-semibold">Our Offerings</span>
            <h2 className="section-heading mt-2 mb-3">All Services</h2>
            <p className="text-muted-foreground text-sm max-w-xl mx-auto">
              From flawless bridal makeovers to everyday glow-ups — experience premium beauty treatments tailored just for you.
            </p>
          </motion.div>

          {/* Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <ServiceCard
                key={service.title}
                {...service}
                index={index}
                onBook={handleBook}
              />
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* ── Booking Modal ── */}
      <BookingModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        selectedService={selectedService}
      />
    </div>
  );
};

export default Services;
