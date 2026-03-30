# HAAR Design System Tokens

## Overview

HAAR follows a Chrome Hearts-inspired Gothic Minimalist aesthetic with a strict black-and-white color palette, accented with silver. The design system emphasizes extreme typography control, generous spacing, and subtle micro-interactions.

---

## Colors

### Primary Palette

```css
--color-black: #000000;       /* Primary text, borders, buttons */
--color-white: #FFFFFF;       /* Backgrounds, inverted text */
--color-silver: #C0C0C0;      /* Chrome Hearts accent */
```

### Neutral Scale (Tailwind Gray)

```css
--gray-50:  #FAFAFA;
--gray-100: #F5F5F5;          /* Product card backgrounds, subtle dividers */
--gray-200: #E5E5E5;
--gray-300: #D4D4D4;
--gray-400: #A3A3A3;
--gray-500: #737373;
--gray-600: #525252;
--gray-700: #404040;
--gray-800: #262626;          /* Hover states for black buttons */
--gray-900: #171717;
```

### Usage Guidelines

| Element | Color | Tailwind Class |
|---------|-------|----------------|
| Primary Text | Black | `text-black` |
| Background | White | `bg-white` |
| Borders | Black | `border-black` |
| Buttons (Primary) | Black BG, White Text | `bg-black text-white` |
| Buttons (Secondary) | White BG, Black Text | `bg-white text-black border border-black` |
| Disabled State | Gray 400 | `opacity-40` or `text-gray-400` |
| Out of Stock Badge | Black BG | `bg-black text-white` |

---

## Typography

### Font Families

```css
--font-sans: 'Inter', sans-serif;           /* Body, UI elements */
--font-gothic: 'Gothic A1', sans-serif;      /* Headings, logos (NEW) */
--font-pirata: 'Pirata One', cursive;        /* Accent, hero headings */
```

### Font Sizes

HAAR uses extremely precise font sizing with px values for pixel-perfect control:

| Token | Size | Usage | Tailwind Class |
|-------|------|-------|----------------|
| 3xs | 9px | Badge text, tiny labels | `text-[9px]` |
| 2xs | 10px | Form labels, disclaimers | `text-[10px]` |
| xs | 11px | Body text, product names | `text-[11px]` |
| sm | 13px | Input fields, secondary text | `text-[13px]` |
| base | 14px | - | `text-[14px]` |
| lg | 15px | - | `text-[15px]` |

### Letter Spacing

HAAR employs aggressive letter-spacing for a luxurious, editorial feel:

| Token | Value | Usage | Tailwind Class |
|-------|-------|-------|----------------|
| tight | 0.08em | Product names | `tracking-[0.08em]` |
| normal | 0.1em | Buttons, general UI | `tracking-[0.1em]` |
| wide | 0.15em | Headings, navigation | `tracking-[0.15em]` |
| wider | 0.2em | Section titles | `tracking-[0.2em]` |
| widest | 0.4em | Hero text, logos | `tracking-[0.4em]` |

**Pre-built Classes**:
- `tracking-wide` (~0.025em)
- `tracking-wider` (~0.05em)
- `tracking-widest` (~0.1em)

### Line Heights

| Token | Value | Usage | Tailwind Class |
|-------|-------|-------|----------------|
| tight | 1.2 | Product cards | `leading-tight` |
| normal | 1.5 | Default body | `leading-normal` |
| relaxed | 1.7 | Paragraphs, descriptions | `leading-[1.7]` or `leading-relaxed` |

### Font Weights

```css
--font-regular: 400;
--font-medium: 500;
--font-semibold: 600;
--font-bold: 700;
--font-black: 900;
```

**Common Patterns**:
- Labels: `font-bold tracking-widest uppercase`
- Body: `font-medium tracking-[0.05em]`
- Headings: `font-black tracking-[0.4em]`

---

## Spacing

HAAR follows Tailwind's default spacing scale (4px base unit) but favors larger values:

