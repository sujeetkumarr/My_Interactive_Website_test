# 📦 Required Packages for Dither Background

To use the amazing Dither shader background, you need to install these packages:

## Installation Command:
```bash
pnpm add three @react-three/fiber
```

## What These Packages Do:

### **three** 
- The core Three.js library
- Provides WebGL rendering and 3D graphics
- Powers the shader system

### **@react-three/fiber**
- React renderer for Three.js
- Makes Three.js declarative and component-based
- Handles the Canvas and scene management

## Current Integration:
✅ **Dither.tsx** - Complete shader implementation with:
- **Combined shader** - Wave generation + dithering in single pass
- **Animated wave patterns** using noise functions
- **Mouse interaction** (disabled on mobile/reduced motion)
- **Theme-aware color schemes**
- **Built-in dithering effect** with Bayer matrix

✅ **Hero.tsx** - Integrated as background with:
- **Mobile fallback** (static gradient)
- **Accessibility support** (respects reduced motion)
- **Theme-responsive colors**
- **Performance optimizations**

## Technical Improvements:
- 🔧 **Simplified Architecture** - No postprocessing dependencies
- 🎯 **Single-Pass Rendering** - Wave + dither in one shader
- ⚡ **Better Performance** - Reduced GPU overhead
- 🛡️ **More Stable** - Fewer library compatibility issues
- 🎨 **Customizable Parameters** - Easy to tweak colors and effects

## Features:
- 🎨 **Theme Adaptive** - Different colors for dark/light modes
- 📱 **Mobile Optimized** - Fallback for lower-end devices  
- ♿ **Accessible** - Respects reduced motion preferences
- 🖱️ **Interactive** - Mouse interaction creates ripple effects
- ⚡ **Performant** - Hardware-accelerated WebGL shaders
- 🎯 **Pixel Perfect** - True dithering with Bayer matrix

Run the simplified install command and your stunning dithered background will be ready! 🚀