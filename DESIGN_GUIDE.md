# ALFOX.AI Certificate Verification - Design Guide

## Visual Design System

### Color Specifications

#### Primary Colors
| Color | Hex Value | Usage | Opacity |
|-------|-----------|-------|---------|
| Black | #000000 | Background | - |
| White | #FFFFFF | Text, Headings, Borders | 100% |
| Light Gray | #CFCFCF | Secondary Text | 100% |

#### Derived Colors (Opacity)
| Element | Color | Opacity | Hex (CSS) |
|---------|-------|---------|-----------|
| Glass Panel Background | White | 5% | rgba(255, 255, 255, 0.05) |
| Border Base | White | 10% | rgba(255, 255, 255, 0.10) |
| Border Hover | White | 20% | rgba(255, 255, 255, 0.20) |
| Border Focus | White | 30% | rgba(255, 255, 255, 0.30) |
| Scrollbar | White | 20% | rgba(255, 255, 255, 0.20) |
| Scrollbar Hover | White | 40% | rgba(255, 255, 255, 0.40) |

### Typography System

#### Font Family
```css
font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
  'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif;
```

#### Font Sizes & Styles

| Element | Size | Weight | Line Height | Usage |
|---------|------|--------|-------------|-------|
| Page Title | 3.5rem (56px) | 700 Bold | 1.1 | Main headings |
| Section Title | 1.875rem (30px) | 700 Bold | 1.2 | Subheadings |
| Card Title | 1.5rem (24px) | 700 Bold | 1.3 | Card headings |
| Body Text | 1rem (16px) | 400 Normal | 1.6 | Main content |
| Secondary Text | 1rem (16px) | 400 Normal | 1.6 | Light gray text |
| Small Text | 0.875rem (14px) | 400 Normal | 1.5 | Meta information |
| Tiny Text | 0.75rem (12px) | 400 Normal | 1.4 | Badges, labels |

### Component Styles

#### Glass Panel
```css
Background: rgba(255, 255, 255, 0.05)
Border: 1px solid rgba(255, 255, 255, 0.10)
Backdrop Filter: blur(12px)
Border Radius: 0.5rem (8px)
Padding: 1.5rem (24px) to 2rem (32px)
```

**Hover State:**
```css
Background: rgba(255, 255, 255, 0.08)
Border: 1px solid rgba(255, 255, 255, 0.20)
Box Shadow: 0 0 30px rgba(255, 255, 255, 0.8), inset 0 0 30px rgba(255, 255, 255, 0.15)
Transition: 300ms cubic-bezier(0.4, 0, 0.6, 1)
```

#### Buttons

##### Primary Button (Solid White)
```css
Background: #FFFFFF
Color: #000000
Padding: 0.75rem 1.5rem (12px 24px)
Border Radius: 0.5rem (8px)
Font Weight: 600
Hover:
  Box Shadow: 0 0 30px rgba(255, 255, 255, 0.8), inset 0 0 30px rgba(255, 255, 255, 0.15)
  Transform: scale(1.05)
Active:
  Transform: scale(0.95)
Transition: all 300ms
```

##### Secondary Button (Glass)
```css
Background: rgba(255, 255, 255, 0.05)
Color: #FFFFFF
Border: 1px solid rgba(255, 255, 255, 0.20)
Padding: 0.75rem 1.5rem (12px 24px)
Border Radius: 0.5rem (8px)
Font Weight: 600
Hover:
  Box Shadow: 0 0 30px rgba(255, 255, 255, 0.8), inset 0 0 30px rgba(255, 255, 255, 0.15)
  Transform: scale(1.05)
Active:
  Transform: scale(0.95)
Transition: all 300ms
```

##### Ghost Button (Text Only)
```css
Background: Transparent
Color: #FFFFFF
Border: None
Padding: 0.75rem 1.5rem (12px 24px)
Font Weight: 600
Hover:
  Color: #CFCFCF
  Transform: scale(1.05)
Active:
  Transform: scale(0.95)
Transition: all 300ms
```

#### Input Fields
```css
Background: rgba(255, 255, 255, 0.05)
Border: 1px solid rgba(255, 255, 255, 0.10)
Padding: 0.75rem 1rem (12px 16px)
Border Radius: 0.5rem (8px)
Color: #FFFFFF
Placeholder: #CFCFCF @ 50% opacity
Transition: all 300ms

Focus State:
  Border Color: rgba(255, 255, 255, 0.30)
  Box Shadow: 0 0 20px rgba(255, 255, 255, 0.5), inset 0 0 20px rgba(255, 255, 255, 0.1)
```

