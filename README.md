# 🌐 3D Creative Portfolio - Caner Dedeoğlu

![Portfolio Demo](assets/screenshot.png)

> An immersive, high-performance 3D portfolio website built with **React Three Fiber** and **Webgl**. Featuring a cinematic glassmorphic design, ambient audio landscapes, and advanced interactive elements.

## ✨ Features

- **🎨 Interactive 3D Hero**: A mesmerizing, real-time rendered glass Torus Knot with transmission and distortion effects.
- **🔊 Spatial Audio Engine**: Custom-built sound engine for UI interactions (clinking, hovering) and ambient backgrounds, fully optimized for iOS policies.
- **🖱️ Custom Cursor System**: A lag-free, physics-based custom cursor with hover states.
- **🔒 Security Features**:
  - Disabled Right-Click (Context Menu).
  - Disabled Developer Tools shortcuts (F12, Ctrl+Shift+I).
  - Custom Console Warning for curious developers.
- **📱 Mobile Optimized**: Full responsive layout with `dvh` support for Safari and Notch/Dynamic Island compatibility.
- **⚡ Performance**: Optimized with React Suspense, Texture Preloading, and efficient ref-based animations.

## 🛠️ Tech Stack

- **Core**: [React 18](https://reactjs.org/), [Vite](https://vitejs.dev/)
- **3D Engine**: [Three.js](https://threejs.org/), [@react-three/fiber](https://docs.pmnd.rs/react-three-fiber)
- **Helpers**: [@react-three/drei](https://github.com/pmndrs/drei)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Styling**: Modern CSS3, Glassmorphism, Responsive Design

## 🚀 Getting Started

Clone the project and install dependencies:

```bash
git clone https://github.com/your-username/3d-portfolio.git
cd 3d-portfolio
npm install
```

Start the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

## 📂 Project Structure

```
src/
├── components/     # React Components (Experience, Interface, Menu...)
├── utils/          # Helper hooks (useAudio, animations...)
├── index.css       # Global styles & resets
└── main.jsx        # Entry point & Security configurations
```

## 🛡️ License

This project is open for personal viewing. All 3D assets and designs are intellectual property of **Caner Dedeoğlu**.

---
*Created with ❤️ by Caner Dedeoğlu*
