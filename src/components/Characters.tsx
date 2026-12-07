
import { motion } from "framer-motion";
import { Sparkles, Leaf, Heart } from "lucide-react";

const characters = [
  {
    name: "Riya",
    role: "The Curious Explorer",
    emoji: "👧🏻",
    description:
      "Meet Riya! A curious little explorer who loves asking questions and discovering amazing things about our planet.",
    color: "#FFE9D9",
    badge: "Little Explorer",
  },
  {
    name: "Dr. Root",
    role: "The Science Guide",
    emoji: "🌳",
    description:
      "Meet Dr. Root! Your friendly science guide who makes big ideas simple, exciting and fun to understand.",
    color: "#DDF5E5",
    badge: "Science Buddy",
  },
];

export default function Characters() {
  return (
    <section className="characters-section" id="characters">
      <div className="characters-container">

        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="section-tag">
            ✨ YOUR FRIENDS ON THIS JOURNEY
          </span>

          <h2>
            Meet Your <span>Learning Buddies!</span>
          </h2>

          <p>
            Every great adventure needs great friends.
            Meet the characters who make learning magical!
          </p>
        </motion.div>

        <div className="characters-grid">
          {characters.map((character, index) => (
            <motion.div
              className="character-card"
              key={character.name}
              style={{ backgroundColor: character.color }}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              whileHover={{ y: -8 }}
            >
              <span className="character-badge">
                <Sparkles size={13} />
                {character.badge}
              </span>

              <motion.div
                className="character-avatar"
                animate={{ y: [0, -12, 0] }}
                transition={{
                  duration: 3 + index,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                {character.emoji}
              </motion.div>

              <div className="character-info">
                <span className="character-role">
                  {character.role}
                </span>

                <h3>{character.name}</h3>

                <p>{character.description}</p>

                <div className="character-footer">
                  <Heart size={17} fill="#F18B91" color="#F18B91" />
                  <span>Let's learn together!</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="character-bottom">
          <Leaf size={19} />
          <span>Curiosity makes every day an adventure!</span>
        </div>

      </div>
    </section>
  );
}
