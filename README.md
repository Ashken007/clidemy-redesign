# CliDemy – Educational Website Redesign

CliDemy is a child-friendly educational website concept built around playful visual storytelling. It introduces young learners to topics such as nature, clean energy and electric vehicles through themed learning sections, characters and episode lists.

## 🌐 Live

[https://clidemy-redesign-gules.vercel.app/](https://clidemy-redesign-gules.vercel.app/)

## Highlights

- **Responsive landing page** with a navigation bar, hero section and footer.
- **Learning Worlds** featuring Microbes Forest, Solar City, EV Street and Shorts Universe. Selecting a world opens an information modal.
- **Learning characters** introducing Riya, the curious explorer, and Dr. Root, the science guide.
- **Story series** for Microbes Forest, Solar City and EV Street, with episode lists shown in a modal.
- **Shorts Universe** promotional section for bite-sized learning content.
- **Parent Zone** describing the site's learning approach and child-friendly content goals.
- Smooth section navigation and animated page elements.

## Tech Stack

- React 19
- TypeScript
- Vite
- Framer Motion
- Lucide React

## Getting Started

### Prerequisites

- Node.js (compatible with the installed Vite version)
- npm

### Installation

```bash
git clone https://github.com/Ashken007/clidemy-redesign.git
cd clidemy-redesign
npm install
npm run dev
```

Open the local URL printed by Vite in your terminal.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Run TypeScript project builds and create the production bundle |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

## Project Structure

```text
src/
├── components/
│   ├── Navbar.tsx
│   ├── Hero.tsx
│   ├── LearningWorlds.tsx
│   ├── Characters.tsx
│   ├── Stories.tsx
│   ├── ParentZone.tsx
│   └── Footer.tsx
├── utils/
│   └── scroll.ts
├── App.tsx
├── App.css
├── index.css
└── main.tsx

public/
├── favicon.svg
├── icons.svg
└── videos/
```

## Notes

This repository contains a frontend website. The learning-world and story interactions currently present informational modals and episode lists; the source does not implement a learning-management backend, user accounts, progress tracking or episode video playback.

The hero section references a background video at `/videos/hero-video.mp4`. Ensure that this asset is present in `public/videos/` for the video background to display.

## License

No license file is currently included in this repository.
