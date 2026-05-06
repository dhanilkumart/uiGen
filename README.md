# UIcraft — UI Component Builder

A web app to browse a library of 51 pre-built UI components, customize them with live controls, preview them in real time, and download them as PNG images.

Built with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **html-to-image**, **Zustand**, **lucide-react**, and **react-colorful**.

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

```bash
npm run dev    # Start dev server
npm run build  # Production build
npm run start  # Run production build
npm run lint   # ESLint
```

## What's included

### App shell
- 56px topbar (logo, canvas-bg picker, zoom, copy CSS, export PNG, scale 1x/2x/3x, shortcuts help)
- 260px sidebar (search, category tabs, collapsible groups, live thumbnail previews)
- Center canvas with scroll-zoom, fade transitions, dimensions readout, empty state
- 300px right editor panel (collapsible accordions: Content, Colors, Typography, Size & Spacing, Border & Shadow, Background, Effects)
- Mobile bottom bar with library/edit bottom sheets

### Editor controls
- ColorPicker (react-colorful + presets, popover)
- SliderControl (range + numeric input)
- ToggleControl, TextControl/textarea
- SelectControl (dropdown + pill variant)
- FontControl (5 Google fonts + System UI rendered in their own font)
- ShadowControl (5 presets)
- IconControl (60+ Lucide icons)
- Align / Weight pill groups

### Component library (51)
- **Cards (12):** Simple, Profile, Stats, Product, Pricing, Testimonial, Notification, Blog, Glass, Feature, Event, Alert
- **Pills & Badges (10):** Simple, Icon, Dot, Count, Tag Cloud, Status, Trend, Category, Avatar, Keyboard
- **Buttons (8):** Primary, Outline, Icon, Badge, Loading, Split, Social, Group
- **Avatars (5):** Single, With Info, Stack, Group, Upload
- **Stats (6):** Metric, Progress Bar, Donut Chart, Comparison, Sparkline, Leaderboard
- **Inputs (4):** Text, Search, Form Group, Toggle
- **Misc (6):** Empty State, Mention, File Chip, Rating, Step Indicator, Color Palette

### Export
- `html-to-image` captures `#export-target` at 1x / 2x / 3x pixel ratio
- Auto-pads with 48 px transparent breathing room
- Background respects the canvas selector (transparent by default)
- Filename `{component-id}-uicraft.png`

### Keyboard shortcuts
| Keys | Action |
| --- | --- |
| ⌘/Ctrl + E | Export PNG |
| ⌘/Ctrl + C | Copy CSS |
| ⌘/Ctrl + Z | Undo |
| R | Reset to defaults |
| [ / ] | Previous / next component |

### State
Single Zustand store: `selectedComponentId`, `componentProps`, history (last 20), canvas bg, zoom, export scale, search/category, mobile sheet.

## File map

```
app/
  layout.tsx          # Fonts + metadata
  page.tsx            # Main page
  globals.css         # Theme tokens, scrollbar, checkerboard
components/
  shell/              # Topbar, Sidebar, EditorPanel, Canvas, MobileBar, Toaster
  editor/             # FieldRenderer + control primitives
  ui-components/
    cards/   pills/   buttons/   avatars/   stats/   inputs/   misc/
    registry.ts       # All 51 components with full editorConfig
lib/
  store.ts            # Zustand
  export.ts           # html-to-image PNG export
  clipboard.ts        # Computed-style → CSS class
  toast.ts            # Toast queue
  cn.ts               # clsx + tailwind-merge
types/
  component.ts        # ComponentMeta + EditorField types
```