#### Status Badges
```css
Background: rgba(255, 255, 255, 0.10)
Border: 1px solid rgba(255, 255, 255, 0.20)
Padding: 0.25rem 0.75rem (4px 12px)
Border Radius: 9999px (Full)
Font Size: 0.75rem (12px)
Font Weight: 600
Color: #FFFFFF
```

### Spacing System

All spacing follows an 8px base unit:

| Value | Pixels | CSS Class |
|-------|--------|-----------|
| xs | 4px | - |
| sm | 8px | - |
| md | 16px | - |
| lg | 24px | - |
| xl | 32px | - |
| 2xl | 48px | - |
| 3xl | 64px | - |

### Shadows (Glow Effects)

#### Neon Glow (Base)
```css
box-shadow: 0 0 20px rgba(255, 255, 255, 0.5), inset 0 0 20px rgba(255, 255, 255, 0.1);
```

#### Neon Glow (Hover)
```css
box-shadow: 0 0 30px rgba(255, 255, 255, 0.8), inset 0 0 30px rgba(255, 255, 255, 0.15);
```

#### Subtle Glow
```css
box-shadow: 0 0 1px rgba(255, 255, 255, 0.3), inset 0 0 1px rgba(255, 255, 255, 0.3);
```

### Animation Timings

| Duration | Value | Usage |
|----------|-------|-------|
| Fast | 150ms | Micro-interactions |
| Normal | 300ms | UI transitions, hovers |
| Moderate | 500ms | Page transitions, complex animations |
| Slow | 700ms+ | Entry animations, delays |

#### Easing Functions
```css
Linear: linear
Ease In Out: cubic-bezier(0.4, 0, 0.6, 1)
Ease Out: cubic-bezier(0, 0, 0.2, 1)
Ease In: cubic-bezier(0.4, 0, 1, 1)
```

### Responsive Design

#### Breakpoints

| Name | Width | Usage |
|------|-------|-------|
| Mobile | 375px | Small phones |
| Tablet | 640px | Large phones |
| Desktop | 1024px | Tablets & small desktops |
| Large | 1280px | Large desktops |
| XL | 1536px | Extra large screens |

#### Layout Rules
- Mobile: Single column, full width with padding
- Tablet (768px+): Two columns where applicable
- Desktop (1024px+): Three columns for cards, full width for details
- Large (1280px+): Maximum width container (80rem) centered

### Accessibility Guidelines

- **Color Contrast**: All text meets WCAG AA standard (4.5:1 for body text)
- **Focus States**: Clear visible focus indicators on interactive elements
- **Typography**: Minimum 16px for body text on mobile
- **Touch Targets**: Minimum 44px x 44px for clickable elements
- **Motion**: Respects `prefers-reduced-motion` for users who prefer minimal animations

### Glass-Morphism Implementation

1. **Background Transparency**: 5% for default, 8% for hover
2. **Blur Effect**: 12px backdrop blur (CSS: `backdrop-filter: blur(12px)`)
3. **Border Rendering**: Subtle white borders at 10-30% opacity
4. **Stacking**: Multiple panels can overlap with proper z-index management
5. **Performance**: Use `will-change: transform` for smooth animations

### Elevation System

| Level | Z-Index | Usage |
|-------|---------|-------|
| Base | 0 | Page background |
| Elevated | 10 | Cards, panels |
| Modal | 40 | Dialogs, modals |
| Dropdown | 30 | Menus, tooltips |
| Fixed | 50 | Headers, sticky elements |

---

## Implementation Checklist

- [x] Black & white color palette
- [x] Glass-morphism panels with backdrop blur
- [x] Neon-white glow effects on hover
- [x] Centered, minimal layouts
- [x] Bold typography with white headings
- [x] Premium enterprise appearance
- [x] Responsive design for all devices
- [x] Smooth animations with Framer Motion
- [x] Accessibility considerations
- [x] PDF download functionality

---

## Design Tool Exports

When working with design tools (Figma, Adobe XD), ensure:
1. Export at 2x scale for retina displays
2. Use web-optimized PNG/WebP formats
3. Maintain color profiles as sRGB
4. Export components as SVG for infinite scalability
5. Apply consistent naming conventions for easy identification
