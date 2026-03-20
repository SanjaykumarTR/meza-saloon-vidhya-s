import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaStar, FaChevronLeft, FaChevronRight } from "react-icons/fa";

const testimonials = [
  { 
    name: "Priya Sharma", 
    text: "Absolutely amazing experience! The bridal makeup was flawless and the team was so professional.", 
    rating: 5,
    photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face"
  },
  { 
    name: "Ananya Reddy", 
    text: "Best hair spa in town! My hair has never felt so soft and healthy. Will definitely come back.", 
    rating: 5,
    photo: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face"
  },
  { 
    name: "Meera Patel", 
    text: "The facial treatment was heavenly. The ambiance is so relaxing and the staff is incredibly skilled.", 
    rating: 5,
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
  },
  { 
    name: "Riya Kapoor", 
    text: "Love the manicure and pedicure services. They use premium products and the results last for weeks!", 
    rating: 4,
    photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face"
  },
  { 
    name: "Sneha Iyer", 
    text: "Got my hair colored here and it turned out exactly as I wanted. Highly recommend!", 
    rating: 5,
    photo: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&h=150&fit=crop&crop=face"
  },
];

const TestimonialSlider = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setCurrent((p) => (p + 1) % testimonials.length), 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative max-w-2xl mx-auto">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          className="glass-card p-8 md:p-12 text-center relative overflow-hidden"
          whileHover={{ boxShadow: "0 0 30px rgba(201, 162, 39, 0.3)" }}
        >
          {/* Glow effect overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-500" />
          
          {/* Customer Photo */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="relative w-20 h-20 mx-auto mb-4"
          >
            <img 
              src={testimonials[current].photo} 
              alt={testimonials[current].name}
              className="w-full h-full rounded-full object-cover border-3 border-primary shadow-lg"
            />
            <div className="absolute inset-0 rounded-full shadow-[0_0_15px_rgba(201,162,39,0.5)]" />
          </motion.div>
          
          <div className="flex justify-center gap-1 mb-4">
            {Array.from({ length: testimonials[current].rating }).map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 + i * 0.1 }}
              >
                <FaStar className="text-primary" />
              </motion.div>
            ))}
          </div>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-foreground/80 text-lg italic mb-6 leading-relaxed"
          >
            "{testimonials[current].text}"
          </motion.p>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="font-heading text-lg font-semibold text-foreground"
          >
            {testimonials[current].name}
          </motion.p>
        </motion.div>
      </AnimatePresence>

      <div className="flex justify-center gap-4 mt-6">
        <button
          onClick={() => setCurrent((p) => (p - 1 + testimonials.length) % testimonials.length)}
          className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground 
                   hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300"
        >
          <FaChevronLeft />
        </button>
        <button
          onClick={() => setCurrent((p) => (p + 1) % testimonials.length)}
          className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground 
                   hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300"
        >
          <FaChevronRight />
        </button>
      </div>
    </div>
  );
};

export default TestimonialSlider;
