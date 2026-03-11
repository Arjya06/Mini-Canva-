# 🎨 Mini Canva — Design Canvas Editor

A sleek, feature-rich design canvas editor built with **React** and **Vite**. Create, arrange, and style design elements on an interactive canvas — inspired by tools like Figma and Canva.

![Mini Canva](https://img.shields.io/badge/React-19-blue?logo=react) ![Vite](https://img.shields.io/badge/Vite-7-purple?logo=vite) ![License](https://img.shields.io/badge/License-MIT-green)


https://mini-canva-ten.vercel.app/

---

## ✨ Features

### 🎯 Canvas & Elements
- **5 Element Types** — Rectangle, Circle, Star, Text, and Image placeholder
- **Drag & Drop** — Move elements freely across the canvas
- **Resize Handles** — 8-directional resize with visual handles
- **Snap to Grid** — Toggle grid snapping for precise alignment
- **Canvas Panning** — `Space + Drag` to pan the viewport
- **Customizable Canvas Background** — Color picker in the toolbar

### 🖌️ Styling & Properties
- **Color Picker** — Full color control for every element
- **Opacity Slider** — Fine-grained transparency control (10%–100%)
- **Element Rotation** — Rotate any element 0°–360° with a slider
- **Border Radius** — Adjustable corner rounding for rectangles
- **Drop Shadow** — Toggle shadow effect per element
- **Font Controls** (Text) — Font size (8–120px), weight (Light to Extra Bold), and text alignment (Left/Center/Right)

### 📐 Layout & Organization
- **Layers Panel** — Visual layer list with z-order, sorted top-to-bottom
- **Layer Ordering** — Bring forward / Send backward controls
- **Multi-Select** — `Shift + Click` to select multiple elements
- **Alignment Tools** — Align left, center, or right when 2+ elements are selected
- **Element Locking** — Lock/unlock elements to prevent accidental edits

### ⚡ Productivity
- **Undo / Redo** — Full history stack with `Ctrl+Z` / `Ctrl+Shift+Z`
- **Duplicate** — Clone elements with `Ctrl+D`
- **Right-Click Context Menu** — Duplicate, delete, reorder via context menu
- **Keyboard Shortcuts** — Comprehensive shortcuts (press `?` to view all)
- **Export to PNG** — High-quality 2x export with one click
- **Toast Notifications** — Elegant feedback for every action

### 🎨 Design
- **Premium Dark Theme** — Sleek dark UI with custom color palette
- **Smooth Animations** — Pop-in effects, transitions, and micro-interactions
- **Google Fonts** — Inter + JetBrains Mono typography
- **Glassmorphism** — Backdrop blur effects on overlays

---

## ⌨️ Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Delete` | Delete selected element(s) |
| `Ctrl + D` | Duplicate element |
| `Ctrl + L` | Lock / Unlock element |
| `Ctrl + Z` | Undo |
| `Ctrl + Shift + Z` | Redo |
| `Shift + Click` | Multi-select elements |
| `Space + Drag` | Pan canvas |
| `Ctrl + Scroll` | Zoom in/out |
| `Esc` | Deselect / Close modals |
| `?` | Toggle shortcuts panel |

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or later)
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/Arjya06/Mini-Canva-.git
cd Mini-Canva-

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will open at `http://localhost:5173`.

### Build for Production

```bash
npm run build
npm run preview
```

---

## 🛠️ Tech Stack

| Technology | Purpose |
|-----------|---------|
| **React 19** | UI framework |
| **Vite 7** | Build tool & dev server |
| **html-to-image** | Canvas → PNG export |
| **Vanilla CSS** | Custom design system |
| **Google Fonts** | Inter & JetBrains Mono |

---

## 📁 Project Structure

```
Mini-Canva/
├── public/
├── src/
│   ├── App.jsx          # Main application (all components)
│   ├── index.css         # Complete design system & styles
│   └── main.jsx          # React entry point
├── index.html            # HTML template with SEO meta tags
├── package.json
├── vite.config.js
├── vercel.json           # Vercel deployment config
└── README.md
```

---

## 🌐 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import the repo on [vercel.com](https://vercel.com)
3. Deploy — it auto-detects Vite configuration

### Manual

```bash
npm run build
# Serve the `dist/` folder with any static hosting
```

---

## 📸 Screenshots

| Empty Canvas | Design in Progress |
|:---:|:---:|
| Clean dark canvas with grid dots | Elements with properties panel |

---

## 🤝 Contributing

1. Fork the repo
2. Create a feature branch (`git checkout -b feature/awesome`)
3. Commit your changes (`git commit -m 'Add awesome feature'`)
4. Push to the branch (`git push origin feature/awesome`)
5. Open a Pull Request

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

**Built with ❤️ by [Arjya](https://github.com/Arjya06)**
