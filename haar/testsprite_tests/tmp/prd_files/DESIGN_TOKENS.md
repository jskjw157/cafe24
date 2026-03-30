# HAAR Design System - Design Tokens

Chrome Hearts Gothic Minimalist E-commerce Design System

## Typography

### Font Families

| Token | Value | Usage |
|-------|-------|-------|
| `font-sans` | Inter | Primary UI text, body copy |
| `font-gothic` | Gothic A1 | Brand headlines, logo text |
| `font-pirata` | Pirata One | Decorative accents (limited use) |

### Font Sizes

| Token | Size | Usage |
|-------|------|-------|
| `text-xs` | 0.75rem (12px) | Meta info, captions |
| `text-sm` | 0.875rem (14px) | Secondary text, labels |
| `text-base` | 1rem (16px) | Body text, default |
| `text-lg` | 1.125rem (18px) | Subheadings |
| `text-xl` | 1.25rem (20px) | Card titles |
| `text-2xl` | 1.5rem (24px) | Section headers |
| `text-3xl` | 1.875rem (30px) | Page titles |
| `text-5xl` | 3rem (48px) | Hero text, brand logo |

### Letter Spacing

| Token | Value | Usage |
|-------|-------|-------|
| `tracking-wide` | 0.025em | Button text |
| `tracking-widest` | 0.1em | Logo secondary text |
| `tracking-[0.2em]` | 0.2em | Logo primary (HAAR) |

## Colors

### Brand Colors

| Token | Hex | Usage |
|-------|-----|-------|
| `black` | #000000 | Primary text, borders, dark UI |
| `white` | #FFFFFF | Background, light text |
| `silver` | #C0C0C0 | Disabled states, subtle accents |

### Semantic Colors

| State | Color | Usage |
|-------|-------|-------|
| Disabled | `text-gray-400` | Inactive elements |
| Hover | `bg-black text-white` | Interactive elements hover |
| Border | `border-black` | Primary borders (1px) |
| Border Heavy | `border-black border-2` | Emphasis borders |

## Spacing

### Gap Tokens

| Token | Size | Usage |
|-------|------|-------|
| `gap-2` | 0.5rem (8px) | Tight grouping |
| `gap-4` | 1rem (16px) | Standard component gap |
| `gap-6` | 1.5rem (24px) | Section spacing |
| `gap-8` | 2rem (32px) | Large spacing |
| `gap-12` | 3rem (48px) | Section dividers |

### Padding Tokens

| Token | Size | Usage |
|-------|------|-------|
| `p-4` | 1rem (16px) | Card padding mobile |
| `p-6` | 1.5rem (24px) | Card padding desktop |
| `p-8` | 2rem (32px) | Container padding |
| `px-4` | 1rem (16px) | Horizontal padding mobile |
| `px-8` | 2rem (32px) | Horizontal padding desktop |
| `py-2` | 0.5rem (8px) | Button vertical padding |
| `py-3` | 0.75rem (12px) | Input vertical padding |

## Layout

### Container Sizes

| Token | Max Width | Usage |
|-------|-----------|-------|
| `max-w-7xl` | 80rem (1280px) | Main container |
| `max-w-2xl` | 42rem (672px) | Form containers |
| `max-w-md` | 28rem (448px) | Modal max width |

### Breakpoints

| Breakpoint | Min Width | Usage |
|------------|-----------|-------|
| Mobile | < 768px | Default (mobile-first) |
| Tablet (`md:`) | 768px | Tablet layouts |
| Desktop (`lg:`) | 1024px | Desktop layouts |
| Wide (`xl:`) | 1280px | Wide desktop |
| Ultra-wide (`2xl:`) | 1440px | Ultra-wide screens |

## Components

### Buttons

**Primary Button**
```css
bg-black text-white px-8 py-2 tracking-wide
hover:bg-white hover:text-black border border-black
transition-colors duration-200
```

