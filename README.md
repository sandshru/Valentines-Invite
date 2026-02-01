# Valentine's Invite 💝

A cute, interactive Valentine's Day invite built with **Three.js** and **Vite**. This web-based experience is designed as an exercise in vibe coding—creating an immersive, beautiful interactive HTML page optimized for both desktop and mobile devices.

## Purpose

This project is a personalized Valentine's invite featuring:
- 🎨 Interactive 3D graphics powered by Three.js
- 📱 Fully responsive design supporting web and mobile
- 🎵 Audio integration for an immersive experience
- ✨ Landscape/portrait orientation detection

## Requirements

Before setting up, ensure you have:
- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn**
- A modern web browser with WebGL support

## Installation

1. **Navigate to the project directory:**
   ```bash
   cd valentines-invite
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

## Running the Development Server

Start the Vite development server with hot module reloading:

```bash
npm run dev
```

This will start a local server (typically at `http://localhost:5173`) where you can view your invite in real-time as you make changes.

## Building for Production

To create an optimized production build:

```bash
npm run build
```

This will:
- Compile TypeScript to JavaScript
- Bundle and minify your code with Vite
- Output the production-ready files to the `dist/` directory

## Previewing the Production Build

To preview the production build locally:

```bash
npm run preview
```

## Project Structure

```
valentines-invite/
├── index.html           # Main HTML entry point
├── package.json         # Project dependencies and scripts
├── tsconfig.json        # TypeScript configuration
├── src/
│   ├── main.ts          # Main TypeScript file with Three.js setup
│   └── style.css        # Stylesheets
└── public/              # Static assets (images, audio, etc.)
```

## Key Features

### Responsive Design
- Detects landscape/portrait orientation
- Mobile-optimized viewport settings
- Full-screen canvas rendering

### Three.js Integration
- 3D graphics and animations
- Custom geometries and materials
- Lighting and camera setup

### Mobile Support
- iOS-specific viewport handling
- Touch-friendly interactions
- Audio playback support

## Technologies Used

- **Three.js** - 3D graphics library
- **TypeScript** - Type-safe JavaScript
- **Vite** - Next-generation frontend build tool
- **HTML5 & CSS3** - Structure and styling

## Customization

- **Audio**: Replace `./cottage.mp3` in `src/main.ts` with your own audio file
- **3D Scene**: Modify the Three.js setup in `src/main.ts`
- **Styling**: Update `src/style.css` to change the visual appearance
- **Content**: Edit `index.html` to customize text and structure

## Tips for Development

- Use the browser's DevTools console to debug Three.js and other issues
- Test on mobile devices early to catch responsive design issues
- Vite's HMR (Hot Module Replacement) speeds up development—changes appear instantly
- Check mobile-specific features like orientation locks and fullscreen APIs

## License

This is a personal project. Feel free to use it as inspiration for your own projects!

---

Happy coding, and hope this makes for the perfect Valentine's invite! 💕