| Token | Value | Usage |
|-------|-------|-------|
| 0.5 | 2px | Icon gaps |
| 1 | 4px | Tight spacing |
| 2 | 8px | Input padding (vertical) |
| 3 | 12px | Card padding |
| 4 | 16px | Input padding (horizontal) |
| 6 | 24px | Section spacing |
| 8 | 32px | Large gaps |
| 10 | 40px | Section padding |
| 12 | 48px | Hero spacing |
| 16 | 64px | Large sections |
| 20 | 80px | Newsletter sections |
| 24 | 96px | Page sections |
| 32 | 128px | Hero sections |

**Common Patterns**:
- Form fields: `px-4 py-3`
- Buttons: `px-6 py-3` or `py-4`
- Cards: `p-3` or `p-12 lg:p-16`
- Sections: `py-20` or `py-32`

---

## Effects

### Grain Overlay

```css
/* Texture overlay for hero sections */
.bg-grain {
  background-image: url('data:image/svg+xml,...');
  opacity: 0.1;
  pointer-events: none;
}
```

### Grayscale Filter

All product images use grayscale by default, transitioning to color on hover:

```css
.product-image {
  filter: grayscale(100%);
  transition: filter 0.7s ease-out, transform 0.7s ease-out;
}

.product-image:hover {
  filter: grayscale(0%);
  transform: scale(1.02);
}
```

### Transitions

```css
--transition-fast: 0.2s ease;
--transition-normal: 0.3s ease;
--transition-slow: 0.7s ease-out;
```

**Common Patterns**:
- Buttons: `transition-all duration-300`
- Images: `transition-all duration-700 ease-out`
- Opacity: `transition-opacity`

---

## Component Patterns

### Buttons

#### Primary Button
```tsx
<button className="w-full bg-black text-white py-4 text-[11px] font-bold tracking-[0.2em] uppercase hover:bg-zinc-800 transition-all duration-300">
  SUBMIT
</button>
```

#### Secondary Button
```tsx
<button className="w-full border border-black py-4 text-[11px] font-bold tracking-[0.2em] uppercase bg-white text-black hover:bg-black hover:text-white transition-all duration-300">
  CANCEL
</button>
```

#### Disabled State
```tsx
<button className="opacity-40 cursor-not-allowed">
  SOLD OUT
</button>
```

### Input Fields

```tsx
<div className="flex flex-col gap-2">
  <label className="text-[10px] font-bold tracking-widest uppercase opacity-80">
    EMAIL*
  </label>
  <input
    type="email"
    placeholder="Email address"
    className="w-full border border-black px-4 py-3 text-[13px] focus:outline-none placeholder:opacity-40 bg-white rounded-none"
  />
</div>
```

### Checkboxes

```tsx
<label className="flex items-center gap-3 cursor-pointer group">
  <div className="w-4 h-4 border border-black flex items-center justify-center">
    {isChecked && <div className="w-2.5 h-2.5 bg-black" />}
  </div>
  <span className="text-[11px] font-medium tracking-wide group-hover:opacity-60 transition-opacity">
    Label Text
  </span>
  <input type="checkbox" className="sr-only" />
</label>
```

### Radio Buttons

```tsx
<label className="flex items-center gap-3 cursor-pointer group">
  <div className="relative w-4 h-4 border border-black flex items-center justify-center">
    {isSelected && <div className="w-2 h-2 bg-black rounded-full" />}
  </div>
  <span className="text-[11px] font-medium tracking-wide group-hover:opacity-60 transition-opacity">
    Option Text
  </span>
  <input type="radio" className="sr-only" />
</label>
```

### Typography Patterns

#### Section Heading
```tsx
<h2 className="text-[11px] font-medium tracking-[0.4em] uppercase mb-16 opacity-80">
  MY ACCOUNT
</h2>
```

#### Product Name
```tsx
<span className="text-[11px] font-bold tracking-[0.08em] uppercase leading-tight">
  CURB CHAIN BRACELET
</span>
```

#### Body Text
```tsx
<p className="text-xs leading-[1.7] mb-8 max-w-[420px] font-medium opacity-70 tracking-[0.03em]">
  Description text
</p>
```

### Cards

