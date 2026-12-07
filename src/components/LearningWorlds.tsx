
import { motion } from "framer-motion";
import { ArrowUpRight, Leaf, Sun, CarFront, Play, X } from "lucide-react";
import { useState } from "react";

const worlds = [
  {
    id: "microbes",
    title: "Microbes Forest",
    subtitle: "Meet the tiny heroes of our planet!",
    emoji: "🦠",
    color: "#E1F7E8",
    tag: "Nature & Science",
    description:
      "Discover the fascinating world of microbes and learn how tiny organisms help nature recycle waste and keep our planet healthy.",
    icon: Leaf,
  },
  {
    id: "solar",
    title: "Solar City",
    subtitle: "Discover the power of sunshine!",
    emoji: "☀️",
    color: "#FFF1CE",
    tag: "Clean Energy",
    description:
      "Explore how sunlight becomes electricity and discover why solar energy helps create a cleaner, brighter future.",
    icon: Sun,
  },
  {
    id: "ev",
    title: "EV Street",
    subtitle: "Ride into a greener future!",
    emoji: "🚗",
    color: "#E0F2FF",
    tag: "Future Technology",
    description:
      "Learn about electric vehicles, batteries and how cleaner transportation can help reduce pollution.",
    icon: CarFront,
  },
  {
    id: "shorts",
    title: "Shorts Universe",
    subtitle: "Big ideas in little videos!",
    emoji: "🎬",
    color: "#F1E8FF",
    tag: "Fun Learning",
    description:
      "Explore bite-sized educational videos that make discovering our planet fun and exciting.",
    icon: Play,
  },
];

export default function LearningWorlds() {
  const [selectedWorld, setSelectedWorld] = useState<
    (typeof worlds)[number] | null
  >(null);

  return (
    <section className="worlds-section" id="worlds">
      <div className="worlds-container">
        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="section-tag">🚀 YOUR ADVENTURE STARTS HERE</span>
          <h2>
            Explore Our <span>Learning Worlds</span>
          </h2>
          <p>
            Four amazing worlds, endless discoveries!
            Choose your adventure and learn something new every day.
          </p>
        </motion.div>

        <div className="worlds-grid">
          {worlds.map((world, index) => {
            const Icon = world.icon;

            return (
              <motion.article
                key={world.id}
                className="world-card"
                style={{ backgroundColor: world.color }}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.12 }}
                whileHover={{ y: -10, scale: 1.02 }}
              >
                <span className="world-tag">{world.tag}</span>

                <div className="world-illustration">
                  <span>{world.emoji}</span>
                  <div className="world-sparkle">✨</div>
                </div>

                <div className="world-card-content">
                  <h3>{world.title}</h3>
                  <p>{world.subtitle}</p>

                  <button
                    className="world-button"
                    onClick={() => setSelectedWorld(world)}
                  >
                    Explore World
                    <ArrowUpRight size={18} />
                  </button>
                </div>

                <Icon className="world-decoration" size={30} />
              </motion.article>
            );
          })}
        </div>

        <div className="worlds-bottom">
          <span>🌱</span>
          Every little discovery makes a big difference!
        </div>
      </div>

      {selectedWorld && (
        <div
          className="world-modal-overlay"
          onClick={() => setSelectedWorld(null)}
        >
          <motion.div
            className="world-modal"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setSelectedWorld(null)}
              aria-label="Close"
            >
              <X size={22} />
            </button>

            <div className="modal-emoji">
              {selectedWorld.emoji}
            </div>

            <span className="section-tag">{selectedWorld.tag}</span>

            <h2>{selectedWorld.title}</h2>

            <p>{selectedWorld.description}</p>

            <button
              className="primary-button"
              onClick={() => setSelectedWorld(null)}
            >
              Got it! <span>✨</span>
            </button>
          </motion.div>
        </div>
      )}
    </section>
  );
}
