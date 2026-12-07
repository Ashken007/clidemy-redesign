
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { smoothScrollTo } from "../utils/scroll";

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="navbar"
    >
      <a
        href="#"
        className="logo"
        onClick={(e) => {
          e.preventDefault();
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
      >
        <span className="logo-icon">🌍</span>
        <span>Cli<span>Demy</span></span>
      </a>

      <div className="nav-links">
        <a href="#worlds" onClick={(e) => {
          e.preventDefault();
          smoothScrollTo("worlds");
        }}>
          Explore Worlds
        </a>

        <a href="#stories" onClick={(e) => {
          e.preventDefault();
          smoothScrollTo("stories");
        }}>
          Our Stories
        </a>

        <a href="#parents" onClick={(e) => {
          e.preventDefault();
          smoothScrollTo("parents");
        }}>
          For Parents
        </a>
      </div>

      <a
        href="#worlds"
        className="nav-button"
        onClick={(e) => {
          e.preventDefault();
          smoothScrollTo("worlds");
        }}
      >
        Let's Explore <Sparkles size={16} />
      </a>
    </motion.nav>
  );
}