#### Product Card
```tsx
<div className="group relative aspect-square overflow-hidden cursor-pointer bg-white">
  <div className="w-full h-full flex items-center justify-center p-12 lg:p-16">
    <img
      src={image}
      alt={name}
      className="w-full h-full object-contain grayscale group-hover:grayscale-0 transition-all duration-700 ease-out group-hover:scale-[1.02]"
    />
  </div>

  <div className="absolute bottom-0 left-0 right-0 p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
    <span className="text-[11px] font-bold tracking-[0.08em] uppercase">
      {name}
    </span>
    <span className="text-[11px] font-semibold tracking-wide opacity-70">
      {price}
    </span>
  </div>
</div>
```

---

## Framer Motion Patterns

### Stagger Container

```tsx
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
};
```

### Modal Overlay

```tsx
const overlayVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.3 } },
  exit: { opacity: 0, transition: { duration: 0.2 } }
};
```

### Sidebar Slide

```tsx
const modalVariants = {
  hidden: { x: '100%' },
  visible: {
    x: 0,
    transition: {
      type: 'spring',
      stiffness: 300,
      damping: 30
    }
  },
  exit: { x: '100%', transition: { duration: 0.3 } }
};
```

---

## Layout Patterns

### Max-Width Container

```tsx
<div className="w-full max-w-[1200px] px-6 md:px-10">
  {/* Content */}
</div>
```

### Grid (Product Grid)

```tsx
<div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-px bg-gray-100">
  {/* Items */}
</div>
```

### Flex Split (Login/Register)

```tsx
<div className="w-full grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-20 lg:gap-32">
  <section>{/* Left */}</section>
  <section>{/* Right */}</section>
</div>
```

---

## Accessibility

### Screen Reader Only

```tsx
<input type="checkbox" className="sr-only" />
```

### Focus States

All interactive elements use:
```css
focus:outline-none
```

With visible focus indication via opacity changes or border changes.

---

## Responsive Breakpoints

```css
/* Tailwind defaults */
sm:  640px   /* Mobile landscape */
md:  768px   /* Tablet */
lg:  1024px  /* Desktop */
xl:  1280px  /* Large desktop */
2xl: 1536px  /* Extra large */
```

**Common Patterns**:
- Typography: `text-[11px] md:text-[13px]`
- Spacing: `mb-16 md:mb-24`
- Grid: `grid-cols-2 sm:grid-cols-3 lg:grid-cols-4`

---

## Usage Examples

### Filter Modal Header

```tsx
<div className="sticky top-0 bg-white border-b border-black z-10">
  <div className="flex justify-between items-center px-6 py-5">
    <h2 className="text-[11px] font-bold tracking-[0.2em] uppercase">
      Filter & Sort
    </h2>
    <button className="text-[11px] font-bold tracking-[0.15em] uppercase hover:opacity-50 transition-opacity">
      CLOSE
    </button>
  </div>
</div>
```

### Newsletter Section

```tsx
<section className="w-full flex flex-col items-center text-center py-20 bg-white border-t border-gray-100">
  <h3 className="text-xs font-bold tracking-[0.15em] uppercase mb-10 opacity-95">
    SUBSCRIBE TO THE NEWSLETTER
  </h3>
  <p className="text-xs leading-[1.7] mb-8 max-w-[420px] font-medium opacity-70 tracking-[0.03em]">
    To get exclusive access to our private promotion...
  </p>
  <input
    type="email"
    placeholder="Email address"
    className="w-full border border-black p-3 text-[13px] focus:outline-none placeholder:opacity-40"
  />
</section>
```

---

## Design Philosophy

1. **Minimalism**: Reduce visual noise. Use opacity over color.
2. **Typography-First**: Let type do the heavy lifting. Generous tracking creates luxury.
3. **Black & White**: No grays in primary palette. Use opacity for hierarchy.
4. **Micro-Interactions**: Subtle hover states (opacity, grayscale removal).
5. **Grid Discipline**: Strict alignment. Use Tailwind's spacing scale.
6. **Performance**: Prefer CSS transforms over layout properties for animations.

---

## References

- Chrome Hearts: Gothic luxury aesthetic
- AMBUSH: Checkerboard layouts, minimal product cards
- Editorial Design: Generous whitespace, typographic hierarchy
- Tailwind CSS 3.4: Utility-first framework
- Framer Motion 12.23: Animation library
