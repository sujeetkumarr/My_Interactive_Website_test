# Developer Handoff Documentation

## Overview
This document contains the implementation details for Sujeet Kadam's portfolio website upgrades, including the new Dither shader background, DomeGallery interactive component, and updated navigation structure.

## 1. Required Package Installation

Install the following packages:

```bash
# For DomeGallery 3D interactions
pnpm add @use-gesture/react

# Toast notifications (ensure correct import)
pnpm add sonner
```

**Note:** The original Three.js packages (`three`, `@react-three/fiber`, `@react-three/postprocessing`) have been replaced with a CSS-only implementation to avoid import conflicts and improve performance.

## 2. Component Updates

### A. Dither Background Component (`/components/Dither.tsx`)

**Purpose:** Replaces the particle canvas with a high-quality dithered shader background.

**Key Features:**
- CSS-based animation (no WebGL dependencies)
- Theme-aware color schemes
- Mouse interaction effects
- Reduced motion support
- Mobile-optimized fallbacks

**Props:**
```typescript
interface DitherProps {
  waveColor?: [number, number, number]; // RGB values 0-1
  disableAnimation?: boolean;
  enableMouseInteraction?: boolean;
  isDark?: boolean;
}
```

**Usage in Hero:**
```tsx
<Dither
  waveColor={isDark ? [0.2, 0.2, 0.3] : [0.8, 0.8, 0.9]}
  disableAnimation={prefersReducedMotion}
  enableMouseInteraction={!prefersReducedMotion}
  isDark={isDark}
/>
```

### B. DomeGallery Component (`/components/DomeGallery.tsx`)

**Purpose:** Interactive 3D photo gallery displayed as a sphere.

**Key Features:**
- Preview mode (shows 6 images in rotation)
- Full-screen 3D sphere gallery
- Drag to rotate functionality
- Keyboard navigation (arrow keys, escape)
- Grayscale filter with hover color reveal
- Responsive design with mobile optimizations

**Props:**
```typescript
interface DomeGalleryProps {
  images: string[];
  overlayBlurColor?: string;
  grayscale?: boolean;
}
```

**Usage in About:**
```tsx
<DomeGallery
  images={[...arrayOfImageUrls]}
  overlayBlurColor="rgba(6,0,16,0.9)"
  grayscale={true}
/>
```

**CSS Variables:**
- `--radius`: Controls sphere radius (default: 300px)
- `--tile-radius`: Controls image tile size (default: 50px)
- `--overlay-blur-color`: Fullscreen background overlay

### C. Header Component Updates (`/components/Header.tsx`)

**Navigation Labels (Exact):**
- Home → #home
- About Me → #about
- My Creds → #creds
- My Gigs → #gigs
- Ping Me → #contact

**New Controls:**
1. **Audio Toggle**: Play/pause ambient audio with persistence
2. **Theme Toggle**: Dark/light mode with ARIA labels
3. **Download CV Button**: Scrolls to contact, then opens CV modal

**Audio Implementation:**
```tsx
// In App.tsx
<audio id="bg-audio" loop preload="auto" className="hidden">
  <source src="/assets/audio/ambient-loop.mp3" type="audio/mpeg" />
  <source src="/assets/audio/ambient-loop.ogg" type="audio/ogg" />
</audio>
```

### D. CV Modal Component (`/components/CVModal.tsx`)

**Purpose:** Shows CV download options as specified.

**Features:**
- Three CV variants: India, Dutch (coming soon), Portfolio
- Preview and download functionality
- Additional resources section
- Responsive design

## 3. Design System Updates

### Color Tokens
**Primary Accent Color:** `#00245D` (UniMelb dark blue)

Updated in `/styles/globals.css`:
```css
:root {
  --accent: #00245D;
}

.dark {
  --accent: #00245D;
}
```

### Accessibility Requirements
- All interactive elements have proper ARIA labels
- Keyboard navigation support
- `prefers-reduced-motion` respected
- Minimum 4.5:1 contrast ratio maintained
- Focus indicators visible

## 4. Performance Optimizations

### Mobile Considerations
- Dither component uses CSS instead of WebGL
- DomeGallery has mobile-specific tile sizing
- Reduced DPI on low-memory devices
- Lazy loading for gallery images

### Memory Management
- No WebGL context creation on mobile
- Efficient CSS animations
- Optimized image loading

## 5. Assets Required

### Audio Files (Placeholder paths)
```
/public/assets/audio/
├── ambient-loop.mp3
└── ambient-loop.ogg
```

### About Gallery Images
Currently using Unsplash placeholders. Replace with actual images:
```
/public/assets/about/
├── 1.jpg (Professional portrait)
├── 2.jpg (Office workspace)
├── 3.jpg (University/academic)
├── 4.jpg (Conference/presentation)
├── 5.jpg (Research/fieldwork)
├── 6.jpg (Graduation)
├── 7.jpg (Travel/study abroad)
├── 8.jpg (Networking event)
├── 9.jpg (Startup collaboration)
├── 10.jpg (Achievement/award)
├── 11.jpg (Library/study)
└── 12.jpg (Mentorship/guidance)
```

## 6. Configuration Notes

### Theme Integration
The Dither component automatically adapts to theme changes. Ensure the Hero component passes the `isDark` prop:

```tsx
<Hero isDark={isDark} ... />
```

### Audio Persistence
Audio state is stored in localStorage:
```typescript
localStorage.setItem('audioMuted', JSON.stringify(newMutedState));
```

### Reduced Motion
All animations respect the `prefers-reduced-motion` media query:
```css
@media (prefers-reduced-motion: reduce) {
  /* Disable animations */
}
```

## 7. Testing Checklist

- [ ] Navigation labels match specifications exactly
- [ ] Audio toggle works and persists across reloads
- [ ] Theme toggle affects entire UI including Dither background
- [ ] DomeGallery preview and fullscreen modes work
- [ ] CV modal opens after contact scroll
- [ ] Keyboard navigation works (arrow keys, escape, tab)
- [ ] Mobile fallbacks display correctly
- [ ] Reduced motion preferences honored
- [ ] All accent colors use #00245D
- [ ] ARIA labels present on all interactive elements

## 8. Known Issues & Future Updates

### Content Updates
⚠️ **Important:** All copy changes require approval from Sujeet before implementation.

### Placeholder Assets
- Replace Unsplash images with actual photos
- Add real ambient audio files
- Logo SVG to be provided

### Copy Guidelines
- Tone: Friendly + consultant (not too formal)
- All content marked for review in Figma comments
- No copy changes without explicit approval

## 9. Browser Support

### Minimum Requirements
- Modern browsers with CSS Grid support
- ES6+ JavaScript features
- No IE11 support required

### Fallbacks
- CSS animations for older browsers
- Static gradients for no-WebGL devices
- Graceful degradation on low-memory devices

## 10. Deployment Notes

### Environment Variables
No special environment variables required.

### Build Process
Standard React build process. No additional build steps needed.

### Performance Monitoring
Monitor for:
- Memory usage on mobile devices
- Animation performance
- Image loading times
- Audio loading/playback issues

---

**Last Updated:** December 2024
**Contact:** Sujeet Kadam for content/copy approvals
**Status:** Ready for implementation