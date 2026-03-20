import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import SectionWrapper from "@/components/SectionWrapper";
import ServiceCard from "@/components/ServiceCard";
import TestimonialSlider from "@/components/TestimonialSlider";
import TextType from "@/components/TextType";
import heroImg from "@/assets/hero-salon.jpg";
import haircutImg from "@/assets/service-haircut.jpg";
import bridalImg from "@/assets/service-bridal.jpg";
import facialImg from "@/assets/service-facial.jpg";
import hairspaImg from "@/assets/service-hairspa.jpg";
import manicureImg from "@/assets/service-manicure.jpg";
import coloringImg from "@/assets/service-coloring.jpg";
import { GiLotus, GiScissors, GiComb, GiFlowerPot } from "react-icons/gi";

const womenServices = [
  { image: haircutImg, title: "Hair Cut & Styling", description: "Precision cuts and styling by expert stylists tailored to your unique look.", price: "₹599" },
  { image: bridalImg, title: "Bridal Makeup", description: "Look stunning on your special day with our luxury bridal packages.", price: "₹15,999" },
  { image: facialImg, title: "Facial & Skin Care", description: "Rejuvenate your skin with premium facial treatments and skincare.", price: "₹1,299" },
  { image: hairspaImg, title: "Hair Spa", description: "Luxurious hair spa treatments to nourish and revitalize your hair.", price: "₹1,499" },
  { image: coloringImg, title: "Hair Coloring", description: "Professional hair coloring with premium products for vibrant results.", price: "₹2,999" },
  { image: manicureImg, title: "Manicure & Pedicure", description: "Complete nail care services for beautiful hands and feet.", price: "₹799" },
];

const marqueeServices = [
  "Haircut", "Bridal Makeup", "Hair Spa", "Facial Treatment", "Manicure", "Pedicure",
  "Hair Coloring", "Beard Styling", "Head Massage", "Skin Care", "Saree Draping"
];

const stats = [
  { icon: GiLotus, value: "10+", label: "Years Experience" },
  { icon: GiScissors, value: "50K+", label: "Happy Clients" },
  { icon: GiComb, value: "25+", label: "Expert Stylists" },
  { icon: GiFlowerPot, value: "100+", label: "Treatments" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const Home = () => {

  return (
    <div>
      {/* Hero Section with Animated Text */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroImg} alt="Misa Beauty Salon" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/70 via-foreground/50 to-transparent" />
        </div>
        <div className="relative z-10 container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-primary font-body text-sm uppercase tracking-[0.3em] mb-4"
            >
              
            </motion.p>
            <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6"
              style={{ color: "hsl(30, 33%, 97%)" }}>
              Enhance Your{" "}
              <TextType
                text={[
                  "Natural Beauty",
                  "Hair & Beauty Services",
                  "Beautiful Every Day",
                  "Premium Salon Experience"
                ]}
                typingSpeed={80}
                deletingSpeed={40}
                pauseDuration={2000}
                showCursor={true}
                cursorCharacter="|"
                loop={true}
                className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold"
              />
            </h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-lg mb-8 leading-relaxed"
              style={{ color: "hsl(30, 33%, 97%, 0.8)" }}
            >
              Indulge in luxury treatments that nurture your body and soul. Experience the art of beauty at its finest.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="flex flex-wrap gap-4"
            >
              <Link to="/book">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="btn-gold animate-pulse-glow"
                >
                  Book Appointment
                </motion.button>
              </Link>
              <Link to="/services">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="border-2 px-8 py-3 rounded-full font-semibold transition-all duration-300 hover:bg-background/20"
                  style={{ borderColor: "hsl(30, 33%, 97%)", color: "hsl(30, 33%, 97%)" }}
                >
                  Explore Services
                </motion.button>
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* Floating element */}
        <motion.div
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="absolute bottom-20 right-20 hidden lg:block"
        >
          <GiLotus className="text-7xl text-primary/30" />
        </motion.div>
      </section>

      {/* Marquee Services Banner */}
      <div className="bg-foreground py-4 overflow-hidden relative">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-primary/10 z-10" />
        <motion.div
          className="flex whitespace-nowrap"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 25,
              ease: "linear"
            }
          }}
        >
          {[...marqueeServices, ...marqueeServices].map((service, i) => (
            <span
              key={i}
              className="mx-8 text-lg font-medium gold-gradient-text"
            >
              {service} •
            </span>
          ))}
        </motion.div>
      </div>

      {/* Stats with Section Entry Animation */}
      <SectionWrapper className="bg-muted">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="container mx-auto px-4"
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                variants={itemVariants}
                className="text-center"
              >
                <stat.icon className="text-4xl text-primary mx-auto mb-3" />
                <div className="font-heading text-3xl font-bold text-foreground">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </SectionWrapper>

      {/* Services Category Section with Tabs */}
      <SectionWrapper>
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <p className="text-primary text-sm uppercase tracking-[0.3em] mb-2">What We Offer</p>
            <h2 className="section-heading">Our Premium Services</h2>
          </motion.div>

          {/* Services Grid */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {womenServices.map((s, i) => (
              <ServiceCard key={i} {...s} index={i} />
            ))}
          </motion.div>

          <div className="text-center mt-10">
            <Link to="/services" className="btn-gold-outline inline-block">View All Services</Link>
          </div>
        </div>
      </SectionWrapper>

      {/* Testimonials with Section Entry Animation */}
      <SectionWrapper className="bg-muted">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="container mx-auto px-4"
        >
          <div className="text-center mb-12">
            <p className="text-primary text-sm uppercase tracking-[0.3em] mb-2">Client Love</p>
            <h2 className="section-heading">What Our Clients Say</h2>
          </div>
          <TestimonialSlider />
        </motion.div>
      </SectionWrapper>
    </div>
  );
};

export default Home;
