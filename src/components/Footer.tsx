
import { Globe, Heart, Camera, Mail, ArrowUp } from "lucide-react";

export default function Footer() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <footer className="footer-section">
      <div className="footer-container">

        <div className="footer-main">
          <div className="footer-brand">
            <h2>
              🌍 Cli<span>Demy</span>
            </h2>

            <p>
              Little explorers, big discoveries!
              Making learning a fun adventure for every child.
            </p>

            <div className="footer-socials">
              <a href="https://www.instagram.com/clidemy/" target="_blank" rel="noreferrer" aria-label="Instagram">
                <Camera size={19} />
              </a>
              <a href="mailto:hello@clidemy.com" aria-label="Email">
                <Mail size={19} />
              </a>
            </div>
          </div>

          <div className="footer-links">
            <h4>Explore</h4>
            <button onClick={() => scrollTo("worlds")}>Learning Worlds</button>
            <button onClick={() => scrollTo("characters")}>Our Characters</button>
            <button onClick={() => scrollTo("stories")}>Our Stories</button>
          </div>

          <div className="footer-links">
            <h4>For Parents</h4>
            <button onClick={() => scrollTo("parents")}>Why CliDemy?</button>
            <button onClick={() => scrollTo("parents")}>Our Learning Approach</button>
          </div>

          <div className="footer-contact">
            <h4>Stay Curious!</h4>
            <p>Every little question leads to a big discovery.</p>
            <button onClick={() => scrollTo("worlds")}>
              Start Exploring <Globe size={16} />
            </button>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} CliDemy. All rights reserved.
          </p>

          <span>
            Made with <Heart size={14} fill="#F28B91" color="#F28B91" /> for little explorers
          </span>

          <button
            className="back-to-top"
            onClick={() => window.scrollTo({
              top: 0,
              behavior: "smooth",
            })}
            aria-label="Back to top"
          >
            <ArrowUp size={19} />
          </button>
        </div>

      </div>
    </footer>
  );
}
