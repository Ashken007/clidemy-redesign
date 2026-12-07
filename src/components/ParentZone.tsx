
import { motion } from "framer-motion";
import {
  ShieldCheck,
  Brain,
  Heart,
  Sprout,
  BookOpen,
  Users,
  ArrowRight,
} from "lucide-react";

const benefits = [
  {
    icon: Brain,
    title: "Learning Through Curiosity",
    description:
      "Encourages children to ask questions, explore ideas and discover the world around them.",
    color: "#E8E3FF",
  },
  {
    icon: ShieldCheck,
    title: "Child-Friendly Content",
    description:
      "Enjoy age-appropriate educational experiences designed for young learners.",
    color: "#DDF4E7",
  },
  {
    icon: Heart,
    title: "Learning Made Fun",
    description:
      "Stories, characters and playful adventures make every learning moment exciting.",
    color: "#FFE8DF",
  },
  {
    icon: Sprout,
    title: "Growing a Better Planet",
    description:
      "Introduces children to nature, sustainability and caring for our planet.",
    color: "#FFF0CE",
  },
];

export default function ParentZone() {
  return (
    <section className="parent-section" id="parents">
      <div className="parent-container">

        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="section-tag">
            💚 A LITTLE SOMETHING FOR PARENTS
          </span>

          <h2>
            Big Learning, <span>Happy Growing!</span>
          </h2>

          <p>
            Because the best childhood adventures are
            filled with curiosity, creativity and discovery.
          </p>
        </motion.div>

        <div className="parent-intro">
          <motion.div
            className="parent-illustration"
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="parent-circle">
              <span>👨‍👩‍👧</span>
            </div>
            <div className="parent-floating">
              🌱 ✨ 📚
            </div>
          </motion.div>

          <motion.div
            className="parent-message"
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="parent-label">
              FOR THE GROWN-UPS
            </span>

            <h3>
              Raising curious minds, one little adventure at a time.
            </h3>

            <p>
              At CliDemy, children explore fascinating ideas
              through engaging stories and playful educational
              content. Every discovery is an opportunity to
              learn something new.
            </p>

            <div className="parent-highlight">
              <BookOpen size={21} />
              <span>
                Learning that inspires curiosity beyond the screen.
              </span>
            </div>
          </motion.div>
        </div>

        <div className="parent-benefits">
          {benefits.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                className="parent-benefit-card"
                key={item.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.12 }}
                whileHover={{ y: -7 }}
              >
                <div
                  className="benefit-icon"
                  style={{ backgroundColor: item.color }}
                >
                  <Icon size={27} />
                </div>

                <h4>{item.title}</h4>
                <p>{item.description}</p>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          className="parent-bottom"
          whileHover={{ scale: 1.02 }}
        >
          <div>
            <Users size={23} />
            <span>Let's make learning an adventure!</span>
          </div>

          <button
            onClick={() =>
              document.getElementById("worlds")?.scrollIntoView({
                behavior: "smooth",
              })
            }
          >
            Explore Learning Worlds
            <ArrowRight size={17} />
          </button>
        </motion.div>

      </div>
    </section>
  );
}
