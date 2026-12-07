
import { useState } from "react";
import { motion } from "framer-motion";
import { Play, ArrowRight, X, BookOpen } from "lucide-react";

const series = [
  {
    title: "Microbes Forest",
    subtitle: "Nature's Tiny Superheroes",
    emoji: "🦠",
    color: "#DDF5E5",
    episodes: [
      "Meet the Cleanup Crew",
      "How Do Microbes Help Manage Food Waste?",
      "How Do Microbes Help Manage Human and Animal Waste?",
      "How Do Microbes Help Clean Industrial Wastewater?",
      "How Do Microbes Help Clean Toxins?",
      "How Do Microbes Help Clean Up Oil Spills?",
    ],
    count: "6 Episodes",
  },
  {
    title: "Solar City",
    subtitle: "Discover the Power of Sunshine",
    emoji: "☀️",
    color: "#FFF0CD",
    episodes: [
      "Welcome to the World of Solar Power",
      "How Fast Is Solar Power Growing?",
      "Solar Panels 101",
      "Rooftop Solar vs Solar Farms",
    ],
    count: "4 Episodes",
  },
  {
    title: "EV Street",
    subtitle: "Explore Electric Vehicles",
    emoji: "🚗",
    color: "#DFEFFF",
    episodes: [
      "All About Electric Vehicles",
      "Electric Cars vs Normal Cars",
      "EV Batteries: Lithium, Charging & Cost",
      "Different Types of Electric Vehicles",
      "3 Surprising Facts About Electric Vehicles",
    ],
    count: "5 Episodes",
  },
];

export default function Stories() {
  const [activeSeries, setActiveSeries] =
    useState<(typeof series)[number] | null>(null);

  return (
    <section className="stories-section" id="stories">
      <div className="stories-container">

        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="section-tag">
            🎬 LEARN THROUGH STORIES
          </span>

          <h2>
            Big Discoveries, <span>Little Episodes!</span>
          </h2>

          <p>
            Meet Riya and Dr. Root as they turn fascinating
            science into fun adventures.
          </p>
        </motion.div>

        <div className="stories-grid">
          {series.map((item, index) => (
            <motion.article
              key={item.title}
              className="story-card"
              style={{ backgroundColor: item.color }}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              whileHover={{ y: -8 }}
            >
              <div className="story-image">
                <span>{item.emoji}</span>
                <div className="story-play">
                  <Play size={22} fill="currentColor" />
                </div>
              </div>

              <div className="story-content">
                <span className="story-count">
                  <BookOpen size={14} />
                  {item.count}
                </span>

                <h3>{item.title}</h3>
                <p>{item.subtitle}</p>

                <button
                  className="story-button"
                  onClick={() => setActiveSeries(item)}
                >
                  View Episodes
                  <ArrowRight size={17} />
                </button>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="shorts-banner">
          <div>
            <span className="section-tag">
              ⚡ QUICK & FUN
            </span>
            <h3>Welcome to Shorts Universe!</h3>
            <p>
              Tiny videos, amazing facts and big discoveries
              in 60 seconds or less.
            </p>
          </div>

          <div className="shorts-emoji">🎬✨</div>
        </div>

      </div>

      {activeSeries && (
        <div
          className="world-modal-overlay"
          onClick={() => setActiveSeries(null)}
        >
          <motion.div
            className="episode-modal"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setActiveSeries(null)}
              aria-label="Close episodes"
            >
              <X size={22} />
            </button>

            <div className="modal-emoji">
              {activeSeries.emoji}
            </div>

            <h2>{activeSeries.title}</h2>
            <p className="episode-subtitle">
              {activeSeries.subtitle}
            </p>

            <div className="episode-list">
              {activeSeries.episodes.map((episode, index) => (
                <div className="episode-item" key={episode}>
                  <span className="episode-number">
                    {index + 1}
                  </span>
                  <span>{episode}</span>
                </div>
              ))}
            </div>

            <button
              className="primary-button"
              onClick={() => setActiveSeries(null)}
            >
              Happy Learning! ✨
            </button>
          </motion.div>
        </div>
      )}
    </section>
  );
}
