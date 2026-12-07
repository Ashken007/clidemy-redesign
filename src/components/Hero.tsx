
import { motion } from "framer-motion";
import { ArrowRight, Play, Sparkles } from "lucide-react";

export default function Hero() {
    const smoothScrollTo = (id: string) => {
  document.getElementById(id)?.scrollIntoView({
    behavior: "smooth",
    block: "start",
  });
};
  return (
    <section className="hero">

      {/* Background Video */}
      <video
        className="hero-video"
        autoPlay
        muted
        loop
        playsInline
      >
        <source
          src="/videos/hero-video.mp4"
          type="video/mp4"
        />
      </video>

      {/* Dark Overlay */}
      <div className="hero-overlay"></div>

      <div className="hero-cloud cloud-one">☁️</div>
      <div className="hero-cloud cloud-two">☁️</div>

      <div className="hero-content">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="hero-tag"
        >
          <Sparkles size={16} />
          A WORLD OF LITTLE DISCOVERIES
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          Little Explorers,
          <br />
          <span>Big Planet</span>
          <br />
          Adventures!
        </motion.h1>

        <p>
          Discover our amazing planet through fun stories,
          playful adventures and magical learning journeys.
        </p>

        <div className="hero-actions">

          <a
            href="#worlds"
            className="primary-button"
            onClick={(e) => {
              e.preventDefault();
              smoothScrollTo("worlds");
            }}
          >
            Explore Now <ArrowRight size={19} />
          </a>

          <a
            href="#stories"
            className="secondary-button"
            onClick={(e) => {
              e.preventDefault();
              smoothScrollTo("stories");
            }}
          >
            <Play size={17} fill="currentColor" />
            Watch Our Story
          </a>

        </div>

        <div className="hero-note">
          🌱 Learn • Play • Protect our planet
        </div>

      </div>

      {/* Original Floating Planet Illustration */}
      <motion.div
        className="planet-scene"
        animate={{ y: [0, -15, 0], rotate: [0, 2, 0] }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <div className="planet-orbit">
          <div className="earth">
            <span className="earth-face">◕‿◕</span>
          </div>

          <span className="orbit-star star-one">✨</span>
          <span className="orbit-star star-two">⭐</span>
          <span className="orbit-star star-three">🌙</span>
        </div>

        <div className="planet-caption">
          Our beautiful home! 💚
        </div>
      </motion.div>

    </section>
  );
}
