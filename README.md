# Futuristic Portfolio with Custom Animated Cursor

A modern, interactive web portfolio built with Angular featuring a custom animated cursor with particle trails, glow effects, and dynamic hover states.

## ✨ Features

### Custom Cursor
- **Particle Trail System**: Smooth particle effects that follow cursor movement
- **Dynamic Hover States**: Cursor transforms when hovering over interactive elements
- **Click Effects**: Burst of particles on click interactions
- **Glow Effects**: Radial gradient glow with pulsing animation
- **Responsive Design**: Automatically disabled on mobile devices
- **Neon/Gradient Colors**: Beautiful purple-to-pink gradient theme

### Portfolio Features
- Modern hero section with floating orbs
- Featured projects grid with hover effects
- Skills showcase with interactive tags
- Contact section with social links
- Fully responsive design
- Smooth animations and transitions

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm

### Installation

1. Navigate to the project directory:
```bash
cd portfolio-app
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open your browser and navigate to:
```
http://localhost:4200
```

## 🎨 Customization

### Cursor Colors
Edit `/src/app/custom-cursor/custom-cursor.component.scss`:

```scss
// Main cursor gradient
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);

// Hover state
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);

// Click state
background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
```

### Particle Settings
Edit `/src/app/custom-cursor/custom-cursor.component.ts`:

```typescript
// Particle generation interval (milliseconds)
private particleInterval: number = 30;

// Maximum particles on screen
if (this.particles.length > 50) { // Change this number
```

### Hover Detection
Add `data-cursor-hover` attribute to any element:

```html
<button data-cursor-hover>Hover Me</button>
<a href="#" data-cursor-hover>Link</a>
<div data-cursor-hover>Custom Element</div>
```

## 🛠️ Technical Implementation

### Architecture
- **Component-Based**: Standalone Angular components
- **TypeScript**: Full type safety
- **SCSS**: Modern styling with variables and mixins
- **Performance Optimized**: RequestAnimationFrame for smooth animations

### Key Components

#### CustomCursorComponent
- Tracks mouse position in real-time
- Manages particle lifecycle
- Handles hover state detection
- Implements click burst effects

#### Particle System
- Each particle has position, velocity, size, opacity, and lifetime
- Particles fade out and shrink over time
- Automatic cleanup when particles expire
- Limited particle count for performance

### Browser Compatibility
- Modern browsers (Chrome, Firefox, Safari, Edge)
- Gracefully degrades on mobile devices
- Uses CSS fallbacks where needed

## 📱 Responsive Behavior

- **Desktop (>768px)**: Full custom cursor with all effects
- **Mobile (≤768px)**: Standard cursor, all interactive features remain functional

## 🎯 Performance Considerations

- Particle count limited to 50 for optimal performance
- RequestAnimationFrame for 60fps animations
- Event delegation for hover detection
- Automatic cleanup of expired particles
- CSS transforms for hardware acceleration

## 🎨 Color Scheme

### Primary Colors
- **Purple Blue**: `#667eea`
- **Deep Purple**: `#764ba2`
- **Pink**: `#f093fb`
- **Red**: `#f5576c`

### Background
- Dark gradient: `#0a0a0f` to `#1a1a2e` to `#16213e`

## 📝 Project Structure

```
portfolio-app/
├── src/
│   ├── app/
│   │   ├── custom-cursor/
│   │   │   ├── custom-cursor.component.ts
│   │   │   ├── custom-cursor.component.html
│   │   │   └── custom-cursor.component.scss
│   │   ├── app.ts
│   │   ├── app.html
│   │   └── app.scss
│   ├── styles.scss
│   └── index.html
├── angular.json
├── package.json
└── README.md
```

## 🚀 Build for Production

```bash
npm run build
```

The build artifacts will be stored in the `dist/` directory.

## 💡 Tips for Customization

1. **Change particle colors**: Modify the `background` property in `.particle` class
2. **Adjust cursor size**: Change `width` and `height` in `.custom-cursor` class
3. **Modify glow intensity**: Adjust `box-shadow` values in cursor styles
4. **Change animation speed**: Modify `transition` duration values
5. **Add new hover states**: Extend the `getCursorClasses()` method

## 🌟 Inspiration & Credits

This project demonstrates modern web animation techniques using:
- CSS3 Transforms & Transitions
- JavaScript RequestAnimationFrame API
- Angular's reactive programming
- SCSS for maintainable styles

## 📄 License

This project is open source and available for personal and commercial use.

## 🤝 Contributing

Feel free to fork this project and customize it for your own portfolio!

---

Built with ❤️ using Angular and TypeScript