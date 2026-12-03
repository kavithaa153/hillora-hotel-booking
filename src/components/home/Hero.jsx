import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Play } from "lucide-react";
import LeafButton from "../common/LeafButton";

export default function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="hill-hero">
      <div className="hill-hero-background" />

      <div className="hill-hero-overlay" />

      <motion.div
        className="hill-hero-content"
        initial={reduceMotion ? false : { opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduceMotion ? 0 : 1.2 }}
      >
        <div className="hill-hero-label">
          <span />
          ESCAPE TO THE HILLS
          <span />
        </div>

        <h1 className="hill-hero-title">
          Stay Above

          <svg
            className="hero-leaf-decoration"
            viewBox="0 0 110 65"
            aria-hidden="true"
          >
            <path
              d="M5 57 Q50 50 95 8"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <path
              d="M60 33 Q58 5 105 4 Q95 38 60 33"
              fill="currentColor"
            />
            <path
              d="M48 43 Q70 35 78 57 Q57 57 48 43"
              fill="currentColor"
            />
          </svg>

          <br />

          the Ordinary
        </h1>

        <p className="hill-hero-description">
          A premium forest resort where nature,
          <br className="hidden sm:block" />
          {" "}comfort and luxury meet.
        </p>

        <div className="flex flex-wrap items-center gap-4 sm:gap-5">
          <LeafButton to="/rooms">
            Book Your Stay
            <ArrowRight size={18} />
          </LeafButton>

          <LeafButton to="/explore" variant="outline">
            <Play size={16} />
            Explore Resort
          </LeafButton>
        </div>
      </motion.div>
    </section>
  );
}