**Secondary Button**
```css
bg-white text-black px-8 py-2 tracking-wide border border-black
hover:bg-black hover:text-white
transition-colors duration-200
```

**Disabled State**
```css
bg-gray-100 text-gray-400 cursor-not-allowed
```

### Input Fields

**Standard Input**
```css
border border-black px-4 py-3 w-full
focus:outline-none focus:ring-1 focus:ring-black
```

**Error State**
```css
border-red-500 focus:ring-red-500
```

### Cards

**Product Card**
```css
border border-black p-4 md:p-6
hover:shadow-lg transition-shadow
```

**Glass Card**
```css
bg-white/90 backdrop-blur-sm border border-black/10
```

## Animations

### Transitions

| Property | Duration | Easing |
|----------|----------|--------|
| `transition-colors` | 200ms | ease |
| `transition-all` | 300ms | ease-in-out |
| `transition-opacity` | 150ms | ease |

### Framer Motion Variants

**Fade In**
```typescript
initial={{ opacity: 0 }}
animate={{ opacity: 1 }}
transition={{ duration: 0.3 }}
```

**Slide Up**
```typescript
initial={{ y: 20, opacity: 0 }}
animate={{ y: 0, opacity: 1 }}
transition={{ duration: 0.4 }}
```

**Stagger Children**
```typescript
staggerChildren: 0.1
delayChildren: 0.2
```

## Icons

### Icon Set
- **Library**: Iconify (Tabler Icons)
- **Stroke Width**: 1.2px (consistent)
- **Size**: 20x20px default, scalable via className

### Custom Brand Icons
- `CrossIcon`: HAAR signature cross logo
- `BannerLogo`: Full HAAR banner with cross
- `AmbushStyleLogo`: HAAR® wordmark
- `SmallLogoIcon`: Bordered cross icon

### UI Icons (Iconify)
- `SearchIcon`: tabler:search
- `UserIcon`: tabler:user
- `HeartIcon`: tabler:heart
- `BagIcon`: tabler:shopping-bag
- `CloseIcon`: tabler:x
- `ChevronDownIcon`: tabler:chevron-down
- `ChevronUpIcon`: tabler:chevron-up

## Special Effects

### Grain Overlay
```css
.grain-overlay {
  position: fixed;
  opacity: 0.25;
  background-image: url('https://grainy-gradients.vercel.app/noise.svg');
  pointer-events: none;
  z-index: 50;
}
```

### Abstract Center Glow
```css
.abstract-center {
  background: radial-gradient(circle, rgba(255,255,255,0.8) 0%, rgba(200,200,200,0) 70%);
  filter: blur(60px);
  z-index: 1;
}
```

## Accessibility

### Focus States
All interactive elements must have visible focus states:
```css
focus:outline-none focus:ring-1 focus:ring-black
```

### ARIA Labels
- All icon-only buttons require `aria-label`
- Form inputs require associated `<label>` elements
- Modal dialogs require `role="dialog"` and `aria-labelledby`

### Keyboard Navigation
- Tab index: logical navigation order
- Escape key: closes modals
- Enter/Space: activates buttons

## Usage Examples

### Chrome Hearts Gothic Button
```tsx
<button className="bg-black text-white px-8 py-2 tracking-wide border border-black hover:bg-white hover:text-black transition-colors duration-200">
  ADD TO CART
</button>
```

### Product Card
```tsx
<div className="border border-black p-4 md:p-6 hover:shadow-lg transition-shadow">
  <img className="w-full aspect-square object-cover mb-4" />
  <h3 className="text-sm tracking-wide mb-2">PRODUCT NAME</h3>
  <p className="text-sm">$299</p>
</div>
```

### Glass Modal
```tsx
<div className="bg-white/90 backdrop-blur-sm border border-black/10 p-8 max-w-2xl">
  {/* Modal content */}
</div>
```

---

**Design Philosophy**: Brutal minimalism meets luxury streetwear. Every element is intentional, every border is sharp, every transition is purposeful.
