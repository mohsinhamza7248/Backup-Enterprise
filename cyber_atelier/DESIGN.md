---
name: Cyber-Atelier
colors:
  surface: '#121414'
  surface-dim: '#121414'
  surface-bright: '#38393a'
  surface-container-lowest: '#0c0f0f'
  surface-container-low: '#1a1c1c'
  surface-container: '#1e2020'
  surface-container-high: '#282a2b'
  surface-container-highest: '#333535'
  on-surface: '#e2e2e2'
  on-surface-variant: '#c4c7c7'
  inverse-surface: '#e2e2e2'
  inverse-on-surface: '#2f3131'
  outline: '#8e9192'
  outline-variant: '#444748'
  surface-tint: '#c9c6c5'
  primary: '#c9c6c5'
  on-primary: '#313030'
  primary-container: '#0a0a0a'
  on-primary-container: '#7b7979'
  inverse-primary: '#5f5e5e'
  secondary: '#bdf4ff'
  on-secondary: '#00363d'
  secondary-container: '#00e3fd'
  on-secondary-container: '#00616d'
  tertiary: '#e9c349'
  on-tertiary: '#3c2f00'
  tertiary-container: '#0e0900'
  on-tertiary-container: '#947600'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#e5e2e1'
  primary-fixed-dim: '#c9c6c5'
  on-primary-fixed: '#1c1b1b'
  on-primary-fixed-variant: '#474646'
  secondary-fixed: '#9cf0ff'
  secondary-fixed-dim: '#00daf3'
  on-secondary-fixed: '#001f24'
  on-secondary-fixed-variant: '#004f58'
  tertiary-fixed: '#ffe088'
  tertiary-fixed-dim: '#e9c349'
  on-tertiary-fixed: '#241a00'
  on-tertiary-fixed-variant: '#574500'
  background: '#121414'
  on-background: '#e2e2e2'
  surface-variant: '#333535'
typography:
  display-lg:
    fontFamily: Playfair Display
    fontSize: 72px
    fontWeight: '700'
    lineHeight: 80px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Playfair Display
    fontSize: 48px
    fontWeight: '600'
    lineHeight: 56px
  headline-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
  headline-md:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '500'
    lineHeight: 40px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-caps:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.1em
  button:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
    letterSpacing: 0.05em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  base: 8px
  container-max: 1440px
  gutter: 24px
  margin-desktop: 80px
  margin-tablet: 40px
  margin-mobile: 20px
---

## Brand & Style

This design system embodies the intersection of heritage craftsmanship and a futuristic digital frontier. It targets a discerning audience that values the tactile nature of luxury footwear and the avant-garde energy of high-tech aesthetics. The emotional response is one of exclusive mystery—evoking the feeling of a private, late-night boutique in a high-end cyberpunk district.

The style is a calculated mix of **Minimalism** and **Glassmorphism**, accented by **High-Contrast** neon elements. We utilize vast "blackspace" to allow product photography to breathe, while integrating organic textures like walnut wood to ground the digital experience in physical luxury. The visual narrative is "Tactile-Tech"—where soft glows meet sharp, editorial precision.

## Colors

The palette is rooted in deep obsidian tones to provide a high-fashion canvas. 
- **Black (#0A0A0A)** and **Charcoal (#111111)** form the structural foundation, creating a void-like depth.
- **Neon Blue (#00E5FF)** is used sparingly for interactive cues and "energy" lines, representing the futuristic "Horizon" element.
- **Luxury Gold (#D4AF37)** provides the "X" factor—used for premium branding, call-to-actions, and hardware details (buckles, zippers).
- **Walnut Wood (#6B4F3A)** is a textural accent color, used in backgrounds or dividers to evoke the feeling of a physical luxury atelier.
- **Soft White (#F5F5F5)** ensures maximum legibility against the dark void.

## Typography

The typography strategy balances editorial elegance with functional clarity. 

**Playfair Display** is our voice of heritage. It is reserved for large display titles and headlines, often set with tighter letter-spacing to emphasize its high-contrast strokes. **Inter** provides the technical precision required for the "modern" side of the brand. It is used for all body copy, navigation, and UI labels to ensure accessibility and a clean, systematic feel. 

For a high-fashion look, we utilize **label-caps** for small headers and meta-data, creating a structured, grid-like information hierarchy.

## Layout & Spacing

The layout follows a **fixed grid** philosophy for desktop to maintain a curated, editorial "lookbook" feel, while transitioning to a **fluid grid** for mobile devices. 

We utilize a 12-column system with generous outer margins (80px on desktop) to push content toward the center, creating a sense of focused luxury. Spacing follows an 8px rhythmic scale. We favor large "hero" sections where images span 8 to 12 columns, contrasted by asymmetrical text placements that span 4 to 6 columns. This intentional use of white space (or "dark space") mimics the layout of a premium print magazine.

## Elevation & Depth

Depth in this design system is achieved through **Luminous Layers** rather than traditional drop shadows. 

1.  **The Void (Base):** The #0A0A0A background serves as the lowest level.
2.  **The Glass Layer:** Elevated cards use a semi-transparent #111111 fill with a `backdrop-filter: blur(20px)`.
3.  **Neon Tracing:** Instead of shadows, the highest level components (like active buttons or featured cards) use a 1px border with a soft outer glow (`box-shadow`) in Neon Blue or Gold.
4.  **Floating Elements:** Elements should feel like they are floating in space. Use subtle, slow-moving CSS blurs in the background (using Walnut Wood and Neon Blue colors) to create a sense of atmospheric depth without sharp edges.

## Shapes

We use **Soft (Level 1)** roundedness. High-fashion aesthetics often lean toward sharp corners, but the "Soft" setting (4px - 12px) provides a contemporary, high-tech feel that softens the "brutality" of the neon. 

- UI containers and cards: 8px (`rounded-lg`).
- Inputs and small buttons: 4px (`base`).
- Product imagery: Sharp (0px) to maintain the "editorial" photography look.

## Components

### Buttons
- **Primary:** Solid Gold (#D4AF37) with black text. Sharp corners.
- **Secondary:** Transparent with a Neon Blue (#00E5FF) 1px border and a subtle 5px outer glow on hover.
- **Ghost:** Text-only in Soft White with a Walnut Wood underline that expands on hover.

### Cards
Cards utilize the Glassmorphism effect. Background: Charcoal (#111111) at 60% opacity. Border: 1px Soft White at 10% opacity. When a card is "Featured," the border color transitions to a Neon Blue gradient.

### Input Fields
Inputs are minimalist—bottom border only (1px Soft White). Upon focus, the border transforms into a Neon Blue glow that illuminates the label above.

### Navigation
The navigation bar is a fixed glass element at the top of the screen. Links are in **label-caps** style. The active state is indicated by a small Gold dot centered beneath the link.

### Interactive "Wood" Dividers
Use the Walnut Wood color for thin (1px) horizontal rules that separate sections, giving a nod to the craftsmanship of the footwear's physical display.