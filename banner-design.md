# 🎨 React Bits Banner Design System
## 32 Graphic-Only Banner Designs — Animated + Premium Static

> **Rule:** Zero text on banners. Pure graphic compositions using React Bits animated backgrounds + SVG/icon overlays.
> **Variants:** Each banner has an **Animated** version (React Bits bg component) and a **Premium Static** version (refined gradient/glass aesthetic).

---

## 📐 Banner Specifications

| Property | Value |
|---|---|
| Standard Web | 1200 × 628 px |
| Social Square | 1080 × 1080 px |
| Leaderboard | 728 × 90 px |
| Story/Reel | 1080 × 1920 px |
| Framework | React + Tailwind / Inline CSS |
| Animation | CSS keyframes + Canvas API |
| Graphics | SVG icons, geometric shapes, symbols |

---

## 🗂️ React Bits Background Component Index

| # | Component | Style | Best For |
|---|---|---|---|
| 1 | `Liquid Ether` | Flowing radial color blobs | Wellness, Creative, Lifestyle |
| 2 | `Prism` | Rainbow vertical light bands | Fashion, Design, Creative |
| 3 | `Dark Veil` | Deep dark radial gradient + scanlines | Tech, Cyber, Corporate |
| 4 | `Light Pillar` | Vertical glowing beams from floor | Speaker, Events, Performance |
| 5 | `Silk` | Fluid wave ribbons on dark bg | Beauty, Luxury, Wellness |
| 6 | `Floating Lines` | Horizontal glowing drifting lines | Tech, Minimal, Corporate |
| 7 | `Light Rays` | Radiating spotlight beams | Speaker, Fitness, Drama |
| 8 | `Pixel Blast` | Exploding pixel particles | Gaming, Tech, Energetic |
| 9 | `Color Bends` | Morphing gradient orbs | Creative, Art, Modern |
| 10 | `Aurora` | Northern lights simulation | Nature, Wellness, Ethereal |
| 11 | `Plasma` | Psychedelic color plasma | Art, Music, Bold |
| 12 | `Particles` | Floating glowing dots | Tech, Space, Science |
| 13 | `Gradient Blinds` | Vertical color block strips | Fashion, Modern, Bold |
| 14 | `Grainient` | Grain-textured gradient | Photography, Film, Luxury |
| 15 | `Grid Scan` | Green scan line on grid | Terminal, Cyber, DevOps |
| 16 | `Beams` | Vertical light column beams | Tech, Spiritual, Drama |
| 17 | `Pixel Snow` | Falling pixel particles | Winter, Calm, Minimal |
| 18 | `Lightning` | Electric bolt flashes | Fitness, Energy, Impact |
| 19 | `Prismatic Burst` | Rainbow rays from center | Events, Celebration, Creative |
| 20 | `Galaxy` | Orbiting star particles | Space, Vision, Aspirational |
| 21 | `Dither` | Film grain texture overlay | Photography, Film, Retro |
| 22 | `Faulty Terminal` | CRT glitch + scan lines | Cyber, Hacker, Dev |
| 23 | `Ripple Grid` | Wave distortion on dot grid | Science, Data, Research |
| 24 | `Dot Grid` | Pulsing dot matrix grid | Minimal, Corporate, Tech |
| 25 | `Threads` | Flowing SVG curve paths | Fashion, Art, Creative |
| 26 | `Hyperspeed` | Star-lines warp effect | Speed, Ambition, Future |
| 27 | `Iridescence` | Rotating rainbow gradient | Fashion, Luxury, Beauty |
| 28 | `Waves` | Animated wave layers | Wellness, Music, Flow |
| 29 | `Grid Distortion` | Warping grid mesh | Science, Math, Research |
| 30 | `Ballpit` | Bouncing colored balls | Fun, Kids, Events |
| 31 | `Orb` | Floating glowing orb | Spiritual, Minimal, Luxury |
| 32 | `Letter Glitch` | Random character rain | Terminal, Hacker, Dev |
| 33 | `Grid Motion` | Scrolling grid perspective | Architecture, Corporate |
| 34 | `Squares` | Rotating outlined squares | Minimal, Geometric, Design |
| 35 | `Liquid Chrome` | Metallic liquid sheen | Luxury, Auto, Premium |
| 36 | `Balatro` | Playing card suit symbols | Gaming, Cards, Entertainment |

---

---

# 💻 TECH — MALE BANNERS (8)

---

## TM-01 · Full-Stack Developer

### 🎬 Animated Version

```
React Bits Background: Dark Veil
Component Props:
  - background: radial-gradient(ellipse at 30% 50%, #1a0a2e 0%, #0a0a0a 60%, #000 100%)
  - scanline overlay: repeating-linear-gradient horizontal lines at 2px/4px spacing, 1.5% opacity

SVG Graphic Overlay:
  - Circuit board trace lines: 5 horizontal + 4 vertical paths in #00D4FF, strokeWidth 1.5
  - Solder pads: 6 filled circles (r=6–10) at trace intersections, fill #001122, stroke #00D4FF
  - IC chip rectangle: 80×40px centered, rounded corners, fill #001a33
  - Chip pins: 8 short lines protruding from chip sides
  - Floating </> bracket: 28px, font-family monospace, fill #00D4FF
  - Rotating dashed orbit ring: r=30, strokeDasharray="4 4", animateTransform rotate 8s infinite

Animation Sequence:
  0.0s — Dark veil fades in from black
  0.5s — Circuit traces draw themselves left→right (strokeDashoffset 0→length)
  1.2s — Solder pads appear with scale bounce (0→1.1→1.0)
  1.8s — IC chip fades in with soft glow pulse
  2.5s — </> icon orbits continuously at 8s/revolution
  Loop — Trace glow pulses every 3s (opacity 0.4→1.0→0.4)

Color Palette: #000000 · #001122 · #00D4FF · #FFFFFF
Accent: Electric blue neon
```

### 🖼️ Premium Static Version

```
Background: Radial gradient — deep navy #0A0E1A center → pure black edges
Texture: Subtle hexagonal grid pattern, 4% opacity, #00D4FF

Graphic Elements (no text):
  - Large circuit board SVG: full-bleed, 15% opacity as background watermark
  - Centered IC chip graphic: premium 3D-style with golden pin details
  - Corner: small PCB corner-mount bracket shapes
  - Bottom-right: abstract binary spiral (0s and 1s arranged in Fibonacci spiral)
  - Accent line: 2px horizontal gradient line #00D4FF → transparent at very bottom
  - Top-left: Small antenna/WiFi signal SVG icon (3 arcs)

Finish: Glass morphism card effect in center (rgba white 3%, blur 20px, border 1px solid #00D4FF22)
```

---

## TM-02 · AI / Machine Learning Engineer

### 🎬 Animated Version

```
React Bits Background: Aurora
Component Props:
  - colors: ["#00ff88", "#0088ff", "#8800ff", "#ff0088"]
  - each orb: 80% width ellipse, scaleX(2) scaleY(0.5), blur 30px
  - animation: aurora 4–7s ease-in-out alternate per layer

SVG Graphic Overlay:
  - Neural network: 3 input nodes (cy=40,90,140) → 3 hidden (cy=40,90,140) → 1 output
  - Node style: r=8, fill gradient #7c3aed→#a855f7, glow filter feGaussianBlur stdDev=3
  - Connections: all-to-all lines, stroke #a855f7, strokeWidth 0.8, opacity 0.4
  - Output node: r=15, pulsing animate r 8→12→8, dur 2s infinite
  - Floating formula: "∇L" and "σ(x)" as SVG text, fill #e9d5ff, fontSize 14, monospace
  - Particle stream: 12 small circles travelling along synaptic paths

Animation Sequence:
  0.0s — Aurora colors begin slow drift
  0.8s — Nodes appear one-by-one (left column first, 0.15s stagger)
  1.5s — Connection lines draw simultaneously (strokeDashoffset)
  2.2s — Output node starts pulsing
  2.8s — Formula symbols float upward slowly (translateY 0→-20px, 4s loop)
  Loop — Aurora continuously morphs; nodes pulse rhythmically

Color Palette: #000810 · #7c3aed · #a855f7 · #00ff88 · #e9d5ff
```

### 🖼️ Premium Static Version

```
Background: Deep indigo #060020 → purple #1a0050 radial gradient
Texture: Particle network static render, 200 dots connected by 300 thin lines

Graphic Elements:
  - Large brain wireframe: centered, low-poly style, stroke #a855f7, fill transparent
  - DNA double helix: right side, vertical, purple-to-cyan gradient
  - Equation fragments: ∇, Σ, ∫, σ scattered as SVG symbols, 20–30% opacity
  - Top-center: circular mandala made from neural connection arcs
  - Holographic badge shape: hexagon outline with inner glow

Finish: Crystalline refraction effect using layered semi-transparent polygons
```

---

## TM-03 · Cybersecurity Expert

### 🎬 Animated Version

```
React Bits Background: Faulty Terminal
Component Props:
  - base: #000d00 background
  - scanlines: repeating-linear-gradient green 1px / transparent 4px
  - glitch interval: random 2000–5000ms trigger
  - glitch effect: horizontal translate ±2px for 150ms

SVG Graphic Overlay:
  - Shield: path M200,20 L240,35 L240,85 Q240,120 200,135 Q160,120 160,85 L160,35 Z
  - Shield fill: #1a0000, stroke #ff3b30, strokeWidth 2
  - Checkmark inside shield: M185,75 L195,85 L220,60, stroke #ff3b30, strokeWidth 3
  - Threat ping circles: 5 circles at random positions, animate r 5→12→5 with opacity fade
  - Orbit ring: dashed circle r=65 around shield, rotating 10s infinite
  - Binary rain columns: 4 vertical streams of "01" characters, scrolling downward

Animation Sequence:
  0.0s — Binary rain begins falling at varying speeds
  0.5s — Shield materializes via glitch-descan (scanline wipe top→bottom)
  1.2s — Threat pings appear one-by-one across the globe
  2.0s — Orbit ring spins continuously
  Random — Glitch frames trigger (full-banner horizontal shift)
  Loop — Binary continues; pings pulse every 1.5s each

Color Palette: #000d00 · #1a0000 · #ff3b30 · #00ff00 · #ffffff
```

### 🖼️ Premium Static Version

```
Background: #000000 with subtle green hex grid watermark
Center: Shield silhouette constructed entirely from circuit traces
Left panel: Firewall rule table (icon-only rows with lock/unlock icons)
Right: World map with connection arc lines radiating from central point
Accent lines: Red horizontal rules at top and bottom, 1px

Finish: Red to black vignette at all four corners
```

---

## TM-04 · Data Scientist

### 🎬 Animated Version

```
React Bits Background: Grid Scan
Component Props:
  - grid: rgba(0,255,100,0.05) 1px lines, 40px × 40px
  - scan line: linear-gradient 90deg transparent→#00ff64→transparent, height 2px
  - scanAnimation: top -2px → 100%, 3s linear infinite

SVG Graphic Overlay:
  - Bar chart: 6 bars growing from baseline, heights [40,60,55,80,70,95]px
  - Bar colors: hsl(210→270 range), opacity 0.7
  - Scatter plot: 20 dots, r=4, positioned by gaussian distribution
  - Regression line: diagonal polyline across scatter, stroke #ff6b35, strokeWidth 2
  - Axes: 2 lines forming L-shape, stroke #4a90d9
  - Pi (π) symbol: large watermark, fill #4a90d9, opacity 0.08, fontSize 200

Animation Sequence:
  0.0s — Grid appears, scan line begins
  0.6s — Bar chart bars grow from 0 height (staggered 0.1s each)
  1.2s — Scatter dots appear with scale pop
  1.8s — Regression line draws itself
  Loop — Scan continues; bars pulse gently; scatter dots drift slightly

Color Palette: #000000 · #001a00 · #00ff64 · #4a90d9 · #ff6b35
```

### 🖼️ Premium Static Version

```
Background: Dark navy #03061a with faint dot matrix
Full composition: Three overlapping data viz panels arranged at slight angles (glass cards)
  Panel 1: Bar chart graphic
  Panel 2: Network graph
  Panel 3: Heatmap color blocks
Center accent: Compass rose / crosshair targeting symbol

Finish: Each panel has frosted glass treatment (backdrop-blur 20px, white 3% bg)
```

---

## TM-05 · Mobile App Developer

### 🎬 Animated Version

```
React Bits Background: Silk
Component Props:
  - base: #050510
  - waves: 3 ribbons using colors ["#e879f9", "#818cf8", "#38bdf8"]
  - wave formula: sin(x*0.006 + t + ci*2) * h*0.2 + sin(x*0.015 + t*1.5 + ci) * h*0.08

SVG Graphic Overlay:
  - Phone frame: 80×140px rectangle, rx=10, stroke #e879f9, strokeWidth 2
  - Screen area: inner rect 70×110px with mock UI layout
  - App icon grid: 3×3 grid of rounded squares inside phone, colored
  - Notification badge: small red circle with pulse animation
  - Floating app icons: 4 icons orbiting phone frame on elliptical path
  - Stars: ★★★★★ arranged in arc, fill #FFD700

Animation Sequence:
  0.0s — Silk ribbons flow continuously
  0.8s — Phone slides up from bottom (translateY 50px → 0)
  1.3s — App icon grid populates (icons appear with stagger)
  1.8s — Star rating sweeps in left→right
  2.5s — Floating icons begin orbital loop
  Loop — Ribbon flow; badge bounces every 3s

Color Palette: #050510 · #e879f9 · #818cf8 · #38bdf8 · #FFD700
```

### 🖼️ Premium Static Version

```
Background: Purple #1a0033 → magenta #3d0066 diagonal gradient
Three overlapping phone mockup outlines at different scales and angles
App UI screenshot (geometric abstract) inside largest phone
Small feature badges (icon shapes): gear, bell, heart, star — scattered
Abstract curved brush stroke in pink/magenta as hero element

Finish: Bokeh circles in purple/pink, blur 40px, scattered background
```

---

## TM-06 · Blockchain Developer

### 🎬 Animated Version

```
React Bits Background: Balatro
Component Props:
  - suits: ♠ ♥ ♦ ♣ rendered as large canvas text
  - animation: floating motion sin/cos per suit, varying hue
  - overlay: radial vignette #000000 at edges

SVG Graphic Overlay:
  - Blockchain: 4 hexagons in a row connected by lines
  - Hex style: r=35, fill #1a1000, stroke #FFD700, strokeWidth 1.5
  - Connection lines between hexes with directional arrow heads
  - Hash text watermark: "0x7f3a..." style, fill #FFD700, opacity 0.12
  - ETH diamond: ◆ shape, fill gradient gold→transparent, large centered
  - Block counter: abstract tick marks / tally symbols

Animation Sequence:
  0.0s — Balatro card suits drift slowly
  0.7s — Hexagons appear left-to-right with snap-in (scale 0 → 1.05 → 1.0)
  1.4s — Chain links draw between hexes
  2.0s — ETH symbol rotates 360° then settles
  Loop — Suits drift; hex glow pulses alternately

Color Palette: #0a0008 · #1a1000 · #FFD700 · #FFF5CC · #8B6914
```

### 🖼️ Premium Static Version

```
Background: Black with ultra-subtle gold hex tessellation
Large Ethereum diamond icon as hero graphic (gold gradient fill)
Blockchain chain graphic: 5 blocks with connecting links across horizontal
Binary hash watermark behind everything: "0xFF..." strings
Corner decorations: small gold circuit-trace corner brackets

Finish: Polished gold metallic sheen using linear-gradient highlights
```

---

## TM-07 · DevOps Engineer

### 🎬 Animated Version

```
React Bits Background: Grid Motion
Component Props:
  - fine grid: rgba(255,255,255,0.05) 1px, 50px×50px, animates +50px in X&Y over 10s
  - coarse grid: rgba(100,200,255,0.08) 2px, 150px×150px, animates reverse 25s

SVG Graphic Overlay:
  - CI/CD pipeline: 4 stage boxes (BUILD→TEST→DEPLOY→LIVE)
  - Stage boxes: 75×50px, rounded, fill #0a0a0a, stroke per stage color
  - Connecting arrows between stages with animated chevron motion
  - Stage colors: #22c55e · #3b82f6 · #f59e0b · #00ff88
  - Center circles inside each box: pulse animation
  - Docker whale icon: simplified path, top-right area
  - Kubernetes wheel: 8-spoke icon, bottom area

Animation Sequence:
  0.0s — Grid scroll begins in background
  0.6s — Stage boxes appear left to right (0.15s stagger)
  1.2s — Arrows draw between stages
  1.8s — Status indicator LEDs blink green in sequence
  2.5s — Deployment success checkmark appears top-right
  Loop — Grid scrolls; LEDs blink rhythmically

Color Palette: #000000 · #0a0a1a · #22c55e · #3b82f6 · #f59e0b · #00ff88
```

### 🖼️ Premium Static Version

```
Background: #0d0d12 with very faint perspective grid (vanishing point center)
Pipeline diagram: Full horizontal CI/CD flow with labeled stage icons
Monitoring chart: Line graph in top panel showing deployment frequency
Container stack: Abstract Docker container block towers
Server rack: simplified isometric server stack icons

Finish: Cool blue-green tint overall; thin border glows on stage boxes
```

---

## TM-08 · Cloud Architect

### 🎬 Animated Version

```
React Bits Background: Beams
Component Props:
  - count: 6 beams
  - hue range: 180–360 (blue to violet)
  - beam animation: scaleY 0.8→1, opacity 0.1→0.8, alternate, staggered 0.4s

SVG Graphic Overlay:
  - Cloud shape: ellipse + two sub-ellipses composited
  - Cloud fill: #0a1828, stroke #3b82f6, strokeWidth 1.5
  - Architecture nodes: 3 child nodes below cloud (circle+icon)
  - Connection lines: dashed, strokeDasharray "4 3", animated offset
  - AWS/Azure/GCP logos: abstract simplified icon shapes (no wordmarks)
  - Data packets: small glowing dots travelling along connection paths

Animation Sequence:
  0.0s — Beams activate, staggered
  0.8s — Cloud drifts in from top (translateY -30 → 0)
  1.4s — Architecture nodes appear below with line connections
  2.0s — Data packet dots begin travelling paths (loop 2s)
  Loop — Beams pulse; packet dots travel continuously

Color Palette: #000000 · #0a1828 · #3b82f6 · #38bdf8 · #10b981
```

### 🖼️ Premium Static Version

```
Background: Sky gradient — midnight blue bottom → cloud-diffused blue-white at horizon
Cloud isometric 3D shape: main hero element, white/silver with depth shadow
Connected infrastructure: 6 service blocks arranged in hexagonal pattern below cloud
Upward arrow graph: subtle growth indicator on right side
Soft bokeh circles: light blue, background depth effect

Finish: Clean enterprise aesthetic; thin white border on cloud element
```

---
---

# 💻 TECH — FEMALE BANNERS (8)

---

## TF-01 · UX / UI Designer

### 🎬 Animated Version

```
React Bits Background: Gradient Blinds
Component Props:
  - colors: ["#1a1a2e", "#16213e", "#0f3460", "#e94560"]
  - strips: 4 vertical panels, scaleY 1→1.05 alternate, staggered

SVG Graphic Overlay:
  - Phone wireframe: outlined iOS-style phone, 80×140px
  - Screen: wireframe layout lines (header bar, body blocks, nav bar)
  - Cursor arrow: SVG pointer icon at wireframe element, with click ripple
  - Component grid: 3×3 grid of small rounded squares, different fills
  - Figma-style frame: 4-directional resize handles at corners
  - Color swatch strip: 5 color circles, bottom horizontal row

Animation Sequence:
  0.0s — Color blinds transition in
  0.6s — Phone wireframe draws itself (path stroke animation)
  1.2s — UI elements populate inside phone (stagger 0.1s)
  1.8s — Cursor moves to button element and "clicks" (ripple effect)
  2.5s — Color swatch row sweeps in from left
  Loop — Cursor repeats click animation every 4s

Color Palette: #1a1a2e · #0f3460 · #e94560 · #f472b6 · #ffffff
```

### 🖼️ Premium Static Version

```
Background: Warm cream-to-blush gradient #FFF5F5 → #FFE4E4, very soft
Design composition: Overlapping UI component cards at slight angles
Card 1: Wireframe layout sketch (pencil-style stroke illustration)
Card 2: Color palette swatches
Card 3: Typography scale (shown as abstract weight bars)
Floating geometric: Figma-style vector handles and anchor points
Pen tool cursor: large, centered, gold color

Finish: Light, airy, design-studio aesthetic
```

---

## TF-02 · Backend Software Engineer

### 🎬 Animated Version

```
React Bits Background: Floating Lines
Component Props:
  - count: 20 lines
  - color: #00ff88
  - lines: horizontal gradient transparent→color→transparent, varying widths/opacities
  - animation: translateY ±10px + translateX ±5%, ease-in-out alternate

SVG Graphic Overlay:
  - Server rack: 3 stacked server units (180×35px each), fill #001a0d, stroke #00ff88
  - LED indicators: 4 per server, animated blink (opacity 0.3→1 loop)
  - Status port: small rectangle on right side of each server
  - Data stream: vertical JSON-like text column scrolling upward, opacity 0.25
  - Database cylinder: classic DB icon, bottom-left, stroke #00ff88
  - Network plug icon: top-right corner

Animation Sequence:
  0.0s — Lines begin floating movement
  0.7s — Servers stack in from top (stagger 0.2s each)
  1.4s — LEDs start blinking (each on different timing)
  2.0s — Data stream begins scrolling upward
  Loop — Lines float; LEDs blink; stream scrolls

Color Palette: #0a0a0a · #001a0d · #00ff88 · #7fffd4 · #ffffff
```

### 🖼️ Premium Static Version

```
Background: Deep teal #001a14 → black radial
Isometric server stack: 3D-style illustration (geometric, no realistic render)
API endpoint tree: branching diagram with GET/POST/PUT icon shapes
Left: vertical JSON bracket + key-value icon symbols
Bottom bar: bandwidth visualization (horizontal pulse waveform)

Finish: Teal-green glow on all server edges
```

---

## TF-03 · AI Researcher

### 🎬 Animated Version

```
React Bits Background: Galaxy
Component Props:
  - 200 stars orbiting center at varying radii and speeds
  - colors: hsl(200–360 range), 80% saturation, 80% lightness
  - background: #010110

SVG Graphic Overlay:
  - Brain outline: organic curved path, fill none, stroke #a855f7, strokeWidth 1.5
  - Neural nodes: 9 positioned inside brain, r=5, fill #a855f7
  - Synaptic connections: all-to-all lines within brain
  - Floating equations: ∇L, softmax, ∫, ∂ as SVG text, scattered
  - Research paper icon: folded corner rectangle, top-right
  - Electron orbital rings: 3 ellipses at different angles around brain center

Animation Sequence:
  0.0s — Galaxy stars begin orbital movement
  0.8s — Brain outline draws itself (long path animation, 2s)
  2.0s — Neural nodes appear with glow pop
  2.5s — Connection lines flash in
  3.0s — Equation symbols drift upward (infinite loop)
  Loop — Stars orbit; nodes pulse; equations float

Color Palette: #010110 · #1a0050 · #a855f7 · #f0abfc · #c4b5fd
```

### 🖼️ Premium Static Version

```
Background: Dark indigo with particle field render (static)
Hero: Brain cross-section silhouette with neural pathways visible
Equation watermarks: Large semi-transparent math symbols layered
Right side: Timeline of AI milestones (icon symbols only — no text)
Particle cloud: surrounding brain outline

Finish: Deep space aesthetic, purple glow on all brain elements
```

---

## TF-04 · Product Manager (Tech)

### 🎬 Animated Version

```
React Bits Background: Dot Grid
Component Props:
  - color: #334155
  - background: #0f172a
  - dot size: 1px, spacing 28px
  - animation: opacity 0.4→0.9 alternate, 4s ease-in-out

SVG Graphic Overlay:
  - Roadmap timeline: horizontal line with 4 milestone circles
  - Milestone colors: #22c55e · #3b82f6 · #f59e0b · #ef4444
  - Sticky note cards: 4 rounded rectangles above/below timeline
  - Card fills: pastel tones (yellow/green/blue/pink), semi-transparent
  - Kanban board: 3 column mini-layout (icons only — dots/boxes as cards)
  - Light bulb icon: centered top, line-art style

Animation Sequence:
  0.0s — Dot grid pulses in
  0.6s — Timeline line draws left→right
  1.0s — Milestone dots appear on timeline (stagger)
  1.6s — Sticky note cards pop in (scale bounce, stagger)
  2.4s — Kanban cards shuffle (slide between columns)
  Loop — Grid breathes; milestones glow alternately

Color Palette: #0f172a · #1e293b · #22c55e · #3b82f6 · #f59e0b · #ef4444
```

### 🖼️ Premium Static Version

```
Background: Clean white-to-pale-blue gradient, very professional
Product roadmap diagram: Large horizontal flow with milestone icons
User journey: Arc diagram showing touchpoints (icon nodes only)
OKR visual: 3 concentric circles with checkmark icons
Lightbulb: Premium line-art illustration, gold accent

Finish: Minimal corporate style; subtle drop shadows on all card elements
```

---

## TF-05 · Data Analyst

### 🎬 Animated Version

```
React Bits Background: Waves
Component Props:
  - colors: ["#00d4ff", "#7c3aed", "#f472b6"]
  - wave formula: sin(x*0.008 + t + ci) * 40 + sin(x*0.02 + t*2 + ci*2) * 15
  - base: #050510

SVG Graphic Overlay:
  - Dashboard frame: large rectangle, rounded, fill #0a0a1a, stroke #4a90d9
  - Pie chart: SVG circle with 3 stroke-dasharray segments, animated fill
  - Bar chart mini: 5 bars in top-left panel
  - Line sparkline: polyline in orange/gold, trending upward
  - Funnel icon: trapezoid stack, right panel
  - KPI circles: 3 circular progress indicators, bottom row

Animation Sequence:
  0.0s — Waves flow continuously
  0.7s — Dashboard frame fades in
  1.0s — Pie chart segments fill one by one (strokeDasharray animation)
  1.5s — Bar chart grows from base
  2.0s — Sparkline draws itself right
  2.5s — KPI circles count up (stroke animation)
  Loop — Waves flow; KPI circles pulse

Color Palette: #050510 · #0a0a1a · #4a90d9 · #ff6b35 · #00d4ff
```

### 🖼️ Premium Static Version

```
Background: Dark navy with micro grid texture
Full dashboard mockup: Multiple visualization panels in glass cards
Featured chart: Large scatter plot with clusters highlighted
Supporting: Heatmap and bar chart in secondary panels
Magnifying glass with crosshair: Hero icon, center-right

Finish: Frosted glass panels; orange+blue dual accent color system
```

---

## TF-06 · Cybersecurity Analyst

### 🎬 Animated Version

```
React Bits Background: Ripple Grid
Component Props:
  - canvas-based: dots on grid, wave formula: sin(distance*0.03 - t)*5 displacement
  - dot alpha: 0.05 + abs(sin(...))*0.2
  - background fill: #020210

SVG Graphic Overlay:
  - Globe: circle r=70, equatorial + meridian ellipses, stroke #ff3b30
  - Alert pings: 5 circles at lat/long positions, animate r 5→12 with fade
  - Shield badge: small shield icon overlay on globe center
  - Lock icon: padlock SVG, top center, close animation on load
  - Binary stream: horizontal rows of 0/1 flowing across bottom

Animation Sequence:
  0.0s — Ripple grid distortion begins
  0.7s — Globe draws itself (circle stroke-dashoffset)
  1.3s — Meridian/equatorial lines draw
  1.8s — Alert pings appear and pulse
  2.4s — Lock closes with rotation animation
  Loop — Pings continue pulsing; ripple continues; binary scrolls

Color Palette: #020210 · #000000 · #ff3b30 · #007aff · #ffffff
```

### 🖼️ Premium Static Version

```
Background: Black with subtle circuit texture, red-tinted edges
Globe: Filled dark with glowing connection arcs between cities
Shield: Foreground hero element, constructed from circuit board traces
Left panel: Abstract incident log (icon rows: warning/error/ok symbols)
Right panel: Radar circular sweep graphic

Finish: Red rim lighting effect on shield edges
```

---

## TF-07 · Frontend Developer

### 🎬 Animated Version

```
React Bits Background: Prism
Component Props:
  - quantity: 8 bands
  - hue: evenly spaced 0–360
  - animation: prismPulse, opacity 0.3→0.9, scaleY 0.95→1.05, alternate
  - skewX: -15deg per band

SVG Graphic Overlay:
  - Browser window: rounded rectangle with 3 traffic-light circles
  - URL bar: inner pill shape
  - Code panel: HTML-like indented block lines inside browser
  - <div> tag shapes: floating left and right of browser
  - CSS color swatches: cycling rainbow circle row at bottom
  - Cursor: blinking | caret at code line

Animation Sequence:
  0.0s — Prism bands shimmer in
  0.8s — Browser window slides down from top
  1.3s — Code lines type in (one line every 0.15s)
  2.0s — Color swatch row cycles colors (hue-rotate animation)
  Loop — Prism shifts; cursor blinks; swatch cycles

Color Palette: Multi-hue prism · #0d0020 · #7c3aed · #a855f7 · #ffffff
```

### 🖼️ Premium Static Version

```
Background: Deep navy to violet gradient
Browser mockup: 3/4 perspective angled, showing colorful UI inside
Code syntax: Abstract colored line blocks representing code structure
Tag soup: <div> </> HTML bracket shapes floating around browser
Bottom: Abstract CSS box-model diagram (margin/padding/border squares)

Finish: Vibrant, developer-culture aesthetic; colorful accent everywhere
```

---

## TF-08 · Cloud Engineer

### 🎬 Animated Version

```
React Bits Background: Light Pillar
Component Props:
  - count: 5 pillars
  - colors: hsl(200–260 range), 80% sat
  - animation: pillar, height 40%→80%, opacity 0.2→1, alternate, staggered 0.5s

SVG Graphic Overlay:
  - Cloud: composite ellipses (main + 2 sub-clouds), fill #0a1828, stroke #3b82f6
  - Service icons below cloud: circle nodes with inner symbols (▲ ■ ● ★)
  - Tree connection lines: dashed, animated strokeDashoffset
  - Auto-scaling arrows: up/down arrows at sides
  - CDN globe: small globe icon, left side
  - Status LED row: 5 green circles at bottom

Animation Sequence:
  0.0s — Pillars rise from bottom (height animation)
  0.8s — Cloud drifts in (scale 0.8→1.0 + slight Y translation)
  1.4s — Service nodes appear below (stagger 0.15s)
  2.0s — Connection lines draw
  2.5s — Auto-scaling arrows animate (bounce up/down)
  Loop — Pillars pulse; nodes glow alternately

Color Palette: #000000 · #0a1828 · #3b82f6 · #38bdf8 · #e0f7ff
```

### 🖼️ Premium Static Version

```
Background: Azure sky gradient (very pale blue at top, deeper navy below)
Cloud hero: Large 3D-style cloud shape, white/silver with soft shadow
Below cloud: Infrastructure tree diagram with service icons
Uptime graph: Clean line chart in inset panel (bottom right)
Region map: Abstract globe with highlighted service zones

Finish: Clean, aspirational enterprise aesthetic; sky-blue glow
```

---
---

# 🎨 NON-TECH — MALE BANNERS (8)

---

## NTM-01 · Fitness Coach

### 🎬 Animated Version

```
React Bits Background: Lightning
Component Props:
  - canvas-based bolt generation: fractal branching algorithm
  - flash trigger: random, ~3% per frame
  - bolt color: rgba(180,220,255, flash*0.2)
  - glow: shadowBlur 20, shadowColor #88aaff
  - base: #000810

SVG Graphic Overlay:
  - Dumbbell: two weight discs + bar (horizontal center)
  - Weight discs: r=25, fill #1a0800, stroke #FF8C00, strokeWidth 2
  - Bar: rect 120×12px center
  - Flame particles: 4 upward-curving paths, animated vertical translate
  - Heart rate line: ECG-style polyline at bottom, stroke #ff3b30
  - Lightning bolt icon: large ⚡ shape, top-center

Animation Sequence:
  0.0s — Lightning flashes randomly in background
  0.7s — Dumbbell drops in from top (gravity + bounce)
  1.2s — Flame particles ignite from bottom of dumbbell
  1.8s — Heart rate line draws right→left (ECG animation)
  Loop — Lightning continues; flames flicker; ECG repeats

Color Palette: #000810 · #1a0800 · #FF8C00 · #ff3b30 · #ffffff
```

### 🖼️ Premium Static Version

```
Background: Pure black with dramatic orange spotlight from top-center
Dumbbell: Large centered 3D-style illustration with metallic sheen
Muscle/power graphic: Abstract anatomical muscle silhouette behind dumbbell
Bottom: Motivational spark/energy burst shape (radial from center)
Corner elements: Small PRing/target icons

Finish: Dark gym aesthetic; orange-to-red fire gradient accents
```

---

## NTM-02 · Executive Chef

### 🎬 Animated Version

```
React Bits Background: Liquid Chrome
Component Props:
  - canvas: horizontal brightness bands, sin-wave per row
  - hue: 200° + sin variation, brightness 0.3→0.8×80%
  - scroll: t += 0.02 per frame

SVG Graphic Overlay:
  - Chef's toque hat: tall cylinder + brim arc, stroke #FFA500
  - Crossed utensils: fork + knife X pattern, centered below hat
  - Steam wisps: 3 curved upward paths, animated translate + fade
  - Garnish circle: decorative ring of herb-dot clusters
  - Star ratings: ★★★★★ arc arrangement, fill #FFD700
  - Flame low: small fire shape at bottom

Animation Sequence:
  0.0s — Chrome liquid sheen scrolls continuously
  0.6s — Toque hat descends from top
  1.0s — Utensils cross with rotation animation
  1.5s — Steam wisps rise (translateY loop)
  2.0s — Stars arc in left to right
  Loop — Steam continues; chrome scrolls

Color Palette: #000000 · #1a0800 · #FFA500 · #FFD700 · #ffffff
```

### 🖼️ Premium Static Version

```
Background: Dark rustic stone texture (CSS noise filter + warm gradient)
Hero: Chef's hat above crossed fork & knife, premium illustration style
Plate: Circular plating diagram with abstract food arrangement
Herbs: Scattered botanical leaf/sprig silhouettes
Michelin star: Centered star badge shape (no text inside)

Finish: Warm amber light from below; dark vignette edges
```

---

## NTM-03 · Real Estate Agent

### 🎬 Animated Version

```
React Bits Background: Grainient
Component Props:
  - from: #1a1200
  - to: #0d0900
  - grain: SVG feTurbulence, baseFrequency 0.65, numOctaves 3
  - grain opacity: 0.4

SVG Graphic Overlay:
  - House silhouette: path (roof triangle + walls + door), stroke #B8860B
  - Key icon: circle + shaft + teeth, right side
  - Location pin: ◎ drop-pin shape, top of house
  - Floor plan lines: thin interior division lines inside house
  - Five-star badge: circular badge with 5 star shapes
  - Property outline grid: faint property lot lines in background

Animation Sequence:
  0.0s — Grain texture is static (feels premium/tactile)
  0.6s — House outline draws itself (strokeDashoffset)
  1.2s — Key flies in from right and "inserts" into door
  1.8s — Stars appear one-by-one with sparkle burst each
  Loop — Gold glow on house pulses softly every 4s

Color Palette: #1a1200 · #0d0900 · #B8860B · #FFD700 · #ffffff
```

### 🖼️ Premium Static Version

```
Background: Dark charcoal with warm gold bokeh circles (blur 60px)
Luxury home silhouette: Premium architectural line drawing
City skyline: Abstract geometric skyline at bottom
Golden key: Foreground element, ornate style
Compass rose: navigational icon, bottom-right

Finish: Gold-on-dark luxury aesthetic; thin gold border frame
```

---

## NTM-04 · Motivational Speaker

### 🎬 Animated Version

```
React Bits Background: Light Rays
Component Props:
  - count: 8 rays
  - origin: top center (left 50%, top 10%)
  - color: #ffffff
  - opacity: 0.03–0.12
  - animation: rayPulse, opacity in/out, alternate

SVG Graphic Overlay:
  - Microphone: rect handle + oval head, stroke #FFD700
  - Sound waves: 3 concentric arcs around mic head
  - Audience silhouette: row of 8 head+shoulder shapes at bottom
  - Stage platform: horizontal rectangle at very bottom
  - Spotlight cone: triangle from top→stage area, fill gradient
  - Star burst: 8-point star, glowing, behind mic

Animation Sequence:
  0.0s — Light rays sweep and settle
  0.7s — Stage and audience appear (fade up from bottom)
  1.2s — Microphone drops with slight bounce
  1.8s — Sound waves expand outward (scale + fade, loop 2.5s)
  2.5s — Star burst pulses (scale 1.0→1.05→1.0)
  Loop — Rays pulse; waves expand; burst glows

Color Palette: #0d0d0d · #1a1000 · #FFD700 · #fff5cc · #ffffff
```

### 🖼️ Premium Static Version

```
Background: Black with warm amber spotlight gradient from top
Silhouette: Speaker at podium or on stage, full-body geometric silhouette
Radial burst lines: from speaker outward — 24 thin lines
Crowd: Row of raised hand silhouettes at bottom
Crown/star above speaker: achievement symbol

Finish: Warm spotlight effect; dramatic stage lighting aesthetic
```

---

## NTM-05 · Financial Advisor

### 🎬 Animated Version

```
React Bits Background: Iridescence
Component Props:
  - canvas: createLinearGradient rotating over time
  - stops: hsl(t*30 % 360) cycling through spectrum
  - overlay: radial vignette rgba(0,0,0) center-to-edge
  - overall impression: shifting metallic rainbow

SVG Graphic Overlay:
  - Rising line chart: polyline trending upward left→right, stroke #FFD700
  - Chart area fill: #FFD700 10% opacity below line
  - Data points: circles at 4 peaks, pulsing animation
  - Coin stack: 5 circles stacked (perspective), stroke #FFD700
  - Up arrow: bold arrow shape above chart
  - Shield + checkmark: trust badge, bottom-right

Animation Sequence:
  0.0s — Iridescence begins rotating
  0.8s — Chart line draws left→right (2s total)
  1.5s — Data points appear on line (stagger 0.2s)
  2.0s — Coin stack builds up coin by coin
  2.8s — Arrow rises with momentum bounce
  Loop — Iridescence cycles; data points pulse

Color Palette: Iridescent rainbow · #FFD700 · #ffffff · #1a1200
```

### 🖼️ Premium Static Version

```
Background: Deep navy #001030 with gold particle field
Bull/upward arrow: Premium icon (financial bull symbol or simple arrow)
Chart: Clean line graph with area fill, full composition right side
Balance scale: Classic justice scale icon, suggesting balance/trust
Coin stack: Isometric gold coins, left side

Finish: Navy + gold premium financial aesthetic
```

---

## NTM-06 · Photographer

### 🎬 Animated Version

```
React Bits Background: Dither
Component Props:
  - from: #1a0533
  - to: #0d3b4b
  - grain: SVG feTurbulence fractalNoise, high freq 0.9
  - color matrix: high threshold for dither pattern

SVG Graphic Overlay:
  - Camera body: rounded rectangle, stroke #aaaaaa
  - Lens: circle in center of camera body, concentric circles
  - Aperture: 6-blade SVG iris (hexagonal gap pattern)
  - Shutter click: flash white overlay on trigger animation
  - Film strip: horizontal strip at bottom with frame rectangles
  - Bokeh circles: 8 transparent circles, varying r, scattered

Animation Sequence:
  0.0s — Dither grain texture present throughout
  0.5s — Camera appears (shutter iris opens from center)
  1.2s — Aperture blades animate to chosen f-stop
  1.8s — Bokeh circles float in and drift slowly
  3.0s — Shutter fires: white flash → photo develops in film strip
  Loop — Bokeh drifts; aperture pulses gently

Color Palette: #1a0533 · #0d3b4b · #aaaaaa · #ffffff · #d4d4d4
```

### 🖼️ Premium Static Version

```
Background: Split composition — left cream/white, right deep charcoal
Camera lens aperture: Large iris graphic as hero element (centered on split line)
Film negative: Strip with abstract frames along bottom
Bokeh circles: Depth-of-field effect scattered across right (dark) side
Light leak: Orange/red film light leak bleeding from left edge

Finish: Analog film photography aesthetic; tactile grain everywhere
```

---

## NTM-07 · Teacher / Educator

### 🎬 Animated Version

```
React Bits Background: Color Bends
Component Props:
  - orbs: ["#ff006e at 20%,30%", "#8338ec at 70%,20%", "#3a86ff at 40%,70%", "#06d6a0 at 80%,65%"]
  - each orb: 60% width radial-gradient circle, blur 40px
  - animation: colorBend, scale+rotate alternate, 4–7s per orb

SVG Graphic Overlay:
  - Graduation cap: diamond shape + tassle line, stroke #2d5a27
  - Open book: two page rectangles with center binding, stroke #ffffff
  - Math symbols: ∑ π √ ∫ scattered as SVG symbols
  - Light bulb: classic bulb outline with inner filament
  - Star/achievement badge: 6-point star, bottom-right
  - Atom: 3 orbital ellipses + nucleus at center

Animation Sequence:
  0.0s — Color blobs drift and morph
  0.7s — Book opens (two pages swing outward, hinge animation)
  1.3s — Graduation cap drops with slight bounce
  1.8s — Math symbols float in from edges
  2.5s — Light bulb switches on (glow bloom effect)
  Loop — Color bends shift; symbols drift; bulb pulses

Color Palette: #060612 · #2d5a27 · #3a86ff · #ffffff · #ffd700
```

### 🖼️ Premium Static Version

```
Background: Warm amber classroom atmosphere (#3d2000 → #1a0d00)
Chalkboard frame: Vintage slate frame as central composition element
Books stacked: Isometric book stack, colorful spines
Graduation mortarboard: Above books, tilted at angle
Apple: Classic teacher's apple, red, stylized

Finish: Warm, trustworthy, academic — like aged wood and chalk
```

---

## NTM-08 · Fashion Designer

### 🎬 Animated Version

```
React Bits Background: Threads
Component Props:
  - count: 15 thread paths
  - colors: hsl(180–300 range), 80% saturation
  - paths: 6-point bezier curves spanning canvas
  - animation: strokeDashoffset + opacity, alternate

SVG Graphic Overlay:
  - Fashion silhouette: simple torso outline with garment
  - Needle: long thin rectangle with eye hole
  - Thread line: SVG path from needle trailing off
  - Scissors: two crossing blade shapes
  - Measuring tape: curved ribbon with tick marks
  - Fabric swatch: abstract textured square, corner-folded

Animation Sequence:
  0.0s — Thread paths draw themselves in background
  0.7s — Fashion silhouette sketches in (drawing animation)
  1.3s — Needle threads path across silhouette
  2.0s — Scissors cut-motion (rotation animation)
  Loop — Threads continue drawing; needle moves

Color Palette: #000000 · #111111 · cool grays · #888888 · #ffffff
```

### 🖼️ Premium Static Version

```
Background: High contrast white + bold black diagonal brushstroke
Mannequin: Abstract geometric torso silhouette
Sketch lines: Fashion illustration gesture lines around silhouette
Fabric swatches: Grid of texture squares, corner curls
Hanger: Wire clothes hanger shape, centered top

Finish: Haute couture editorial aesthetic; black/white/gold only
```

---
---

# 🌸 NON-TECH — FEMALE BANNERS (8)

---

## NTF-01 · Life Coach / Wellness

### 🎬 Animated Version

```
React Bits Background: Orb
Component Props:
  - primary orb: color #f472b6, 60% width, radial-gradient, blur 30px
  - secondary orb: color #ff006e, 40% width, counter-movement
  - movement: sin/cos path, 0.02 rad/frame

SVG Graphic Overlay:
  - Lotus flower: 6 petals as ellipses, radially arranged, stroke #f9a8d4
  - Om symbol: ॐ as SVG text, centered, fill #ffffff, large
  - Sunburst: 16 lines radiating from center, stroke #FFD700, opacity 0.4
  - Heartbeat line: ECG-style arc, smooth, rose-gold color
  - Infinity symbol: ∞ path, bottom center

Animation Sequence:
  0.0s — Orbs begin floating movement
  0.6s — Lotus petals bloom one-by-one (scale from center)
  1.3s — Om symbol fades in with soft glow
  2.0s — Sunburst rotates slowly (0.3°/frame, infinite)
  2.5s — Heartbeat line draws right→left (loop 3s)
  Loop — Orbs float; sunburst rotates; lotus glows

Color Palette: #050510 · #f472b6 · #ff006e · #f9a8d4 · #FFD700
```

### 🖼️ Premium Static Version

```
Background: Blush pink #FFD6E0 → warm gold #FFF3CD soft gradient
Lotus: Full-bloom illustration, centered, petal-by-petal detail
Botanical borders: Leaf and vine silhouettes in all four corners
Heart: Outlined heart with inner pulse wave
Moon phases: Small row of moon crescents, bottom

Finish: Soft, feminine, spa-like aesthetic
```

---

## NTF-02 · Marketing Manager

### 🎬 Animated Version

```
React Bits Background: Hyperspeed
Component Props:
  - 80 star-lines from center, random angles
  - color: #ffffff
  - animation: hyper, scale 0.1→3 with opacity fade
  - duration: 0.3–0.5s each, offset 0–0.5s

SVG Graphic Overlay:
  - Megaphone: path (trapezoid body + cone bell), stroke #ec4899
  - Signal waves: 3 arcs emanating from megaphone bell
  - Growth arrow: bold upward diagonal arrow, stroke #22c55e
  - Engagement icons: ♡ ↑ ★ floating above megaphone
  - Funnel: trapezoid stack, right side
  - Target/bullseye: concentric circles with arrow center-hit

Animation Sequence:
  0.0s — Hyperspeed star lines burst from center
  0.8s — Megaphone slides in from left
  1.3s — Signal waves pulse outward (scale + fade, 2s loop)
  2.0s — Growth arrow draws upward
  2.5s — Engagement icons float upward and fade (loop)
  Loop — Hyperspeed continues; waves pulse; icons float

Color Palette: #000000 · #ec4899 · #ff006e · #22c55e · #ffffff
```

### 🖼️ Premium Static Version

```
Background: Dark magenta #8B0057 → coral #FF6B6B bold gradient
Megaphone: Large centered illustration, geometric style
Social proof icons: Arranged in floating grid (like/share/comment symbols)
Graph: Upward trend arrow crossing from bottom-left to top-right
Confetti: Scattered small shapes (circles, triangles, stars)

Finish: Bold, energetic, modern marketing aesthetic
```

---

## NTF-03 · Interior Designer

### 🎬 Animated Version

```
React Bits Background: Squares
Component Props:
  - 20 squares scattered, sizes 20–80px
  - border: 1px solid #d4a574 tones
  - opacity: 0.05–0.2
  - animation: squareDrift, rotate 0→180°, scale 1→1.2, alternate

SVG Graphic Overlay:
  - Floor plan: room rectangles with interior division walls
  - Furniture icons: sofa, chair, table shapes (overhead view)
  - Color palette bar: 5 swatches in earthy tones at bottom
  - Measurement lines: dashed with arrow endpoints
  - Grid/ruler: right-angle ruler shape, corner
  - Plant: simple leaf cluster icon, bottom-left

Animation Sequence:
  0.0s — Squares drift in background
  0.7s — Floor plan draws itself (wall by wall)
  1.3s — Furniture icons drop into rooms
  2.0s — Color swatch bar slides in from bottom
  Loop — Squares rotate; furniture settles

Color Palette: #020210 · #1a1000 · #d4a574 · #8b6914 · #f5f0e8
```

### 🖼️ Premium Static Version

```
Background: Warm neutral cream #F5ECD7 → taupe #C4A882 gradient
Room perspective: One-point perspective room outline (walls/floor)
Furniture silhouettes: Elegant mid-century modern shapes
Material swatches: Bottom strip with fabric/wood textures (CSS patterns)
Mood board: Overlapping card shapes with pattern fills

Finish: Luxury interior magazine aesthetic; warm, sophisticated
```

---

## NTF-04 · Author / Writer

### 🎬 Animated Version

```
React Bits Background: Pixel Blast
Component Props:
  - 60 pixel particles, 2–8px size
  - colors: ["#ff0080", "#00ffcc", "#ffe100"]
  - animation: scale 0→1→0, translate outward, 1–3s, loop

SVG Graphic Overlay:
  - Open book: two page rectangles, binding curve
  - Quill pen: feather path + ink line trailing
  - Ink blot: organic blob shape, fill #8B0040
  - Writing lines: thin horizontal rules across book pages
  - Infinity/endless scroll: ∞ symbol, bottom
  - Candle: rectangle with teardrop flame (writer's ambiance)

Animation Sequence:
  0.0s — Pixel particles burst and fade in background
  0.6s — Book opens (pages unfold animation)
  1.2s — Quill pen draws ink line across pages
  1.8s — Candle flame flickers (scale + opacity micro-animation)
  Loop — Pixel blasts continue; quill redraws; flame flickers

Color Palette: #000000 · #1a0010 · #8B0040 · #ffe100 · #ffffff
```

### 🖼️ Premium Static Version

```
Background: Deep burgundy #4A0010 → dark brown #1a0805 radial
Stack of books: 5 books stacked at angle, visible spines with color fills
Quill: Large decorative feather, gold, crossing diagonally
Open book: Bottom-center, pages fanning open
Ink flourish: Calligraphy swirl as background decoration

Finish: Literary elegance; warm candlelit ambiance
```

---

## NTF-05 · Yoga Instructor

### 🎬 Animated Version

```
React Bits Background: Liquid Ether
Component Props:
  - colors: ["#FF8C42", "#FFB347", "#FFA500"]
  - 4 large radial gradient orbs drifting in slow sine paths
  - speed: 0.8 (slower than default for meditative feel)

SVG Graphic Overlay:
  - Yoga pose: stick figure in Warrior II or Tree pose, stroke #ffffff
  - Mandala: 12-fold geometric mandala, stroke #FF8C42, opacity 0.6
  - Lotus: 8-petal lotus below figure
  - Om symbol: ॐ background watermark, very large, 8% opacity
  - Sun: circle + 12 rays, top-center
  - Horizon line: thin dividing line at lower third

Animation Sequence:
  0.0s — Liquid ether color blobs drift (sunrise feel)
  0.7s — Horizon line draws left→right
  1.2s — Yoga figure materializes (opacity 0→1)
  1.8s — Mandala rotates in slowly (0→360° over 8s, continuous)
  2.5s — Lotus petals bloom
  Loop — Ether flows; mandala rotates; sun rays pulse

Color Palette: #050510 · #FF8C42 · #FFB347 · #ffffff · #fff5e0
```

### 🖼️ Premium Static Version

```
Background: Sunrise gradient — peach #FFCBA4 → amber #FF8C00 top half
Yoga silhouette: Warrior I or Lotus sitting pose, clean white silhouette
Mandala: Full circular mandala as backdrop behind figure
Nature elements: Mountain silhouette at bottom, minimal
Sun: Circular glow at horizon

Finish: Golden sunrise, peaceful, premium wellness brand aesthetic
```

---

## NTF-06 · Fashion Blogger / Stylist

### 🎬 Animated Version

```
React Bits Background: Prismatic Burst
Component Props:
  - 12 rainbow rays from center, rotate at 30° intervals
  - each ray: linear-gradient, hsl(i*30,100%,65%), 200% length
  - animation: opacity 0.1→0.6, alternate, staggered 0.2s

SVG Graphic Overlay:
  - Clothes hanger: arc + hook + bar, stroke #f4a261
  - Hanging garment: trapezoid dress/top shape from hanger
  - Mirror oval: ellipse outline, full-length mirror shape
  - Polaroid photos: 3 small rect frames at angles, scattered
  - Scissors: crossing blades, corner
  - Measurement tape: curved ribbon strip

Animation Sequence:
  0.0s — Prismatic rays pulse from center
  0.7s — Mirror frame draws itself
  1.2s — Hanger drops with garment
  1.8s — Polaroids fly in from edges and land at angles
  Loop — Rays continue; garment sways gently

Color Palette: Multi-prism · #1a0800 · #f4a261 · #ffffff · #000000
```

### 🖼️ Premium Static Version

```
Background: Parisian chic — warm beige with diagonal stripe shadow
Fashion flat lay: top-down view of curated outfit items (shapes only)
Hanger: Centered, stylish wire hanger with garment silhouette
Polaroid collage: Bottom section, overlapping photo frames
Lipstick / fashion accessory icon: accent element

Finish: Editorial fashion magazine aesthetic; chic and aspirational
```

---

## NTF-07 · Nutritionist / Dietitian

### 🎬 Animated Version

```
React Bits Background: Pixel Snow
Component Props:
  - color: #22c55e
  - 80 pixel flakes, sizes 1–4px
  - animation: fall from top → bottom, translateX drift ±20px
  - opacity: 0.3–0.8 per flake

SVG Graphic Overlay:
  - Fruit bowl: bowl shape (arc base + sides) with fruit circles inside
  - Fruits: circle apple (red), oval orange, small grape clusters (purple), leaf (green)
  - Leaf: botanical leaf path, accent element
  - Fork: stylized fork icon, left side
  - Plate + circular arrangement: overhead view of balanced meal sections
  - Vitamin pill capsule: oval half-fill, right corner

Animation Sequence:
  0.0s — Green pixel snow falls continuously
  0.6s — Bowl shape draws itself
  1.0s — Fruits drop into bowl one-by-one (gravity + settle)
  1.8s — Fork slides in from left
  Loop — Snow falls; fruits glow health-green

Color Palette: #030318 · #22c55e · #ff0000 · #ff8c00 · #8b5cf6
```

### 🖼️ Premium Static Version

```
Background: Clean white #FFFFFF with soft green gradient wash at bottom
Overhead flat lay: Colorful food items arranged in composition (shapes)
Nutrition wheel: Circular chart divided into food group sections
Apple: Premium illustrated apple icon, centered hero
Measuring elements: Scale, measuring spoon icons

Finish: Fresh, clean, health-forward aesthetic; minimal and trustworthy
```

---

## NTF-08 · Event Planner

### 🎬 Animated Version

```
React Bits Background: Ballpit
Component Props:
  - count: 25 bouncing balls
  - colors: hsl(0–360, 70%, 60%) — full rainbow
  - physics: velocity ±0.5, bounce at edges, update 30ms

SVG Graphic Overlay:
  - Champagne flute: two elegant glass shapes, stroke #FFD700
  - Bubbles: small circles rising from glass tops, animated float up + fade
  - Ribbon bow: bow-tie shape, top-center
  - Confetti shapes: triangles + circles scattered, varying fills
  - Floral: rose silhouette, left side
  - Star: 5-point star burst, right side

Animation Sequence:
  0.0s — Ballpit balls begin bouncing
  0.6s — Champagne glasses appear (slide up from bottom)
  1.2s — Bubbles begin rising from glasses (continuous loop)
  1.8s — Ribbon bow ties itself (path animation)
  2.4s — Confetti pop burst (scale from center then scatter)
  Loop — Balls bounce; bubbles rise; stars twinkle

Color Palette: #0a0a1a · #FFD700 · rainbow balls · #f9a8d4 · #ffffff
```

### 🖼️ Premium Static Version

```
Background: Dark #1A1A2E with warm gold bokeh lights, blur 60px
Champagne bottle: Classic silhouette with popping cork
Balloons: 5 balloon silhouettes at varying heights, tied with strings
Confetti storm: Dense scattered shapes across entire canvas
Floral arrangement: Rose + petal silhouettes, bottom corners

Finish: Glamorous celebration aesthetic; gold + jewel tones
```

---

---

# ⚡ QUICK IMPLEMENTATION GUIDE

## How to Use a React Bits Background

```jsx
// 1. Import or inline the background component
// 2. Position it as absolute fill behind your banner
// 3. Layer SVG graphics on top with position: absolute

<div style={{ position: "relative", width: 1200, height: 628, overflow: "hidden" }}>

  {/* Layer 1: React Bits Animated Background */}
  <YourReactBitsComponent />

  {/* Layer 2: SVG Graphic Overlay */}
  <svg viewBox="0 0 1200 628" style={{ position: "absolute", inset: 0 }}>
    {/* Your graphic elements here — NO TEXT */}
  </svg>

  {/* Layer 3: Vignette / polish overlay */}
  <div style={{
    position: "absolute", inset: 0,
    background: "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.5) 100%)"
  }} />

  {/* Layer 4: Accent line */}
  <div style={{
    position: "absolute", bottom: 0, left: 0, right: 0, height: 2,
    background: "linear-gradient(90deg, transparent, #accentColor, transparent)"
  }} />

</div>
```

---

## Background Assignments by Banner Category

| Category | Recommended React Bits Backgrounds |
|---|---|
| **Tech Male** | Dark Veil, Aurora, Faulty Terminal, Grid Scan, Silk, Balatro, Grid Motion, Beams |
| **Tech Female** | Gradient Blinds, Floating Lines, Galaxy, Dot Grid, Waves, Ripple Grid, Prism, Light Pillar |
| **Non-Tech Male** | Lightning, Liquid Chrome, Grainient, Light Rays, Iridescence, Dither, Color Bends, Threads |
| **Non-Tech Female** | Orb, Hyperspeed, Squares, Pixel Blast, Liquid Ether, Prismatic Burst, Pixel Snow, Ballpit |

---

## Premium Static Design Principles (No Animation)

```
1. BACKGROUND
   - Use multi-stop radial or linear gradients (3+ stops)
   - Add grain/noise texture (SVG feTurbulence, opacity 0.15–0.4)
   - Apply subtle geometric pattern watermark (3–8% opacity)

2. HERO GRAPHIC
   - Single dominant icon/illustration (takes up 30–50% of canvas)
   - Use SVG with stroke-only or gradient fill (no flat solid fills)
   - Add subtle glow: box-shadow or feGaussianBlur filter

3. SUPPORTING ELEMENTS
   - 2–4 secondary icons/shapes
   - Arranged asymmetrically (rule of thirds)
   - Vary sizes (large hero + medium + small accents)

4. FINISHING TOUCHES
   - Vignette: radial dark overlay at edges
   - Accent line: 2px gradient line at one edge
   - Glass card: frosted rectangle (optional) using backdrop-filter blur

5. COLOR RULE
   - Max 3 colors + black/white
   - One dominant (60%), one secondary (30%), one accent (10%)
   - Always include a near-black or pure black in palette
```

---

## Total Banner Count

| Category | Static | Animated | Total |
|---|---|---|---|
| Tech Male | 8 | 8 | 16 |
| Tech Female | 8 | 8 | 16 |
| Non-Tech Male | 8 | 8 | 16 |
| Non-Tech Female | 8 | 8 | 16 |
| **TOTAL** | **32** | **32** | **64** |

---

## React Bits Backgrounds Used Across All Banners

```
Animated Banners:     Dark Veil · Aurora · Faulty Terminal · Grid Scan · Silk
                      Balatro · Grid Motion · Beams · Gradient Blinds · Floating Lines
                      Galaxy · Dot Grid · Waves · Ripple Grid · Prism · Light Pillar
                      Lightning · Liquid Chrome · Grainient · Light Rays · Iridescence
                      Dither · Color Bends · Threads · Orb · Hyperspeed · Squares
                      Pixel Blast · Liquid Ether · Prismatic Burst · Pixel Snow · Ballpit

Unused (available):   Plasma · Particles · Pixel Blast · Pixel Snow · Letter Glitch
                      Grid Distortion · Hyperspeed · Iridescence
```

---

*All 64 banner designs — graphic-only, no text elements on-banner.*
*Zero text rule: All identity/labeling lives OUTSIDE the banner frame.*



*SAMPLE CODE* 

import { useState, useEffect, useRef, useMemo } from "react";

// ============================================================
// REACT BITS BACKGROUND COMPONENTS
// ============================================================

// 1. LIQUID ETHER
const LiquidEther = ({ colors = ["#0ff", "#80f", "#f0f"], speed = 1 }) => {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let t = 0, raf;
    const resize = () => { canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight; };
    resize();
    window.addEventListener("resize", resize);
    const draw = () => {
      const w = canvas.width, h = canvas.height;
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < 4; i++) {
        const x = w * 0.5 + Math.sin(t * speed * 0.4 + i * 2.1) * w * 0.38;
        const y = h * 0.5 + Math.cos(t * speed * 0.3 + i * 1.7) * h * 0.38;
        const r = Math.max(w, h) * 0.55;
        const g = ctx.createRadialGradient(x, y, 0, x, y, r);
        g.addColorStop(0, colors[i % colors.length] + "aa");
        g.addColorStop(1, "transparent");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }
      t += 0.012;
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, [colors, speed]);
  return <canvas ref={canvasRef} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />;
};

// 2. PRISM
const Prism = ({ quantity = 8 }) => {
  const bars = useMemo(() => Array.from({ length: quantity }, (_, i) => ({
    left: `${(i / quantity) * 100}%`, hue: (i / quantity) * 360,
    delay: i * 0.3, dur: 3 + i * 0.4
  })), [quantity]);
  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
      {bars.map((b, i) => (
        <div key={i} style={{
          position: "absolute", left: b.left, top: 0, width: `${100 / quantity}%`, height: "100%",
          background: `linear-gradient(180deg, hsla(${b.hue},100%,70%,0.15) 0%, hsla(${b.hue + 60},100%,60%,0.25) 50%, hsla(${b.hue + 120},100%,70%,0.15) 100%)`,
          animation: `prismPulse ${b.dur}s ease-in-out ${b.delay}s infinite alternate`,
          transform: "skewX(-15deg)"
        }} />
      ))}
      <style>{`@keyframes prismPulse { 0%{opacity:.3;transform:skewX(-15deg) scaleY(.95)} 100%{opacity:.9;transform:skewX(-15deg) scaleY(1.05)} }`}</style>
    </div>
  );
};

// 3. DARK VEIL
const DarkVeil = () => (
  <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 30% 50%, #1a0a2e 0%, #0a0a0a 60%, #000 100%)" }}>
    <div style={{ position: "absolute", inset: 0, backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.015) 2px, rgba(255,255,255,0.015) 4px)" }} />
  </div>
);

// 4. LIGHT PILLAR
const LightPillar = ({ count = 5 }) => {
  const pillars = useMemo(() => Array.from({ length: count }, (_, i) => ({
    left: `${10 + (i / (count - 1)) * 80}%`, color: `hsl(${i * 60 + 200},80%,70%)`, delay: i * 0.5, dur: 2 + i * 0.3
  })), [count]);
  return (
    <div style={{ position: "absolute", inset: 0, background: "#000" }}>
      {pillars.map((p, i) => (
        <div key={i} style={{
          position: "absolute", left: p.left, bottom: 0, width: "2px", height: "70%",
          background: `linear-gradient(0deg, ${p.color} 0%, transparent 100%)`,
          boxShadow: `0 0 20px 8px ${p.color}44`,
          animation: `pillar ${p.dur}s ease-in-out ${p.delay}s infinite alternate`
        }} />
      ))}
      <style>{`@keyframes pillar { 0%{opacity:.2;height:40%} 100%{opacity:1;height:80%} }`}</style>
    </div>
  );
};

// 5. SILK
const Silk = ({ colors = ["#e879f9", "#818cf8", "#38bdf8"] }) => {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let t = 0, raf;
    const resize = () => { canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight; };
    resize();
    window.addEventListener("resize", resize);
    const draw = () => {
      const w = canvas.width, h = canvas.height;
      ctx.fillStyle = "#050510";
      ctx.fillRect(0, 0, w, h);
      colors.forEach((c, ci) => {
        ctx.beginPath();
        ctx.moveTo(0, h * 0.5);
        for (let x = 0; x <= w; x += 5) {
          const y = h * 0.5 + Math.sin(x * 0.006 + t + ci * 2) * h * 0.2 + Math.sin(x * 0.015 + t * 1.5 + ci) * h * 0.08;
          ctx.lineTo(x, y);
        }
        ctx.lineTo(w, h); ctx.lineTo(0, h); ctx.closePath();
        const g = ctx.createLinearGradient(0, 0, w, 0);
        g.addColorStop(0, c + "00"); g.addColorStop(0.5, c + "66"); g.addColorStop(1, c + "00");
        ctx.fillStyle = g;
        ctx.fill();
      });
      t += 0.015;
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, [colors]);
  return <canvas ref={canvasRef} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />;
};

// 6. FLOATING LINES
const FloatingLines = ({ count = 20, color = "#ffffff" }) => {
  const lines = useMemo(() => Array.from({ length: count }, (_, i) => ({
    top: `${Math.random() * 100}%`, width: `${40 + Math.random() * 60}%`, opacity: 0.05 + Math.random() * 0.15,
    delay: Math.random() * 4, dur: 4 + Math.random() * 4, left: `${Math.random() * 40}%`
  })), [count]);
  return (
    <div style={{ position: "absolute", inset: 0, background: "#0a0a1a", overflow: "hidden" }}>
      {lines.map((l, i) => (
        <div key={i} style={{
          position: "absolute", top: l.top, left: l.left, width: l.width, height: "1px",
          background: `linear-gradient(90deg, transparent, ${color}, transparent)`, opacity: l.opacity,
          animation: `floatLine ${l.dur}s ease-in-out ${l.delay}s infinite alternate`
        }} />
      ))}
      <style>{`@keyframes floatLine { 0%{transform:translateY(-10px) translateX(-5%)} 100%{transform:translateY(10px) translateX(5%)} }`}</style>
    </div>
  );
};

// 7. LIGHT RAYS
const LightRays = ({ count = 8, color = "#ffffff" }) => {
  const rays = useMemo(() => Array.from({ length: count }, (_, i) => ({
    angle: (i / count) * 180 - 90, delay: i * 0.2, dur: 3 + i * 0.2, opacity: 0.03 + Math.random() * 0.08
  })), [count]);
  return (
    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg,#0d0d0d,#1a0a2e)", overflow: "hidden" }}>
      {rays.map((r, i) => (
        <div key={i} style={{
          position: "absolute", top: "10%", left: "50%", width: "3px", height: "200%",
          background: `linear-gradient(0deg, transparent, ${color}, transparent)`,
          transformOrigin: "top center", transform: `rotate(${r.angle}deg)`, opacity: r.opacity,
          animation: `rayPulse ${r.dur}s ease-in-out ${r.delay}s infinite alternate`
        }} />
      ))}
      <style>{`@keyframes rayPulse { 0%{opacity:.02} 100%{opacity:.12} }`}</style>
    </div>
  );
};

// 8. PIXEL BLAST
const PixelBlast = ({ colors = ["#ff0080", "#00ffcc", "#ffe100"] }) => {
  const particles = useMemo(() => Array.from({ length: 60 }, (_, i) => ({
    x: Math.random() * 100, y: Math.random() * 100, size: 2 + Math.random() * 6,
    color: colors[i % colors.length], dur: 1 + Math.random() * 2, delay: Math.random() * 3
  })), [colors]);
  return (
    <div style={{ position: "absolute", inset: 0, background: "#000", overflow: "hidden" }}>
      {particles.map((p, i) => (
        <div key={i} style={{
          position: "absolute", left: `${p.x}%`, top: `${p.y}%`, width: p.size, height: p.size,
          background: p.color, imageRendering: "pixelated",
          animation: `pixelBlast ${p.dur}s ease-in-out ${p.delay}s infinite`
        }} />
      ))}
      <style>{`@keyframes pixelBlast { 0%{opacity:0;transform:scale(0)} 50%{opacity:1;transform:scale(1)} 100%{opacity:0;transform:scale(0) translate(${Math.random()>0.5?'':'-'}${20+Math.random()*40}px,${Math.random()>0.5?'':'-'}${20+Math.random()*40}px)} }`}</style>
    </div>
  );
};

// 9. COLOR BENDS
const ColorBends = () => (
  <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
    <div style={{ position: "absolute", inset: 0, background: "#060612" }} />
    {[["#ff006e", "20%", "30%"], ["#8338ec", "70%", "20%"], ["#3a86ff", "40%", "70%"], ["#06d6a0", "80%", "65%"]].map(([c, x, y], i) => (
      <div key={i} style={{
        position: "absolute", left: x, top: y, width: "60%", height: "60%", borderRadius: "50%",
        background: `radial-gradient(circle, ${c}55 0%, transparent 70%)`,
        transform: "translate(-50%,-50%)", filter: "blur(40px)",
        animation: `colorBend ${4 + i}s ease-in-out ${i * 0.7}s infinite alternate`
      }} />
    ))}
    <style>{`@keyframes colorBend { 0%{transform:translate(-50%,-50%) scale(1) rotate(0deg)} 100%{transform:translate(-50%,-50%) scale(1.3) rotate(30deg)} }`}</style>
  </div>
);

// 10. AURORA
const Aurora = () => (
  <div style={{ position: "absolute", inset: 0, background: "#000810", overflow: "hidden" }}>
    {[["#00ff88", "10%", "60%", "4s"], ["#0088ff", "40%", "40%", "6s"], ["#8800ff", "70%", "55%", "5s"], ["#ff0088", "55%", "45%", "7s"]].map(([c, x, y, dur], i) => (
      <div key={i} style={{
        position: "absolute", left: x, top: y, width: "80%", height: "80%",
        background: `radial-gradient(ellipse, ${c}44 0%, transparent 65%)`,
        transform: "translate(-50%,-50%) scaleX(2) scaleY(0.5)",
        filter: "blur(30px)", animation: `aurora ${dur} ease-in-out ${i * 1.2}s infinite alternate`
      }} />
    ))}
    <style>{`@keyframes aurora { 0%{opacity:.3;transform:translate(-50%,-50%) scaleX(1.5) scaleY(0.4) rotate(-5deg)} 100%{opacity:.8;transform:translate(-50%,-50%) scaleX(2.5) scaleY(0.7) rotate(5deg)} }`}</style>
  </div>
);

// 11. PLASMA
const Plasma = () => {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let t = 0, raf;
    const resize = () => { canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight; };
    resize();
    window.addEventListener("resize", resize);
    const draw = () => {
      const w = canvas.width, h = canvas.height;
      const img = ctx.createImageData(w, h);
      for (let y = 0; y < h; y += 2) {
        for (let x = 0; x < w; x += 2) {
          const v = Math.sin(x * 0.02 + t) + Math.sin(y * 0.015 + t * 0.8) + Math.sin((x + y) * 0.01 + t * 1.2) + Math.sin(Math.sqrt(x * x + y * y) * 0.015 - t);
          const r = Math.floor((Math.sin(v * Math.PI) + 1) * 127);
          const g = Math.floor((Math.sin(v * Math.PI + 2.094) + 1) * 80);
          const b = Math.floor((Math.sin(v * Math.PI + 4.189) + 1) * 127);
          const idx = (y * w + x) * 4;
          img.data[idx] = r; img.data[idx + 1] = g; img.data[idx + 2] = b; img.data[idx + 3] = 200;
          if (x + 1 < w) { img.data[idx + 4] = r; img.data[idx + 5] = g; img.data[idx + 6] = b; img.data[idx + 7] = 200; }
          if (y + 1 < h) { const idx2 = ((y + 1) * w + x) * 4; img.data[idx2] = r; img.data[idx2 + 1] = g; img.data[idx2 + 2] = b; img.data[idx2 + 3] = 200; }
        }
      }
      ctx.putImageData(img, 0, 0);
      t += 0.03;
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, []);
  return <canvas ref={canvasRef} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />;
};

// 12. PARTICLES
const Particles = ({ color = "#00d4ff", count = 50 }) => {
  const particles = useMemo(() => Array.from({ length: count }, () => ({
    x: Math.random() * 100, y: Math.random() * 100, size: 1 + Math.random() * 3,
    dur: 5 + Math.random() * 10, delay: Math.random() * 5,
    dx: (Math.random() - 0.5) * 60, dy: (Math.random() - 0.5) * 60
  })), [count]);
  return (
    <div style={{ position: "absolute", inset: 0, background: "#030308", overflow: "hidden" }}>
      {particles.map((p, i) => (
        <div key={i} style={{
          position: "absolute", left: `${p.x}%`, top: `${p.y}%`, width: p.size, height: p.size,
          borderRadius: "50%", background: color, boxShadow: `0 0 6px ${color}`,
          animation: `particle ${p.dur}s ease-in-out ${p.delay}s infinite alternate`
        }} />
      ))}
      <style>{`@keyframes particle { 0%{transform:translate(0,0);opacity:.2} 100%{transform:translate(30px,-30px);opacity:.9} }`}</style>
    </div>
  );
};

// 13. GRADIENT BLINDS
const GradientBlinds = ({ colors = ["#1a1a2e", "#16213e", "#0f3460", "#e94560"] }) => {
  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
      {colors.map((c, i) => (
        <div key={i} style={{
          position: "absolute", top: 0, left: `${(i / colors.length) * 100}%`,
          width: `${100 / colors.length}%`, height: "100%",
          background: `linear-gradient(180deg, ${c} 0%, ${colors[(i + 1) % colors.length]} 100%)`,
          animation: `blind ${3 + i * 0.5}s ease-in-out ${i * 0.3}s infinite alternate`
        }} />
      ))}
      <style>{`@keyframes blind { 0%{transform:scaleY(1)} 100%{transform:scaleY(1.05)} }`}</style>
    </div>
  );
};

// 14. GRAINIENT
const Grainient = ({ from = "#1a0533", to = "#0d1b4b" }) => (
  <div style={{ position: "absolute", inset: 0, background: `linear-gradient(135deg, ${from}, ${to})`, overflow: "hidden" }}>
    <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.4 }}>
      <filter id="grain">
        <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#grain)" opacity="0.3" />
    </svg>
  </div>
);

// 15. GRID SCAN
const GridScan = () => (
  <div style={{ position: "absolute", inset: 0, background: "#000", overflow: "hidden" }}>
    <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(0,255,100,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0,255,100,0.05) 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
    <div style={{ position: "absolute", left: 0, right: 0, height: "2px", background: "linear-gradient(90deg, transparent, #00ff64, transparent)", animation: "gridScan 3s linear infinite" }} />
    <style>{`@keyframes gridScan { 0%{top:-2px;opacity:0} 10%{opacity:1} 90%{opacity:1} 100%{top:100%;opacity:0} }`}</style>
  </div>
);

// 16. BEAMS
const Beams = ({ count = 6 }) => {
  const beams = useMemo(() => Array.from({ length: count }, (_, i) => ({
    x: 10 + (i / (count - 1)) * 80, hue: i * 30 + 180, delay: i * 0.4, dur: 3 + i * 0.3
  })), [count]);
  return (
    <div style={{ position: "absolute", inset: 0, background: "#000", overflow: "hidden" }}>
      {beams.map((b, i) => (
        <div key={i} style={{
          position: "absolute", left: `${b.x}%`, top: 0, width: "1px", height: "100%",
          background: `linear-gradient(180deg, transparent 0%, hsl(${b.hue},100%,70%) 40%, hsl(${b.hue},100%,70%) 60%, transparent 100%)`,
          filter: `blur(3px)`, opacity: 0.6,
          animation: `beam ${b.dur}s ease-in-out ${b.delay}s infinite alternate`
        }} />
      ))}
      <style>{`@keyframes beam { 0%{opacity:.1;transform:scaleY(.8)} 100%{opacity:.8;transform:scaleY(1)} }`}</style>
    </div>
  );
};

// 17. PIXEL SNOW
const PixelSnow = ({ color = "#ffffff" }) => {
  const flakes = useMemo(() => Array.from({ length: 80 }, () => ({
    x: Math.random() * 100, y: Math.random() * 100, size: 1 + Math.random() * 3,
    dur: 5 + Math.random() * 8, delay: Math.random() * 5, drift: (Math.random() - 0.5) * 30
  })), []);
  return (
    <div style={{ position: "absolute", inset: 0, background: "#030318", overflow: "hidden" }}>
      {flakes.map((f, i) => (
        <div key={i} style={{
          position: "absolute", left: `${f.x}%`, top: `-${f.size}px`, width: f.size, height: f.size,
          background: color, opacity: 0.3 + Math.random() * 0.5, imageRendering: "pixelated",
          animation: `snow ${f.dur}s linear ${f.delay}s infinite`
        }} />
      ))}
      <style>{`@keyframes snow { 0%{top:-5px;transform:translateX(0)} 100%{top:calc(100% + 5px);transform:translateX(20px)} }`}</style>
    </div>
  );
};

// 18. LIGHTNING
const Lightning = () => {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let raf;
    const resize = () => { canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight; };
    resize();
    window.addEventListener("resize", resize);
    const bolt = (x1, y1, x2, y2, offset, depth) => {
      if (depth === 0) { ctx.lineTo(x2, y2); return; }
      const mx = (x1 + x2) / 2 + (Math.random() - 0.5) * offset;
      const my = (y1 + y2) / 2 + (Math.random() - 0.5) * offset;
      bolt(x1, y1, mx, my, offset / 2, depth - 1);
      bolt(mx, my, x2, y2, offset / 2, depth - 1);
    };
    let flash = 0;
    const draw = () => {
      const w = canvas.width, h = canvas.height;
      ctx.clearRect(0, 0, w, h);
      if (Math.random() < 0.03) flash = 5;
      if (flash > 0) {
        ctx.strokeStyle = `rgba(180,220,255,${flash * 0.2})`;
        ctx.lineWidth = 2; ctx.shadowBlur = 20; ctx.shadowColor = "#88aaff";
        ctx.beginPath();
        const sx = w * (0.3 + Math.random() * 0.4);
        ctx.moveTo(sx, 0);
        bolt(sx, 0, sx + (Math.random() - 0.5) * w * 0.4, h, w * 0.3, 6);
        ctx.stroke();
        flash--;
      }
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, []);
  return (
    <div style={{ position: "absolute", inset: 0, background: "#000810" }}>
      <canvas ref={canvasRef} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />
    </div>
  );
};

// 19. PRISMATIC BURST
const PrismaticBurst = () => (
  <div style={{ position: "absolute", inset: 0, background: "#000", overflow: "hidden" }}>
    {Array.from({ length: 12 }, (_, i) => (
      <div key={i} style={{
        position: "absolute", left: "50%", top: "50%", width: "200%", height: "3px",
        background: `linear-gradient(90deg, transparent, hsl(${i * 30},100%,65%), transparent)`,
        transformOrigin: "left center", transform: `rotate(${i * 30}deg)`,
        animation: `burst 3s ease-in-out ${i * 0.2}s infinite alternate`, opacity: 0.4
      }} />
    ))}
    <style>{`@keyframes burst { 0%{opacity:.1;transform:rotate(var(--r,0deg)) scaleX(.7)} 100%{opacity:.6;transform:rotate(var(--r,0deg)) scaleX(1.1)} }`}</style>
  </div>
);

// 20. GALAXY
const Galaxy = () => {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let t = 0, raf;
    const stars = Array.from({ length: 200 }, () => ({
      r: Math.random() * 0.45 + 0.02, a: Math.random() * Math.PI * 2,
      speed: 0.0002 + Math.random() * 0.0004, size: 0.5 + Math.random() * 2,
      color: `hsl(${200 + Math.random() * 160},80%,80%)`
    }));
    const resize = () => { canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight; };
    resize();
    window.addEventListener("resize", resize);
    const draw = () => {
      const w = canvas.width, h = canvas.height, cx = w / 2, cy = h / 2;
      ctx.fillStyle = "#010110"; ctx.fillRect(0, 0, w, h);
      stars.forEach(s => {
        s.a += s.speed;
        const dist = Math.min(w, h) * s.r;
        const x = cx + Math.cos(s.a) * dist;
        const y = cy + Math.sin(s.a) * dist;
        ctx.beginPath(); ctx.arc(x, y, s.size, 0, Math.PI * 2);
        ctx.fillStyle = s.color; ctx.fill();
      });
      t++;
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, []);
  return <canvas ref={canvasRef} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />;
};

// 21. DITHER
const Dither = ({ c1 = "#1a0533", c2 = "#0d3b4b" }) => (
  <div style={{ position: "absolute", inset: 0, background: c1 }}>
    <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.5 }}>
      <defs>
        <filter id="dither">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="1" />
          <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 10 -4" />
        </filter>
      </defs>
      <rect width="100%" height="100%" filter="url(#dither)" />
    </svg>
  </div>
);

// 22. FAULTY TERMINAL
const FaultyTerminal = () => {
  const [glitch, setGlitch] = useState(false);
  useEffect(() => {
    const t = setInterval(() => { setGlitch(true); setTimeout(() => setGlitch(false), 150); }, 2000 + Math.random() * 3000);
    return () => clearInterval(t);
  }, []);
  return (
    <div style={{ position: "absolute", inset: 0, background: "#000d00", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, backgroundImage: "repeating-linear-gradient(0deg, rgba(0,255,0,0.03) 0px, rgba(0,255,0,0.03) 1px, transparent 1px, transparent 4px)", animation: glitch ? "terminalGlitch .1s steps(2) infinite" : "none" }} />
      <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(0deg, rgba(0,0,0,0.3) 50%, transparent 50%)", backgroundSize: "100% 4px" }} />
      {glitch && <div style={{ position: "absolute", top: `${10 + Math.random() * 80}%`, left: 0, right: 0, height: "3px", background: "#00ff00", opacity: 0.8, mixBlendMode: "screen" }} />}
      <style>{`@keyframes terminalGlitch { 0%{transform:translate(2px,0)} 50%{transform:translate(-2px,0)} 100%{transform:translate(0,0)} }`}</style>
    </div>
  );
};

// 23. RIPPLE GRID
const RippleGrid = () => {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let t = 0, raf;
    const resize = () => { canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight; };
    resize();
    window.addEventListener("resize", resize);
    const draw = () => {
      const w = canvas.width, h = canvas.height;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "#020210"; ctx.fillRect(0, 0, w, h);
      const gs = 30;
      for (let x = 0; x <= w; x += gs) {
        for (let y = 0; y <= h; y += gs) {
          const d = Math.sqrt((x - w / 2) ** 2 + (y - h / 2) ** 2);
          const wave = Math.sin(d * 0.03 - t) * 5;
          const alpha = 0.05 + Math.abs(Math.sin(d * 0.03 - t)) * 0.2;
          ctx.fillStyle = `rgba(100,200,255,${alpha})`;
          ctx.fillRect(x + wave, y, 2, 2);
        }
      }
      t += 0.05;
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, []);
  return <canvas ref={canvasRef} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />;
};

// 24. DOT GRID
const DotGrid = ({ color = "#334155" }) => (
  <div style={{ position: "absolute", inset: 0, background: "#0f172a" }}>
    <div style={{
      position: "absolute", inset: 0,
      backgroundImage: `radial-gradient(circle, ${color} 1px, transparent 1px)`,
      backgroundSize: "28px 28px",
      animation: "dotPulse 4s ease-in-out infinite alternate"
    }} />
    <style>{`@keyframes dotPulse { 0%{opacity:.4} 100%{opacity:.9} }`}</style>
  </div>
);

// 25. THREADS
const Threads = ({ count = 15 }) => {
  const threads = useMemo(() => Array.from({ length: count }, (_, i) => ({
    points: Array.from({ length: 6 }, () => ({ x: Math.random() * 100, y: Math.random() * 100 })),
    color: `hsl(${180 + Math.random() * 120},80%,60%)`, delay: i * 0.2, dur: 6 + i * 0.3, w: 0.5 + Math.random()
  })), [count]);
  return (
    <div style={{ position: "absolute", inset: 0, background: "#000", overflow: "hidden" }}>
      <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} viewBox="0 0 100 100" preserveAspectRatio="none">
        {threads.map((th, i) => {
          const d = th.points.reduce((acc, p, j) => j === 0 ? `M ${p.x} ${p.y}` : `${acc} Q ${p.x} ${p.y}`, "");
          return <path key={i} d={d} fill="none" stroke={th.color} strokeWidth={th.w * 0.3} opacity="0.4"
            style={{ animation: `thread ${th.dur}s ease-in-out ${th.delay}s infinite alternate` }} />;
        })}
      </svg>
      <style>{`@keyframes thread { 0%{opacity:.1;stroke-dashoffset:100} 100%{opacity:.6;stroke-dashoffset:0} }`}</style>
    </div>
  );
};

// 26. HYPERSPEED
const Hyperspeed = ({ color = "#00d4ff" }) => {
  const lines = useMemo(() => Array.from({ length: 80 }, () => ({
    angle: Math.random() * 360, dist: 0.1 + Math.random() * 0.4,
    len: 0.05 + Math.random() * 0.15, dur: 0.3 + Math.random() * 0.5, delay: Math.random() * 0.5
  })), []);
  return (
    <div style={{ position: "absolute", inset: 0, background: "#000", overflow: "hidden" }}>
      <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} viewBox="0 0 100 100" preserveAspectRatio="none">
        {lines.map((l, i) => {
          const rad = (l.angle * Math.PI) / 180;
          const x1 = 50 + Math.cos(rad) * l.dist * 50;
          const y1 = 50 + Math.sin(rad) * l.dist * 40;
          const x2 = 50 + Math.cos(rad) * (l.dist + l.len) * 50;
          const y2 = 50 + Math.sin(rad) * (l.dist + l.len) * 40;
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth="0.3" opacity="0.6"
            style={{ animation: `hyper ${l.dur}s linear ${l.delay}s infinite` }} />;
        })}
      </svg>
      <style>{`@keyframes hyper { 0%{opacity:0;transform:scale(.1)} 50%{opacity:1} 100%{opacity:0;transform:scale(3)} }`}</style>
    </div>
  );
};

// 27. IRIDESCENCE
const Iridescence = () => {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let t = 0, raf;
    const resize = () => { canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight; };
    resize();
    window.addEventListener("resize", resize);
    const draw = () => {
      const w = canvas.width, h = canvas.height;
      const g = ctx.createLinearGradient(Math.sin(t) * w, 0, Math.cos(t * 0.7) * w + w, h);
      const stops = [[0, `hsl(${t * 30 % 360},100%,50%)`], [0.25, `hsl(${(t * 30 + 90) % 360},100%,50%)`], [0.5, `hsl(${(t * 30 + 180) % 360},100%,50%)`], [0.75, `hsl(${(t * 30 + 270) % 360},100%,50%)`], [1, `hsl(${t * 30 % 360},100%,50%)`]];
      stops.forEach(([s, c]) => g.addColorStop(s, c));
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      const overlay = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, Math.max(w, h) / 2);
      overlay.addColorStop(0, "rgba(0,0,0,0.2)"); overlay.addColorStop(1, "rgba(0,0,0,0.7)");
      ctx.fillStyle = overlay; ctx.fillRect(0, 0, w, h);
      t += 0.005;
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, []);
  return <canvas ref={canvasRef} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />;
};

// 28. WAVES
const Waves = ({ colors = ["#00d4ff", "#7c3aed", "#f472b6"] }) => {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let t = 0, raf;
    const resize = () => { canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight; };
    resize();
    window.addEventListener("resize", resize);
    const draw = () => {
      const w = canvas.width, h = canvas.height;
      ctx.fillStyle = "#050510"; ctx.fillRect(0, 0, w, h);
      colors.forEach((c, ci) => {
        ctx.beginPath();
        ctx.moveTo(0, h);
        for (let x = 0; x <= w; x += 4) {
          const y = h * (0.4 + ci * 0.15) + Math.sin(x * 0.008 + t + ci) * 40 + Math.sin(x * 0.02 + t * 2 + ci * 2) * 15;
          ctx.lineTo(x, y);
        }
        ctx.lineTo(w, h); ctx.lineTo(0, h); ctx.closePath();
        ctx.fillStyle = c + "44"; ctx.fill();
        ctx.strokeStyle = c + "88"; ctx.lineWidth = 2; ctx.stroke();
      });
      t += 0.02;
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, [colors]);
  return <canvas ref={canvasRef} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />;
};

// 29. GRID DISTORTION
const GridDistortion = () => {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let t = 0, raf;
    const resize = () => { canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight; };
    resize();
    window.addEventListener("resize", resize);
    const draw = () => {
      const w = canvas.width, h = canvas.height;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "#010110"; ctx.fillRect(0, 0, w, h);
      const gs = 40;
      ctx.strokeStyle = "rgba(100,150,255,0.2)"; ctx.lineWidth = 1;
      for (let x = 0; x <= w; x += gs) {
        ctx.beginPath();
        for (let y = 0; y <= h; y += 5) {
          const dx = Math.sin(y * 0.02 + t) * 8 + Math.sin(y * 0.04 + t * 1.3) * 4;
          y === 0 ? ctx.moveTo(x + dx, y) : ctx.lineTo(x + dx, y);
        }
        ctx.stroke();
      }
      for (let y = 0; y <= h; y += gs) {
        ctx.beginPath();
        for (let x = 0; x <= w; x += 5) {
          const dy = Math.sin(x * 0.02 + t * 1.2) * 8;
          x === 0 ? ctx.moveTo(x, y + dy) : ctx.lineTo(x, y + dy);
        }
        ctx.stroke();
      }
      t += 0.02;
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, []);
  return <canvas ref={canvasRef} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />;
};

// 30. BALLPIT
const Ballpit = ({ count = 25 }) => {
  const [balls, setBalls] = useState(() => Array.from({ length: count }, () => ({
    x: Math.random() * 90 + 5, y: Math.random() * 90 + 5, r: 3 + Math.random() * 6,
    vx: (Math.random() - 0.5) * 0.5, vy: (Math.random() - 0.5) * 0.5,
    color: `hsl(${Math.random() * 360},70%,60%)`
  })));
  useEffect(() => {
    const t = setInterval(() => {
      setBalls(prev => prev.map(b => {
        let { x, y, vx, vy } = b;
        x += vx; y += vy;
        if (x < 5 || x > 95) vx = -vx;
        if (y < 5 || y > 95) vy = -vy;
        return { ...b, x, y, vx, vy };
      }));
    }, 30);
    return () => clearInterval(t);
  }, []);
  return (
    <div style={{ position: "absolute", inset: 0, background: "#0a0a1a", overflow: "hidden" }}>
      {balls.map((b, i) => (
        <div key={i} style={{
          position: "absolute", left: `${b.x}%`, top: `${b.y}%`,
          width: b.r * 2, height: b.r * 2, borderRadius: "50%",
          background: b.color, transform: "translate(-50%,-50%)", opacity: 0.7,
          boxShadow: `0 0 ${b.r * 2}px ${b.color}44`
        }} />
      ))}
    </div>
  );
};

// 31. ORB
const Orb = ({ color = "#7c3aed" }) => {
  const [pos, setPos] = useState({ x: 50, y: 50 });
  useEffect(() => {
    let t = 0;
    const interval = setInterval(() => {
      setPos({ x: 50 + Math.sin(t) * 20, y: 50 + Math.cos(t * 0.7) * 20 });
      t += 0.02;
    }, 30);
    return () => clearInterval(interval);
  }, []);
  return (
    <div style={{ position: "absolute", inset: 0, background: "#050510", overflow: "hidden" }}>
      <div style={{
        position: "absolute", left: `${pos.x}%`, top: `${pos.y}%`,
        width: "60%", height: "60%", borderRadius: "50%",
        background: `radial-gradient(circle, ${color} 0%, ${color}88 30%, transparent 70%)`,
        transform: "translate(-50%,-50%)", filter: "blur(30px)", opacity: 0.6
      }} />
      <div style={{
        position: "absolute", left: `${100 - pos.x}%`, top: `${100 - pos.y}%`,
        width: "40%", height: "40%", borderRadius: "50%",
        background: `radial-gradient(circle, #ff006e 0%, #ff006e88 30%, transparent 70%)`,
        transform: "translate(-50%,-50%)", filter: "blur(25px)", opacity: 0.5
      }} />
    </div>
  );
};

// 32. LETTER GLITCH
const LetterGlitch = () => {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%^&*";
  const [grid, setGrid] = useState(() => Array.from({ length: 120 }, () => chars[Math.floor(Math.random() * chars.length)]));
  useEffect(() => {
    const t = setInterval(() => {
      setGrid(prev => prev.map(c => Math.random() < 0.05 ? chars[Math.floor(Math.random() * chars.length)] : c));
    }, 100);
    return () => clearInterval(t);
  }, []);
  return (
    <div style={{ position: "absolute", inset: 0, background: "#000", overflow: "hidden", display: "flex", flexWrap: "wrap", alignContent: "flex-start" }}>
      {grid.map((c, i) => (
        <span key={i} style={{ width: "2ch", height: "1.4em", fontFamily: "monospace", fontSize: "12px", color: `hsl(${(i * 7) % 360},70%,50%)`, opacity: 0.3 + (i % 5) * 0.1, textAlign: "center" }}>{c}</span>
      ))}
    </div>
  );
};

// 33. GRID MOTION
const GridMotion = () => (
  <div style={{ position: "absolute", inset: 0, background: "#000", overflow: "hidden" }}>
    <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(255,255,255,0.05) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.05) 1px,transparent 1px)", backgroundSize: "50px 50px", animation: "gridMove 10s linear infinite" }} />
    <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(100,200,255,0.08) 2px,transparent 2px),linear-gradient(90deg,rgba(100,200,255,0.08) 2px,transparent 2px)", backgroundSize: "150px 150px", animation: "gridMove 25s linear infinite reverse" }} />
    <style>{`@keyframes gridMove { 0%{backgroundPosition:0 0} 100%{backgroundPosition:50px 50px} }`}</style>
  </div>
);

// 34. SQUARES
const Squares = ({ color = "#1a1a3e" }) => {
  const squares = useMemo(() => Array.from({ length: 20 }, (_, i) => ({
    x: Math.random() * 90, y: Math.random() * 90, size: 20 + Math.random() * 60,
    dur: 4 + Math.random() * 4, delay: Math.random() * 4, rotate: Math.random() * 360,
    opacity: 0.05 + Math.random() * 0.15
  })), []);
  return (
    <div style={{ position: "absolute", inset: 0, background: "#020210", overflow: "hidden" }}>
      {squares.map((s, i) => (
        <div key={i} style={{
          position: "absolute", left: `${s.x}%`, top: `${s.y}%`, width: s.size, height: s.size,
          border: `1px solid ${color === "#1a1a3e" ? "#4444aa" : color}`, opacity: s.opacity,
          transform: `rotate(${s.rotate}deg)`,
          animation: `squareDrift ${s.dur}s ease-in-out ${s.delay}s infinite alternate`
        }} />
      ))}
      <style>{`@keyframes squareDrift { 0%{transform:rotate(0deg) scale(1)} 100%{transform:rotate(180deg) scale(1.2)} }`}</style>
    </div>
  );
};

// 35. LIQUID CHROME
const LiquidChrome = () => {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let t = 0, raf;
    const resize = () => { canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight; };
    resize();
    window.addEventListener("resize", resize);
    const draw = () => {
      const w = canvas.width, h = canvas.height;
      for (let y = 0; y < h; y += 3) {
        const brightness = 0.3 + 0.7 * (Math.sin(y * 0.02 + t) * 0.5 + 0.5) * (Math.sin(y * 0.007 - t * 0.7) * 0.5 + 0.5);
        const hue = 200 + Math.sin(y * 0.01 + t) * 30;
        ctx.fillStyle = `hsl(${hue},${10 + brightness * 20}%,${brightness * 80}%)`;
        ctx.fillRect(0, y, w, 3);
      }
      t += 0.02;
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, []);
  return <canvas ref={canvasRef} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />;
};

// 36. BALATRO
const Balatro = () => {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let t = 0, raf;
    const resize = () => { canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight; };
    resize();
    window.addEventListener("resize", resize);
    const draw = () => {
      const w = canvas.width, h = canvas.height;
      ctx.fillStyle = "#0a0008"; ctx.fillRect(0, 0, w, h);
      const suits = [
        { sym: "♠", x: w * 0.25, y: h * 0.45, hue: 260 }, { sym: "♥", x: w * 0.5, y: h * 0.3, hue: 340 },
        { sym: "♦", x: w * 0.75, y: h * 0.55, hue: 20 }, { sym: "♣", x: w * 0.5, y: h * 0.65, hue: 140 }
      ];
      suits.forEach((s, i) => {
        const r = 40 + Math.sin(t + i) * 10;
        const alpha = 0.15 + Math.abs(Math.sin(t * 0.5 + i)) * 0.15;
        ctx.font = `${r * 2}px serif`;
        ctx.fillStyle = `hsla(${s.hue},80%,60%,${alpha})`;
        ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText(s.sym, s.x + Math.sin(t * 0.4 + i) * 20, s.y + Math.cos(t * 0.3 + i) * 15);
      });
      const g = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, Math.max(w, h) / 2);
      g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(0,0,20,0.6)");
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      t += 0.015;
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, []);
  return <canvas ref={canvasRef} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />;
};

// ============================================================
// GRAPHIC OVERLAY COMPONENTS (NO TEXT)
// ============================================================

const TechMaleGraphic = ({ variant = 0 }) => {
  const graphics = [
    // Full-Stack Developer — circuit board
    <svg key="fs" viewBox="0 0 400 200" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.8 }}>
      <defs><filter id="glow1"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
      <g filter="url(#glow1)" stroke="#00d4ff" strokeWidth="1.5" fill="none">
        {[[50,60,200,60],[200,60,200,140],[50,140,200,140],[30,100,50,100],[220,80,280,80],[280,80,280,160],[220,120,250,120]].map(([x1,y1,x2,y2],i) => <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} />)}
        {[[50,60,8],[200,60,6],[200,140,6],[50,140,8],[280,80,5],[250,120,5]].map(([cx,cy,r],i) => <circle key={i} cx={cx} cy={cy} r={r} fill="#001122" stroke="#00d4ff" />)}
        <rect x="160" y="80" width="80" height="40" rx="4" fill="#001a33" stroke="#00d4ff" strokeWidth="2"/>
        {[0,1,2].map(i => <line key={i} x1={170+i*15} y1={90} x2={170+i*15} y2={110} strokeWidth="0.5" opacity="0.5"/>)}
      </g>
      <circle cx="320" cy="60" r="30" fill="none" stroke="#00d4ff" strokeWidth="1" strokeDasharray="4,4" style={{animation:"spin 8s linear infinite"}}>
        <animateTransform attributeName="transform" type="rotate" from="0 320 60" to="360 320 60" dur="8s" repeatCount="indefinite"/>
      </circle>
      <circle cx="320" cy="60" r="18" fill="#001122" stroke="#00d4ff" strokeWidth="1.5"/>
      <text x="320" y="65" textAnchor="middle" fill="#00d4ff" fontSize="14" fontFamily="monospace">&lt;/&gt;</text>
    </svg>,
    // AI/ML — neural network
    <svg key="ai" viewBox="0 0 400 200" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.8 }}>
      <defs><radialGradient id="nodeGrad"><stop offset="0%" stopColor="#a855f7"/><stop offset="100%" stopColor="#7c3aed"/></radialGradient></defs>
      {[[50,50],[50,100],[50,150],[130,40],[130,90],[130,140],[210,65],[210,115],[290,90]].map(([cx,cy],i) => (
        <g key={i}>
          <circle cx={cx} cy={cy} r="8" fill="url(#nodeGrad)" opacity="0.9">
            <animate attributeName="r" values="8;10;8" dur={`${2+i*0.3}s`} repeatCount="indefinite"/>
          </circle>
        </g>
      ))}
      {[[50,50,130,40],[50,50,130,90],[50,100,130,40],[50,100,130,90],[50,100,130,140],[50,150,130,90],[50,150,130,140],[130,40,210,65],[130,90,210,65],[130,90,210,115],[130,140,210,115],[210,65,290,90],[210,115,290,90]].map(([x1,y1,x2,y2],i) => (
        <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#a855f7" strokeWidth="0.8" opacity="0.4"/>
      ))}
      <circle cx="290" cy="90" r="15" fill="none" stroke="#f0abfc" strokeWidth="2" opacity="0.8">
        <animate attributeName="opacity" values="0.3;1;0.3" dur="2s" repeatCount="indefinite"/>
      </circle>
      <circle cx="290" cy="90" r="8" fill="#f0abfc"/>
    </svg>,
    // Cybersecurity — shield
    <svg key="cs" viewBox="0 0 400 200" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.85 }}>
      <defs><filter id="redglow"><feGaussianBlur stdDeviation="4"/></filter></defs>
      <path d="M200,20 L240,35 L240,85 Q240,120 200,135 Q160,120 160,85 L160,35 Z" fill="#1a0000" stroke="#ff3b30" strokeWidth="2"/>
      <path d="M200,20 L240,35 L240,85 Q240,120 200,135 Q160,120 160,85 L160,35 Z" fill="none" stroke="#ff6b60" strokeWidth="0.5" opacity="0.5" filter="url(#redglow)"/>
      <path d="M185,75 L195,85 L220,60" fill="none" stroke="#ff3b30" strokeWidth="3" strokeLinecap="round"/>
      {[0,1,2,3,4,5].map(i => (
        <circle key={i} cx={200+Math.cos(i*60*Math.PI/180)*55} cy={90+Math.sin(i*60*Math.PI/180)*45} r="3" fill="#ff3b30" opacity="0.6">
          <animate attributeName="opacity" values="0;1;0" dur="2s" begin={`${i*0.3}s`} repeatCount="indefinite"/>
        </circle>
      ))}
      <circle cx="200" cy="90" r="65" fill="none" stroke="#ff3b30" strokeWidth="0.5" strokeDasharray="3,6" opacity="0.4">
        <animateTransform attributeName="transform" type="rotate" from="0 200 90" to="360 200 90" dur="10s" repeatCount="indefinite"/>
      </circle>
    </svg>,
    // Data Scientist — chart
    <svg key="ds" viewBox="0 0 400 200" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.85 }}>
      <g transform="translate(40,20)">
        <line x1="0" y1="160" x2="300" y2="160" stroke="#4a90d9" strokeWidth="1.5"/>
        <line x1="0" y1="0" x2="0" y2="160" stroke="#4a90d9" strokeWidth="1.5"/>
        {[0,1,2,3,4,5].map(i => (
          <rect key={i} x={20+i*45} y={160-(40+i*18)} width="30" height={40+i*18} fill={`hsl(${210+i*20},70%,50%)`} opacity="0.7" rx="2">
            <animate attributeName="height" from="0" to={40+i*18} dur="1.5s" begin={`${i*0.2}s`} fill="freeze"/>
            <animate attributeName="y" from="160" to={160-(40+i*18)} dur="1.5s" begin={`${i*0.2}s`} fill="freeze"/>
          </rect>
        ))}
        <polyline points="35,110 80,85 125,95 170,60 215,40 260,20" fill="none" stroke="#ff6b35" strokeWidth="2" strokeDasharray="200" strokeDashoffset="200">
          <animate attributeName="strokeDashoffset" from="200" to="0" dur="2s" fill="freeze"/>
        </polyline>
        {[35,80,125,170,215,260].map((x,i) => (
          <circle key={i} cx={x} cy={[110,85,95,60,40,20][i]} r="4" fill="#ff6b35">
            <animate attributeName="opacity" from="0" to="1" begin={`${i*0.3+0.5}s`} fill="freeze"/>
          </circle>
        ))}
      </g>
    </svg>,
    // Mobile Dev — phone
    <svg key="mob" viewBox="0 0 400 200" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.85 }}>
      <rect x="160" y="15" width="80" height="140" rx="10" fill="#1a0033" stroke="#e879f9" strokeWidth="2"/>
      <rect x="165" y="30" width="70" height="110" rx="4" fill="#0d001a"/>
      {[0,1,2].map(i => <rect key={i} x="170" y={35+i*35} width="60" height="25" rx="3" fill={`hsl(${280+i*40},70%,30%)`} opacity="0.8"/>)}
      <circle cx="200" cy="155" r="5" fill="none" stroke="#e879f9" strokeWidth="1.5"/>
      {[0,1,2].map(i => <circle key={i} cx={175+i*25} cy={20} r="3" fill={["#ff006e","#ffe100","#00ff88"][i]} opacity="0.9">
        <animate attributeName="opacity" values="0.4;1;0.4" dur={`${1.5+i*0.3}s`} repeatCount="indefinite"/>
      </circle>)}
      {[{x:280,y:50,icon:"★"},{x:310,y:80,icon:"♡"},{x:285,y:110,icon:"⬆"}].map((b,i) => (
        <g key={i}><circle cx={b.x} cy={b.y} r="18" fill={`hsl(${280+i*40},70%,20%)`} stroke={`hsl(${280+i*40},80%,60%)`} strokeWidth="1.5"/><text x={b.x} y={b.y+5} textAnchor="middle" fontSize="14" fill={`hsl(${280+i*40},80%,80%)`}>{b.icon}</text></g>
      ))}
    </svg>,
    // Blockchain — hexagons
    <svg key="bc" viewBox="0 0 400 200" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.85 }}>
      <defs><filter id="goldGlow"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
      {[60,140,220,300].map((cx,i) => {
        const cy = 100; const r = 35;
        const pts = Array.from({length:6},(_,j)=>`${cx+r*Math.cos(j*60*Math.PI/180)},${cy+r*Math.sin(j*60*Math.PI/180)}`).join(' ');
        return <g key={i} filter="url(#goldGlow)">
          <polygon points={pts} fill="#1a1000" stroke="#FFD700" strokeWidth="1.5" opacity="0.8"/>
          {i<3 && <line x1={cx+r} y1={cy} x2={cx+r+40} y2={cy} stroke="#FFD700" strokeWidth="1.5" opacity="0.7"/>}
          <circle cx={cx} cy={cy} r="8" fill="#FFD700" opacity="0.9">
            <animate attributeName="opacity" values="0.5;1;0.5" dur={`${2+i*0.4}s`} repeatCount="indefinite"/>
          </circle>
        </g>;
      })}
      <text x="200" y="175" textAnchor="middle" fontSize="18" fill="#FFD700" fontFamily="monospace" opacity="0.6">Ξ</text>
    </svg>,
    // DevOps — pipeline
    <svg key="dv" viewBox="0 0 400 200" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.85 }}>
      {[{x:20,label:"BUILD",c:"#22c55e"},{x:110,label:"TEST",c:"#3b82f6"},{x:200,label:"DEPLOY",c:"#f59e0b"},{x:290,label:"LIVE",c:"#00ff88"}].map((s,i) => (
        <g key={i}>
          <rect x={s.x} y="70" width="75" height="50" rx="6" fill="#0a0a0a" stroke={s.c} strokeWidth="1.5"/>
          <circle cx={s.x+37} cy="95" r="12" fill={s.c} opacity="0.3"/>
          <circle cx={s.x+37} cy="95" r="6" fill={s.c}>
            <animate attributeName="r" values="6;8;6" dur={`${1.5+i*0.3}s`} repeatCount="indefinite"/>
          </circle>
          {i<3 && <>
            <line x1={s.x+75} y1={95} x2={s.x+110} y2={95} stroke={s.c} strokeWidth="2"/>
            <polygon points={`${s.x+107},90 ${s.x+115},95 ${s.x+107},100`} fill={s.c}/>
          </>}
        </g>
      ))}
      <text x="350" y="45" textAnchor="middle" fontSize="22" fill="#00ff88" fontFamily="monospace">✓</text>
    </svg>,
    // Cloud — cloud architecture
    <svg key="cl" viewBox="0 0 400 200" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.85 }}>
      <defs><filter id="cloudGlow"><feGaussianBlur stdDeviation="2"/></filter></defs>
      <g opacity="0.9">
        <ellipse cx="200" cy="75" rx="70" ry="40" fill="#0a1828" stroke="#3b82f6" strokeWidth="1.5"/>
        <ellipse cx="170" cy="85" rx="40" ry="25" fill="#0a1828" stroke="#3b82f6" strokeWidth="1.5"/>
        <ellipse cx="230" cy="85" rx="40" ry="25" fill="#0a1828" stroke="#3b82f6" strokeWidth="1.5"/>
        <ellipse cx="200" cy="95" rx="70" ry="20" fill="#0a1828"/>
      </g>
      {[[200,120,"#3b82f6","●"],[100,160,"#10b981","▲"],[300,160,"#f59e0b","■"]].map(([x,y,c,s],i) => (
        <g key={i}>
          <line x1="200" y1="95" x2={x} y2={y} stroke={c} strokeWidth="1" strokeDasharray="4,3" opacity="0.7">
            <animate attributeName="strokeDashoffset" from="10" to="0" dur="1s" repeatCount="indefinite"/>
          </line>
          <circle cx={x} cy={y} r="15" fill="#0a1828" stroke={c} strokeWidth="1.5"/>
          <text x={x} y={y+5} textAnchor="middle" fontSize="12" fill={c}>{s}</text>
        </g>
      ))}
    </svg>
  ];
  return graphics[variant % graphics.length];
};

const TechFemaleGraphic = ({ variant = 0 }) => {
  const graphics = [
    // UX Designer — wireframe
    <svg key="ux" viewBox="0 0 400 200" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.85 }}>
      <rect x="100" y="20" width="200" height="140" rx="8" fill="none" stroke="#f472b6" strokeWidth="1.5"/>
      <rect x="100" y="20" width="200" height="25" rx="8" fill="#1a001a" stroke="#f472b6" strokeWidth="1.5"/>
      {[3].map(i => <circle key={i} cx={115+i*12} cy={32} r={4} fill={["#ff5f57","#febc2e","#28c840"][i-3] || "#f472b6"}/>)}
      {[60,85,110].map((y,i) => <rect key={i} x="115" y={y} width={50+i*40} height="8" rx="2" fill={`hsl(${310+i*20},60%,40%)`} opacity="0.7"/>)}
      <rect x="115" y="130" width="170" height="20" rx="4" fill="none" stroke="#f472b6" strokeWidth="1" opacity="0.5"/>
      <path d="M330,90 L360,75 L390,90 L360,105 Z" fill="none" stroke="#c084fc" strokeWidth="1.5" opacity="0.8"/>
      <path d="M360,75 L360,50" stroke="#c084fc" strokeWidth="1" strokeDasharray="3,3" opacity="0.6"/>
      <circle cx="360" cy="45" r="8" fill="#1a0033" stroke="#c084fc" strokeWidth="1.5"/>
      <path d="M355,45 L360,50 L365,40" fill="none" stroke="#c084fc" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>,
    // Backend — server
    <svg key="be" viewBox="0 0 400 200" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.85 }}>
      {[20,65,110].map((y,i) => (
        <g key={i}>
          <rect x="100" y={y} width="180" height="35" rx="4" fill="#001a0d" stroke="#00ff88" strokeWidth="1.5" opacity="0.9"/>
          {[0,1,2,3].map(j => <circle key={j} cx={115+j*15} cy={y+17} r="4" fill={j<3 ? "#00ff88" : "#ff3b30"} opacity="0.8">
            <animate attributeName="opacity" values="0.3;1;0.3" dur={`${1+j*0.2}s`} begin={`${i*0.5}s`} repeatCount="indefinite"/>
          </circle>)}
          <rect x="260" y={y+8} width="15" height="18" rx="2" fill="#00ff88" opacity="0.5"/>
        </g>
      ))}
      <g opacity="0.6">
        {[155,165,175].map((x,i) => <line key={i} x1={x} y1="155" x2={x} y2="175" stroke="#00ff88" strokeWidth="1"/>)}
        <rect x="145" y="175" width="90" height="15" rx="3" fill="none" stroke="#00ff88" strokeWidth="1"/>
      </g>
    </svg>,
    // AI Research — brain
    <svg key="air" viewBox="0 0 400 200" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.85 }}>
      <path d="M200,30 Q230,25 245,45 Q265,40 270,60 Q285,65 280,85 Q290,100 275,115 Q275,135 255,140 Q250,160 230,155 Q215,165 200,160 Q185,165 170,155 Q150,160 145,140 Q125,135 125,115 Q110,100 120,85 Q115,65 130,60 Q135,40 155,45 Q170,25 200,30 Z" fill="none" stroke="#a855f7" strokeWidth="1.5" opacity="0.8"/>
      {[[165,80],[200,70],[235,80],[175,105],[200,95],[225,105],[180,130],[200,125],[220,130]].map(([cx,cy],i) => (
        <circle key={i} cx={cx} cy={cy} r="5" fill="#a855f7" opacity="0.8">
          <animate attributeName="r" values="5;7;5" dur={`${2+i*0.2}s`} repeatCount="indefinite"/>
        </circle>
      ))}
      {[[165,80,200,70],[200,70,235,80],[175,105,165,80],[200,95,200,70],[225,105,235,80],[175,105,200,95],[225,105,200,95],[180,130,175,105],[220,130,225,105],[200,125,200,95]].map(([x1,y1,x2,y2],i) => (
        <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#a855f7" strokeWidth="0.8" opacity="0.4"/>
      ))}
    </svg>,
    // Product Manager — roadmap
    <svg key="pm" viewBox="0 0 400 200" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.85 }}>
      <line x1="40" y1="100" x2="360" y2="100" stroke="#3b82f6" strokeWidth="2"/>
      {[{x:80,label:"Q1",c:"#22c55e"},{x:160,label:"Q2",c:"#3b82f6"},{x:240,label:"Q3",c:"#f59e0b"},{x:320,label:"Q4",c:"#ef4444"}].map((m,i) => (
        <g key={i}>
          <circle cx={m.x} cy={100} r="12" fill="#050510" stroke={m.c} strokeWidth="2"/>
          <circle cx={m.x} cy={100} r="5" fill={m.c}/>
          {i%2===0 ? <rect x={m.x-30} y="50" width="60" height="30" rx="4" fill="#050510" stroke={m.c} strokeWidth="1" opacity="0.8"/> :
            <rect x={m.x-30} y="120" width="60" height="30" rx="4" fill="#050510" stroke={m.c} strokeWidth="1" opacity="0.8"/>}
        </g>
      ))}
      <text x="200" y="18" textAnchor="middle" fontSize="11" fill="#94a3b8" fontFamily="monospace">PRODUCT ROADMAP 2025</text>
    </svg>,
    // Data Analyst — dashboard
    <svg key="da" viewBox="0 0 400 200" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.85 }}>
      <rect x="30" y="20" width="155" height="80" rx="6" fill="#0a0a1a" stroke="#4a90d9" strokeWidth="1" opacity="0.8"/>
      <rect x="215" y="20" width="155" height="80" rx="6" fill="#0a0a1a" stroke="#4a90d9" strokeWidth="1" opacity="0.8"/>
      <rect x="30" y="115" width="340" height="65" rx="6" fill="#0a0a1a" stroke="#4a90d9" strokeWidth="1" opacity="0.8"/>
      {[0,1,2,3,4].map(i => <rect key={i} x={44+i*28} y={60} width="20" height={30+i*10} rx="2" fill={`hsl(${200+i*20},70%,50%)`} opacity="0.7"/>)}
      <circle cx="292" cy="60" r="28" fill="none" stroke="#ff6b35" strokeWidth="12" strokeDasharray={`${60+Math.random()*40} 100`} opacity="0.8"/>
      <circle cx="292" cy="60" r="28" fill="none" stroke="#4a90d9" strokeWidth="12" strokeDasharray={`${30} 100`} strokeDashoffset="-60" opacity="0.6"/>
      <polyline points="44,150 88,140 132,143 176,130 220,125 264,115 308,120 352,105" fill="none" stroke="#ff6b35" strokeWidth="2"/>
    </svg>,
    // Cyber Female — globe
    <svg key="cf" viewBox="0 0 400 200" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.85 }}>
      <circle cx="200" cy="100" r="70" fill="none" stroke="#ff3b30" strokeWidth="1.5" opacity="0.8"/>
      <ellipse cx="200" cy="100" rx="70" ry="35" fill="none" stroke="#ff3b30" strokeWidth="0.8" opacity="0.5"/>
      <ellipse cx="200" cy="100" rx="35" ry="70" fill="none" stroke="#ff3b30" strokeWidth="0.8" opacity="0.5"/>
      <line x1="130" y1="100" x2="270" y2="100" stroke="#ff3b30" strokeWidth="0.8" opacity="0.5"/>
      <line x1="200" y1="30" x2="200" y2="170" stroke="#ff3b30" strokeWidth="0.8" opacity="0.5"/>
      {[[160,65],[250,80],[180,130],[230,110],[200,70]].map(([cx,cy],i) => (
        <g key={i}>
          <circle cx={cx} cy={cy} r="5" fill="#ff3b30" opacity="0.9">
            <animate attributeName="r" values="5;9;5" dur={`${1.5+i*0.3}s`} repeatCount="indefinite"/>
            <animate attributeName="opacity" values="1;0.3;1" dur={`${1.5+i*0.3}s`} repeatCount="indefinite"/>
          </circle>
        </g>
      ))}
    </svg>,
    // Frontend Dev — browser
    <svg key="fe" viewBox="0 0 400 200" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.85 }}>
      <rect x="50" y="25" width="300" height="155" rx="8" fill="#0d0020" stroke="#7c3aed" strokeWidth="1.5"/>
      <rect x="50" y="25" width="300" height="30" rx="8" fill="#1a0040" stroke="#7c3aed" strokeWidth="1.5"/>
      {[{cx:70,c:"#ff5f57"},{cx:90,c:"#febc2e"},{cx:110,c:"#28c840"}].map((b,i) => <circle key={i} cx={b.cx} cy={40} r="6" fill={b.c}/>)}
      <rect x="130" y="32" width="160" height="16" rx="8" fill="#0d0020" stroke="#7c3aed" strokeWidth="1"/>
      <rect x="65" y="70" width="120" height="90" rx="4" fill="#1a0040" stroke="#a855f7" strokeWidth="1" opacity="0.8"/>
      <rect x="200" y="70" width="135" height="40" rx="4" fill="#1a0040" stroke="#a855f7" strokeWidth="1" opacity="0.8"/>
      <rect x="200" y="120" width="135" height="40" rx="4" fill="#1a0040" stroke="#a855f7" strokeWidth="1" opacity="0.8"/>
      {[["<div>",70,85],["  <h1>",70,100],["  </h1>",70,115],["</div>",70,130]].map(([t,x,y],i) => (
        <text key={i} x={x} y={y} fontSize="9" fill={`hsl(${270+i*20},70%,70%)`} fontFamily="monospace">{t}</text>
      ))}
    </svg>,
    // Cloud Female — constellation
    <svg key="clf" viewBox="0 0 400 200" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.85 }}>
      {[[200,40],[120,90],[280,90],[80,150],[160,150],[240,150],[320,150]].map(([cx,cy],i) => (
        <g key={i}>
          <circle cx={cx} cy={cy} r={i===0?12:8} fill="#0a1828" stroke="#3b82f6" strokeWidth="1.5"/>
          <circle cx={cx} cy={cy} r={i===0?6:4} fill="#3b82f6" opacity="0.8">
            <animate attributeName="opacity" values="0.4;1;0.4" dur={`${2+i*0.3}s`} repeatCount="indefinite"/>
          </circle>
        </g>
      ))}
      {[[200,40,120,90],[200,40,280,90],[120,90,80,150],[120,90,160,150],[280,90,240,150],[280,90,320,150],[80,150,160,150]].map(([x1,y1,x2,y2],i) => (
        <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#3b82f6" strokeWidth="1" strokeDasharray="4,3" opacity="0.5">
          <animate attributeName="strokeDashoffset" from="7" to="0" dur="1s" repeatCount="indefinite"/>
        </line>
      ))}
    </svg>
  ];
  return graphics[variant % graphics.length];
};

const NonTechMaleGraphic = ({ variant = 0 }) => {
  const graphics = [
    // Fitness — dumbbell
    <svg key="fit" viewBox="0 0 400 200" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.85 }}>
      <defs><filter id="fireGlow"><feGaussianBlur stdDeviation="4"/></filter></defs>
      <g transform="translate(100,90)">
        {[-60,-30,30,60].map((x,i) => <rect key={i} x={x-12} y="-25" width="24" height="50" rx="4" fill="#1a0800" stroke="#FF8C00" strokeWidth="2"/>)}
        <rect x="-60" y="-10" width="120" height="20" rx="5" fill="#1a0800" stroke="#FF8C00" strokeWidth="2"/>
      </g>
      {[0,1,2].map(i => <path key={i} d={`M${160+i*30},140 Q${175+i*30},120 ${160+i*30},100`} fill="none" stroke={`hsl(${20+i*15},100%,55%)`} strokeWidth="3" opacity="0.6" filter="url(#fireGlow)">
        <animateTransform attributeName="transform" type="translate" values="0,5;0,-5;0,5" dur={`${1+i*0.2}s`} repeatCount="indefinite"/>
      </path>)}
      <path d="M50,130 L200,80 L350,130" fill="none" stroke="#FF8C00" strokeWidth="1" strokeDasharray="3,3" opacity="0.4"/>
      {[1,2,3,4,5].map(i => <path key={i} d={`M${50+i*50},180 L${50+i*50},100 L${50+i*50+10},110`} fill="none" stroke="#FF8C00" strokeWidth="0.5" opacity="0.3"/>)}
    </svg>,
    // Chef — crossed utensils
    <svg key="chef" viewBox="0 0 400 200" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.85 }}>
      <circle cx="200" cy="90" r="60" fill="#1a0800" stroke="#FFA500" strokeWidth="2" opacity="0.8"/>
      <path d="M165,30 L175,90 L165,90 L175,90 L165,150" fill="none" stroke="#FFA500" strokeWidth="3" strokeLinecap="round"/>
      <path d="M235,30 Q250,60 240,90 L235,150" fill="none" stroke="#FFA500" strokeWidth="3" strokeLinecap="round"/>
      <ellipse cx="235" cy="40" rx="10" ry="15" fill="#1a0800" stroke="#FFA500" strokeWidth="1.5"/>
      <g opacity="0.6" stroke="#FFA500" strokeWidth="1" fill="none">
        {[[120,55],[280,55],[110,100],[290,100],[130,145],[270,145]].map(([cx,cy],i) => <circle key={i} cx={cx} cy={cy} r={4+i%2*2}/>)}
      </g>
      <path d="M200,150 Q200,170 200,180" stroke="#FFA500" strokeWidth="2" strokeDasharray="4,4" opacity="0.4"/>
    </svg>,
    // Real Estate — house
    <svg key="re" viewBox="0 0 400 200" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.85 }}>
      <path d="M200,30 L280,90 L280,170 L120,170 L120,90 Z" fill="#1a1200" stroke="#B8860B" strokeWidth="2"/>
      <path d="M185,170 L185,130 L215,130 L215,170 Z" fill="#0d0900" stroke="#B8860B" strokeWidth="1.5"/>
      {[[135,110,35,35],[235,110,35,35]].map(([x,y,w,h],i) => <rect key={i} x={x} y={y} width={w} height={h} fill="#0d0900" stroke="#B8860B" strokeWidth="1.5"/>)}
      <path d="M110,95 L200,25 L290,95" fill="none" stroke="#B8860B" strokeWidth="2"/>
      <path d="M165,25 L165,10 L195,10" fill="none" stroke="#B8860B" strokeWidth="1.5" strokeLinecap="round"/>
      <circle cx="195" cy="10" r="4" fill="#B8860B"/>
      {[0,1,2,3,4].map(i => <circle key={i} cx={200+Math.cos(i*72*Math.PI/180)*90} cy={100+Math.sin(i*72*Math.PI/180)*70} r="3" fill="#FFD700" opacity="0.5"/>)}
    </svg>,
    // Motivational Speaker — microphone
    <svg key="ms" viewBox="0 0 400 200" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.85 }}>
      <defs><radialGradient id="spotlight"><stop offset="0%" stopColor="#FFD700" stopOpacity="0.3"/><stop offset="100%" stopColor="transparent"/></radialGradient></defs>
      <ellipse cx="200" cy="100" rx="100" ry="80" fill="url(#spotlight)"/>
      <rect x="188" y="50" width="24" height="60" rx="12" fill="#1a0800" stroke="#FFD700" strokeWidth="2"/>
      <path d="M175,90 Q175,120 200,130 Q225,120 225,90" fill="none" stroke="#FFD700" strokeWidth="2"/>
      <line x1="200" y1="130" x2="200" y2="160" stroke="#FFD700" strokeWidth="2"/>
      <line x1="170" y1="160" x2="230" y2="160" stroke="#FFD700" strokeWidth="2"/>
      {[1,2,3].map(i => <ellipse key={i} cx="200" cy="100" rx={50+i*30} ry={40+i*25} fill="none" stroke="#FFD700" strokeWidth="0.5" strokeDasharray="6,4" opacity={0.4-i*0.1}>
        <animate attributeName="rx" values={`${50+i*30};${55+i*30};${50+i*30}`} dur={`${2+i*0.5}s`} repeatCount="indefinite"/>
      </ellipse>)}
      {[0,30,60,90,120,150,180,210,240,270,300,330].map((a,i) => <line key={i} x1="200" y1="100" x2={200+Math.cos(a*Math.PI/180)*130} y2={100+Math.sin(a*Math.PI/180)*100} stroke="#FFD700" strokeWidth="0.5" opacity="0.15"/>)}
    </svg>,
    // Financial Advisor — chart
    <svg key="fa" viewBox="0 0 400 200" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.85 }}>
      <rect x="40" y="30" width="320" height="140" rx="8" fill="#01060e" stroke="#FFD700" strokeWidth="1" opacity="0.8"/>
      <line x1="60" y1="160" x2="340" y2="160" stroke="#1e3a5f" strokeWidth="1"/>
      <line x1="60" y1="50" x2="60" y2="160" stroke="#1e3a5f" strokeWidth="1"/>
      <polyline points="60,150 100,130 140,135 180,110 220,90 260,60 300,45 340,30" fill="none" stroke="#FFD700" strokeWidth="2.5">
        <animate attributeName="strokeDashoffset" from="400" to="0" dur="3s" fill="freeze"/>
      </polyline>
      <polyline points="60,150 100,130 140,135 180,110 220,90 260,60 300,45 340,30" fill="#FFD700" fillOpacity="0.1" stroke="none"/>
      {[[100,130],[180,110],[260,60],[340,30]].map(([x,y],i) => <circle key={i} cx={x} cy={y} r="5" fill="#FFD700"><animate attributeName="r" values="5;7;5" dur={`${1.5+i*0.3}s`} repeatCount="indefinite"/></circle>)}
    </svg>,
    // Photographer — aperture
    <svg key="ph" viewBox="0 0 400 200" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.85 }}>
      <circle cx="200" cy="100" r="75" fill="none" stroke="#888" strokeWidth="2"/>
      <circle cx="200" cy="100" r="55" fill="none" stroke="#aaa" strokeWidth="1.5"/>
      <circle cx="200" cy="100" r="30" fill="#111" stroke="#fff" strokeWidth="1.5"/>
      {Array.from({length:6},(_,i) => {
        const a = i*60*Math.PI/180; const a2 = (i*60+40)*Math.PI/180;
        const r1=30,r2=55;
        return <path key={i} d={`M${200+r1*Math.cos(a)},${100+r1*Math.sin(a)} L${200+r2*Math.cos(a)},${100+r2*Math.sin(a)} L${200+r2*Math.cos(a2)},${100+r2*Math.sin(a2)} Z`} fill="#222" stroke="#ccc" strokeWidth="1" opacity="0.8"/>;
      })}
      {[95,80,65].map((r,i) => <circle key={i} cx="200" cy="100" r={r} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1"/>)}
    </svg>,
    // Teacher — graduation cap + atoms
    <svg key="tc" viewBox="0 0 400 200" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.85 }}>
      <path d="M200,40 L270,70 L200,100 L130,70 Z" fill="#0a1000" stroke="#2d5a27" strokeWidth="2"/>
      <rect x="180" y="100" width="40" height="60" rx="2" fill="#0a1000" stroke="#2d5a27" strokeWidth="1.5"/>
      <path d="M180,160 Q200,170 220,160" fill="none" stroke="#2d5a27" strokeWidth="2"/>
      <line x1="270" y1="70" x2="270" y2="100" stroke="#2d5a27" strokeWidth="2"/>
      <circle cx="270" cy="108" r="8" fill="none" stroke="#2d5a27" strokeWidth="2"/>
      {[0,60,120,180,240,300].map((a,i) => {
        const r=75; const rad=a*Math.PI/180;
        return <ellipse key={i} cx="80" cy="100" rx={r} ry="25" fill="none" stroke={`hsl(${120+i*20},60%,40%)`} strokeWidth="1" opacity="0.6" style={{transform:`rotate(${a}deg)`,transformOrigin:"80px 100px"}}/>;
      })}
      <circle cx="80" cy="100" r="8" fill="#2d5a27"/>
    </svg>,
    // Fashion Designer — silhouette
    <svg key="fd" viewBox="0 0 400 200" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.85 }}>
      <path d="M200,30 L215,50 L230,45 L225,70 L240,90 L220,95 L220,170 L180,170 L180,95 L160,90 L175,70 L170,45 L185,50 Z" fill="#111" stroke="#888" strokeWidth="1.5"/>
      {[["M185,50 Q200,60 215,50","#ddd"],["M160,90 Q175,85 180,95 Q200,100 220,95 Q225,85 240,90","#ccc"]].map(([d,s],i) => <path key={i} d={d} fill="none" stroke={s} strokeWidth="1"/>)}
      <rect x="40" y="60" width="80" height="100" rx="4" fill="#0a0a0a" stroke="#444" strokeWidth="1" opacity="0.8"/>
      {[75,95,115,135].map((y,i) => <line key={i} x1="50" y1={y} x2={50+40+i*10} y2={y} stroke="#333" strokeWidth="8" strokeLinecap="round"/>)}
      <circle cx="80" cy="55" r="6" fill="none" stroke="#888" strokeWidth="1"/>
      <line x1="80" y1="42" x2="80" y2="50" stroke="#888" strokeWidth="2"/>
      <path d="M300,30 Q320,50 310,70 Q320,90 300,110 Q280,130 290,150 Q310,165 330,150" fill="none" stroke="#666" strokeWidth="1.5" strokeDasharray="3,3"/>
    </svg>
  ];
  return graphics[variant % graphics.length];
};

const NonTechFemaleGraphic = ({ variant = 0 }) => {
  const graphics = [
    // Life Coach — lotus
    <svg key="lc" viewBox="0 0 400 200" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.85 }}>
      {[0,60,120,180,240,300].map((a,i) => {
        const rad=a*Math.PI/180; const cx=200+Math.cos(rad)*50; const cy=120+Math.sin(rad)*40;
        return <ellipse key={i} cx={cx} cy={cy} rx="25" ry="40" fill={`hsla(${320+i*10},60%,70%,0.3)`} stroke={`hsl(${320+i*10},60%,70%)`} strokeWidth="1" style={{transform:`rotate(${a}deg)`,transformOrigin:`${cx}px ${cy}px`}}/>;
      })}
      <circle cx="200" cy="120" r="20" fill="#ffd6e0" opacity="0.8"/>
      <path d="M200,80 Q200,60 200,40" stroke="#f9a8d4" strokeWidth="1.5" strokeDasharray="3,3"/>
      {[0,45,90,135,180,225,270,315].map((a,i) => {
        const r=80; const rad=a*Math.PI/180;
        return <line key={i} x1="200" y1="120" x2={200+r*Math.cos(rad)} y2={120+r*Math.sin(rad)} stroke="#f9a8d4" strokeWidth="0.5" opacity="0.3"/>;
      })}
    </svg>,
    // Marketing — megaphone
    <svg key="mkt" viewBox="0 0 400 200" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.85 }}>
      <path d="M100,80 L200,60 L200,140 L100,120 Z" fill="#1a0010" stroke="#ec4899" strokeWidth="2"/>
      <rect x="70" y="80" width="35" height="40" rx="4" fill="#1a0010" stroke="#ec4899" strokeWidth="1.5"/>
      <circle cx="220" cy="100" r="25" fill="none" stroke="#ec4899" strokeWidth="2"/>
      {[1,2,3].map(i => <path key={i} d={`M${235+i*15},85 Q${250+i*15},100 ${235+i*15},115`} fill="none" stroke="#ec4899" strokeWidth="2" opacity={0.8-i*0.2}/>)}
      <line x1="87" y1="120" x2="100" y2="150" stroke="#ec4899" strokeWidth="2"/>
      <line x1="100" y1="150" x2="120" y2="150" stroke="#ec4899" strokeWidth="2"/>
      {[["↑",300,50,"#22c55e"],["♡",340,90,"#ec4899"],["★",310,130,"#f59e0b"]].map(([sym,x,y,c],i) => (
        <text key={i} x={x} y={y} fontSize="20" fill={c} opacity="0.8" style={{animation:`float ${2+i*0.4}s ease-in-out ${i*0.3}s infinite alternate`}}>{sym}</text>
      ))}
      <style>{`@keyframes float { 0%{transform:translateY(0)} 100%{transform:translateY(-10px)} }`}</style>
    </svg>,
    // Interior Designer — room plan
    <svg key="id" viewBox="0 0 400 200" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.85 }}>
      <rect x="60" y="30" width="280" height="150" rx="2" fill="none" stroke="#d4a574" strokeWidth="2"/>
      <rect x="60" y="30" width="130" height="80" rx="2" fill="#0a0800" stroke="#d4a574" strokeWidth="1.5"/>
      <rect x="190" y="30" width="150" height="80" rx="2" fill="#0a0800" stroke="#d4a574" strokeWidth="1.5"/>
      <rect x="60" y="110" width="280" height="70" rx="2" fill="#0a0800" stroke="#d4a574" strokeWidth="1.5"/>
      <rect x="80" y="50" width="50" height="40" rx="3" fill="#1a1000" stroke="#d4a574" strokeWidth="1"/>
      <circle cx="265" cy="70" r="25" fill="#1a1000" stroke="#d4a574" strokeWidth="1"/>
      <rect x="80" y="125" width="120" height="30" rx="3" fill="#1a1000" stroke="#d4a574" strokeWidth="1"/>
      <rect x="80" y="130" width="35" height="20" rx="2" fill="#251500" stroke="#d4a574" strokeWidth="0.8"/>
      {["■","■","■","■"].map((s,i) => <text key={i} x={118+i*30} y={143} fontSize="14" fill="#d4a574" opacity="0.5">{s}</text>)}
    </svg>,
    // Author — book and quill
    <svg key="auth" viewBox="0 0 400 200" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.85 }}>
      <rect x="100" y="40" width="90" height="130" rx="4" fill="#1a0010" stroke="#8B0040" strokeWidth="2"/>
      <line x1="145" y1="40" x2="145" y2="170" stroke="#8B0040" strokeWidth="3"/>
      {[60,80,100,120,140].map((y,i) => <line key={i} x1="155" y1={y} x2="180" y2={y} stroke="#8B0040" strokeWidth="1" opacity="0.5"/>)}
      <rect x="200" y="40" width="90" height="130" rx="4" fill="#1a0010" stroke="#8B0040" strokeWidth="2"/>
      {[55,75,95,115,135,155].map((y,i) => <line key={i} x1="210" y1={y} x2="280" y2={y} stroke="#8B0040" strokeWidth="1" opacity="0.4"/>)}
      <path d="M310,30 Q340,50 330,80 L310,180 L305,80 Q295,50 310,30 Z" fill="#d4a044" opacity="0.9"/>
      <path d="M308,180 Q315,160 305,145 L310,180 Z" fill="#c8922a"/>
      <line x1="310" y1="180" x2="250" y2="185" stroke="#d4a044" strokeWidth="1.5"/>
      <path d="M250,185 Q260,170 270,155" fill="none" stroke="#d4a044" strokeWidth="1"/>
    </svg>,
    // Yoga — pose
    <svg key="yg" viewBox="0 0 400 200" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.85 }}>
      <circle cx="200" cy="40" r="15" fill="none" stroke="#FF8C42" strokeWidth="2"/>
      <path d="M200,55 L200,110" stroke="#FF8C42" strokeWidth="2.5" strokeLinecap="round"/>
      <path d="M200,75 L160,60" stroke="#FF8C42" strokeWidth="2" strokeLinecap="round"/>
      <path d="M200,75 L250,65" stroke="#FF8C42" strokeWidth="2" strokeLinecap="round"/>
      <path d="M200,110 L170,145 L155,170" stroke="#FF8C42" strokeWidth="2" strokeLinecap="round"/>
      <path d="M200,110 L235,145 L255,170" stroke="#FF8C42" strokeWidth="2" strokeLinecap="round"/>
      {[0,60,120,180,240,300].map((a,i) => {
        const r=80; const rad=a*Math.PI/180;
        return <ellipse key={i} cx="200" cy="110" rx={r} ry="35" fill="none" stroke={`hsl(${25+i*15},80%,55%)`} strokeWidth="0.8" opacity="0.4" style={{transform:`rotate(${a}deg)`,transformOrigin:"200px 110px"}}/>;
      })}
      {[0,45,90,135,180,225,270,315].map((a,i) => {
        const r=120; const rad=a*Math.PI/180; const x=200+r*Math.cos(rad); const y=110+r*Math.sin(rad)*0.6;
        return <circle key={i} cx={x} cy={y} r="3" fill="#FF8C42" opacity="0.4"/>;
      })}
    </svg>,
    // Fashion Blogger — hanger
    <svg key="fb" viewBox="0 0 400 200" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.85 }}>
      <circle cx="200" cy="30" r="8" fill="none" stroke="#f4a261" strokeWidth="2"/>
      <path d="M200,38 L200,50 Q200,55 210,60 L270,90 L130,90 Q140,55 190,50 L200,38" fill="none" stroke="#f4a261" strokeWidth="2"/>
      <path d="M130,90 L130,150 Q130,160 140,160 L260,160 Q270,160 270,150 L270,90" fill="#1a0800" stroke="#f4a261" strokeWidth="1.5"/>
      {[["#ff006e",100,115],["#ffe100",200,115],["#00bfff",300,115]].map(([c,x,y],i) => (
        <g key={i}>
          <circle cx={x} cy={40} r="6" fill={c} opacity="0.8"/>
          <rect x={x-15} y={50} width="30" height="90" rx="4" fill={c} opacity="0.25" stroke={c} strokeWidth="1"/>
        </g>
      ))}
      {["#","♡","★"].map((s,i) => <text key={i} x={360} y={60+i*40} fontSize="18" fill={["#ff006e","#f4a261","#ffe100"][i]} opacity="0.7">{s}</text>)}
    </svg>,
    // Nutritionist — fruit bowl
    <svg key="nt" viewBox="0 0 400 200" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.85 }}>
      <ellipse cx="200" cy="155" rx="90" ry="20" fill="#001a00" stroke="#22c55e" strokeWidth="1.5"/>
      <path d="M110,155 Q110,110 200,105 Q290,110 290,155" fill="#001a00" stroke="#22c55e" strokeWidth="1.5"/>
      <circle cx="170" cy="130" r="22" fill="#cc2200" stroke="#991100" strokeWidth="1.5" opacity="0.9"/>
      <circle cx="230" cy="125" r="18" fill="#ff8800" stroke="#cc6600" strokeWidth="1.5" opacity="0.9"/>
      <circle cx="200" cy="120" r="16" fill="#22c55e" stroke="#16a34a" strokeWidth="1.5" opacity="0.9"/>
      <circle cx="155" cy="118" r="12" fill="#8b5cf6" stroke="#7c3aed" strokeWidth="1.5" opacity="0.9"/>
      <circle cx="248" cy="140" r="14" fill="#fbbf24" stroke="#d97706" strokeWidth="1.5" opacity="0.9"/>
      {[["170","108"],["200","104"],["230","107"]].map(([cx,cy],i) => <path key={i} d={`M${cx},${cy} Q${Number(cx)+5},${Number(cy)-15} ${Number(cx)+3},${Number(cy)-25}`} fill="none" stroke="#16a34a" strokeWidth="1.5"/>)}
    </svg>,
    // Event Planner — celebration
    <svg key="ep" viewBox="0 0 400 200" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.85 }}>
      <path d="M190,100 L195,60 L210,100" fill="#1a1200" stroke="#FFD700" strokeWidth="1.5"/>
      <ellipse cx="200" cy="60" rx="10" ry="15" fill="#1a1200" stroke="#FFD700" strokeWidth="1.5"/>
      <path d="M200,45 L200,30" stroke="#FFD700" strokeWidth="2"/>
      <ellipse cx="200" cy="28" rx="5" ry="4" fill="#FFD700" opacity="0.8">
        <animate attributeName="rx" values="5;8;5" dur="1.5s" repeatCount="indefinite"/>
        <animate attributeName="opacity" values="0.8;1;0.8" dur="1.5s" repeatCount="indefinite"/>
      </ellipse>
      {Array.from({length:20},(_,i) => {
        const x=50+Math.random()*300; const y=20+Math.random()*160;
        const c=`hsl(${Math.random()*360},80%,60%)`;
        return <rect key={i} x={x} y={y} width="4" height="8" fill={c} opacity="0.7" style={{transform:`rotate(${Math.random()*360}deg)`,transformOrigin:`${x}px ${y}px`,animation:`confettiFall ${2+Math.random()*2}s ease-in ${Math.random()*2}s infinite`}}/>;
      })}
      <path d="M150,170 Q175,165 200,170 Q225,175 250,170" fill="none" stroke="#FFD700" strokeWidth="1.5" opacity="0.6"/>
      <style>{`@keyframes confettiFall { 0%{transform:translateY(-10px) rotate(0deg);opacity:0} 50%{opacity:1} 100%{transform:translateY(20px) rotate(360deg);opacity:0} }`}</style>
    </svg>
  ];
  return graphics[variant % graphics.length];
};

// ============================================================
// BANNER DATA
// ============================================================

const backgrounds = {
  "Liquid Ether": (props) => <LiquidEther {...props}/>,
  "Prism": (props) => <Prism {...props}/>,
  "Dark Veil": () => <DarkVeil/>,
  "Light Pillar": (props) => <LightPillar {...props}/>,
  "Silk": (props) => <Silk {...props}/>,
  "Floating Lines": (props) => <FloatingLines {...props}/>,
  "Light Rays": (props) => <LightRays {...props}/>,
  "Pixel Blast": (props) => <PixelBlast {...props}/>,
  "Color Bends": () => <ColorBends/>,
  "Aurora": () => <Aurora/>,
  "Plasma": () => <Plasma/>,
  "Particles": (props) => <Particles {...props}/>,
  "Gradient Blinds": (props) => <GradientBlinds {...props}/>,
  "Grainient": (props) => <Grainient {...props}/>,
  "Grid Scan": () => <GridScan/>,
  "Beams": (props) => <Beams {...props}/>,
  "Pixel Snow": (props) => <PixelSnow {...props}/>,
  "Lightning": () => <Lightning/>,
  "Prismatic Burst": () => <PrismaticBurst/>,
  "Galaxy": () => <Galaxy/>,
  "Dither": (props) => <Dither {...props}/>,
  "Faulty Terminal": () => <FaultyTerminal/>,
  "Ripple Grid": () => <RippleGrid/>,
  "Dot Grid": (props) => <DotGrid {...props}/>,
  "Threads": (props) => <Threads {...props}/>,
  "Hyperspeed": (props) => <Hyperspeed {...props}/>,
  "Iridescence": () => <Iridescence/>,
  "Waves": (props) => <Waves {...props}/>,
  "Grid Distortion": () => <GridDistortion/>,
  "Ballpit": (props) => <Ballpit {...props}/>,
  "Orb": (props) => <Orb {...props}/>,
  "Letter Glitch": () => <LetterGlitch/>,
  "Grid Motion": () => <GridMotion/>,
  "Squares": (props) => <Squares {...props}/>,
  "Liquid Chrome": () => <LiquidChrome/>,
  "Balatro": () => <Balatro/>
};

const bgNames = Object.keys(backgrounds);

const bannerData = [
  // TECH MALE — 8
  { id:1, cat:"Tech", gender:"Male", title:"Full-Stack Dev", bg:"Dark Veil", graphic:<TechMaleGraphic variant={0}/>, badge:"💻", accent:"#00d4ff" },
  { id:2, cat:"Tech", gender:"Male", title:"AI/ML Engineer", bg:"Aurora", graphic:<TechMaleGraphic variant={1}/>, badge:"🧠", accent:"#a855f7" },
  { id:3, cat:"Tech", gender:"Male", title:"Cybersecurity", bg:"Faulty Terminal", graphic:<TechMaleGraphic variant={2}/>, badge:"🔐", accent:"#ff3b30" },
  { id:4, cat:"Tech", gender:"Male", title:"Data Scientist", bg:"Grid Scan", graphic:<TechMaleGraphic variant={3}/>, badge:"📊", accent:"#4a90d9" },
  { id:5, cat:"Tech", gender:"Male", title:"Mobile Dev", bg:"Silk", graphic:<TechMaleGraphic variant={4}/>, badge:"📱", accent:"#e879f9" },
  { id:6, cat:"Tech", gender:"Male", title:"Blockchain Dev", bg:"Balatro", graphic:<TechMaleGraphic variant={5}/>, badge:"⛓", accent:"#FFD700" },
  { id:7, cat:"Tech", gender:"Male", title:"DevOps Engineer", bg:"Grid Motion", graphic:<TechMaleGraphic variant={6}/>, badge:"⚙️", accent:"#22c55e" },
  { id:8, cat:"Tech", gender:"Male", title:"Cloud Architect", bg:"Beams", graphic:<TechMaleGraphic variant={7}/>, badge:"☁️", accent:"#3b82f6" },
  // TECH FEMALE — 8
  { id:9, cat:"Tech", gender:"Female", title:"UX/UI Designer", bg:"Gradient Blinds", graphic:<TechFemaleGraphic variant={0}/>, badge:"🎨", accent:"#f472b6" },
  { id:10, cat:"Tech", gender:"Female", title:"Backend Engineer", bg:"Floating Lines", graphic:<TechFemaleGraphic variant={1}/>, badge:"⚡", accent:"#00ff88" },
  { id:11, cat:"Tech", gender:"Female", title:"AI Researcher", bg:"Galaxy", graphic:<TechFemaleGraphic variant={2}/>, badge:"🔬", accent:"#a855f7" },
  { id:12, cat:"Tech", gender:"Female", title:"Product Manager", bg:"Dot Grid", graphic:<TechFemaleGraphic variant={3}/>, badge:"🗺", accent:"#3b82f6" },
  { id:13, cat:"Tech", gender:"Female", title:"Data Analyst", bg:"Waves", graphic:<TechFemaleGraphic variant={4}/>, badge:"📈", accent:"#ff6b35" },
  { id:14, cat:"Tech", gender:"Female", title:"Cyber Analyst", bg:"Ripple Grid", graphic:<TechFemaleGraphic variant={5}/>, badge:"🛡", accent:"#ff3b30" },
  { id:15, cat:"Tech", gender:"Female", title:"Frontend Dev", bg:"Prism", graphic:<TechFemaleGraphic variant={6}/>, badge:"🖥", accent:"#7c3aed" },
  { id:16, cat:"Tech", gender:"Female", title:"Cloud Engineer", bg:"Light Pillar", graphic:<TechFemaleGraphic variant={7}/>, badge:"🌤", accent:"#3b82f6" },
  // NON-TECH MALE — 8
  { id:17, cat:"Non-Tech", gender:"Male", title:"Fitness Coach", bg:"Plasma", graphic:<NonTechMaleGraphic variant={0}/>, badge:"💪", accent:"#FF8C00" },
  { id:18, cat:"Non-Tech", gender:"Male", title:"Executive Chef", bg:"Liquid Chrome", graphic:<NonTechMaleGraphic variant={1}/>, badge:"👨‍🍳", accent:"#FFA500" },
  { id:19, cat:"Non-Tech", gender:"Male", title:"Real Estate", bg:"Grainient", graphic:<NonTechMaleGraphic variant={2}/>, badge:"🏠", accent:"#B8860B" },
  { id:20, cat:"Non-Tech", gender:"Male", title:"Motivational Speaker", bg:"Light Rays", graphic:<NonTechMaleGraphic variant={3}/>, badge:"🎤", accent:"#FFD700" },
  { id:21, cat:"Non-Tech", gender:"Male", title:"Financial Advisor", bg:"Iridescence", graphic:<NonTechMaleGraphic variant={4}/>, badge:"💰", accent:"#FFD700" },
  { id:22, cat:"Non-Tech", gender:"Male", title:"Photographer", bg:"Dither", graphic:<NonTechMaleGraphic variant={5}/>, badge:"📷", accent:"#aaaaaa" },
  { id:23, cat:"Non-Tech", gender:"Male", title:"Teacher / Educator", bg:"Color Bends", graphic:<NonTechMaleGraphic variant={6}/>, badge:"🎓", accent:"#22c55e" },
  { id:24, cat:"Non-Tech", gender:"Male", title:"Fashion Designer", bg:"Threads", graphic:<NonTechMaleGraphic variant={7}/>, badge:"✂️", accent:"#888888" },
  // NON-TECH FEMALE — 8
  { id:25, cat:"Non-Tech", gender:"Female", title:"Life Coach", bg:"Orb", graphic:<NonTechFemaleGraphic variant={0}/>, badge:"🌸", accent:"#f9a8d4" },
  { id:26, cat:"Non-Tech", gender:"Female", title:"Marketing Manager", bg:"Hyperspeed", graphic:<NonTechFemaleGraphic variant={1}/>, badge:"📣", accent:"#ec4899" },
  { id:27, cat:"Non-Tech", gender:"Female", title:"Interior Designer", bg:"Squares", graphic:<NonTechFemaleGraphic variant={2}/>, badge:"🛋", accent:"#d4a574" },
  { id:28, cat:"Non-Tech", gender:"Female", title:"Author / Writer", bg:"Pixel Blast", graphic:<NonTechFemaleGraphic variant={3}/>, badge:"✍️", accent:"#8B0040" },
  { id:29, cat:"Non-Tech", gender:"Female", title:"Yoga Instructor", bg:"Liquid Ether", graphic:<NonTechFemaleGraphic variant={4}/>, badge:"🧘", accent:"#FF8C42" },
  { id:30, cat:"Non-Tech", gender:"Female", title:"Fashion Blogger", bg:"Prismatic Burst", graphic:<NonTechFemaleGraphic variant={5}/>, badge:"👗", accent:"#f4a261" },
  { id:31, cat:"Non-Tech", gender:"Female", title:"Nutritionist", bg:"Pixel Snow", graphic:<NonTechFemaleGraphic variant={6}/>, badge:"🥑", accent:"#22c55e" },
  { id:32, cat:"Non-Tech", gender:"Female", title:"Event Planner", bg:"Ballpit", graphic:<NonTechFemaleGraphic variant={7}/>, badge:"🎊", accent:"#FFD700" },
];

// ============================================================
// BANNER CARD COMPONENT
// ============================================================

const BannerCard = ({ banner }) => {
  const [hovered, setHovered] = useState(false);
  const BgComponent = backgrounds[banner.bg];
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: "relative", width: "100%", aspectRatio: "1200/628",
        borderRadius: 12, overflow: "hidden", cursor: "pointer",
        border: `1px solid ${banner.accent}33`,
        boxShadow: hovered ? `0 0 30px ${banner.accent}44, 0 8px 32px rgba(0,0,0,0.6)` : "0 4px 16px rgba(0,0,0,0.5)",
        transition: "box-shadow 0.3s ease, transform 0.3s ease",
        transform: hovered ? "scale(1.02)" : "scale(1)"
      }}
    >
      {/* Background */}
      <BgComponent />

      {/* Graphic Overlay */}
      <div style={{ position: "absolute", inset: 0 }}>
        {banner.graphic}
      </div>

      {/* Vignette */}
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.5) 100%)" }} />

      {/* Bottom accent line */}
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg, transparent, ${banner.accent}, transparent)` }} />

      {/* Top badge */}
      <div style={{
        position: "absolute", top: 12, right: 12,
        background: "rgba(0,0,0,0.6)", backdropFilter: "blur(8px)",
        border: `1px solid ${banner.accent}44`, borderRadius: 8,
        padding: "4px 10px", fontSize: 18
      }}>
        {banner.badge}
      </div>

      {/* Bottom label */}
      <div style={{
        position: "absolute", bottom: 14, left: 14,
        background: "rgba(0,0,0,0.65)", backdropFilter: "blur(10px)",
        border: `1px solid ${banner.accent}33`, borderRadius: 8,
        padding: "5px 12px"
      }}>
        <div style={{ fontSize: 11, color: banner.accent, fontFamily: "monospace", letterSpacing: "0.1em", opacity: 0.9 }}>
          {banner.cat.toUpperCase()} · {banner.gender.toUpperCase()}
        </div>
        <div style={{ fontSize: 13, color: "#ffffff", fontFamily: "'DM Sans', sans-serif", fontWeight: 600, marginTop: 1 }}>
          {banner.title}
        </div>
      </div>

      {/* BG name chip */}
      <div style={{
        position: "absolute", top: 12, left: 12,
        background: "rgba(0,0,0,0.5)", backdropFilter: "blur(8px)",
        border: `1px solid rgba(255,255,255,0.1)`, borderRadius: 6,
        padding: "3px 8px", fontSize: 10, color: "rgba(255,255,255,0.6)", fontFamily: "monospace"
      }}>
        {banner.bg}
      </div>
    </div>
  );
};

// ============================================================
// MAIN APP
// ============================================================

export default function BannerShowcase() {
  const [filter, setFilter] = useState("All");
  const [genderFilter, setGenderFilter] = useState("All");
  const [selectedBg, setSelectedBg] = useState("All");

  const cats = ["All", "Tech", "Non-Tech"];
  const genders = ["All", "Male", "Female"];

  const filtered = bannerData.filter(b =>
    (filter === "All" || b.cat === filter) &&
    (genderFilter === "All" || b.gender === genderFilter) &&
    (selectedBg === "All" || b.bg === selectedBg)
  );

  return (
    <div style={{ minHeight: "100vh", background: "#02020e", color: "#fff", fontFamily: "'DM Sans', sans-serif" }}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;600;700&family=Space+Mono&display=swap" rel="stylesheet"/>

      {/* Header */}
      <div style={{ position: "relative", padding: "60px 40px 40px", textAlign: "center", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 50% 0%, #7c3aed22 0%, transparent 70%)" }}/>
        <div style={{ position: "relative" }}>
          <div style={{ fontSize: 11, letterSpacing: "0.3em", color: "#7c3aed", fontFamily: "monospace", marginBottom: 12 }}>REACT BITS BANNER SHOWCASE</div>
          <h1 style={{ fontSize: "clamp(28px, 5vw, 52px)", fontWeight: 700, margin: 0, background: "linear-gradient(135deg, #fff 0%, #a78bfa 50%, #60a5fa 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            32 Professional Banner Designs
          </h1>
          <p style={{ color: "#64748b", fontSize: 15, marginTop: 10, fontFamily: "Space Mono, monospace" }}>
            {bannerData.length} banners · {bgNames.length} animated backgrounds · Graphics only, no text
          </p>
        </div>
      </div>

      {/* Filters */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, padding: "0 40px 32px", justifyContent: "center" }}>
        {/* Category */}
        <div style={{ display: "flex", gap: 4, background: "#0d0d1a", borderRadius: 10, padding: 4, border: "1px solid #1a1a2e" }}>
          {cats.map(c => (
            <button key={c} onClick={() => setFilter(c)} style={{
              padding: "6px 16px", borderRadius: 7, border: "none", cursor: "pointer", fontSize: 13, fontWeight: 600,
              background: filter === c ? "#7c3aed" : "transparent",
              color: filter === c ? "#fff" : "#64748b", transition: "all 0.2s"
            }}>{c}</button>
          ))}
        </div>
        {/* Gender */}
        <div style={{ display: "flex", gap: 4, background: "#0d0d1a", borderRadius: 10, padding: 4, border: "1px solid #1a1a2e" }}>
          {genders.map(g => (
            <button key={g} onClick={() => setGenderFilter(g)} style={{
              padding: "6px 16px", borderRadius: 7, border: "none", cursor: "pointer", fontSize: 13, fontWeight: 600,
              background: genderFilter === g ? "#2563eb" : "transparent",
              color: genderFilter === g ? "#fff" : "#64748b", transition: "all 0.2s"
            }}>{g}</button>
          ))}
        </div>
        {/* BG filter */}
        <select
          value={selectedBg}
          onChange={e => setSelectedBg(e.target.value)}
          style={{
            background: "#0d0d1a", color: "#94a3b8", border: "1px solid #1a1a2e",
            borderRadius: 10, padding: "6px 14px", fontSize: 13, cursor: "pointer", outline: "none"
          }}
        >
          <option value="All">All Backgrounds</option>
          {bgNames.map(n => <option key={n} value={n}>{n}</option>)}
        </select>
        <div style={{ padding: "6px 14px", background: "#0d0d1a", borderRadius: 10, border: "1px solid #1a1a2e", fontSize: 13, color: "#475569", display: "flex", alignItems: "center" }}>
          {filtered.length} banners
        </div>
      </div>

      {/* Stats row */}
      <div style={{ display: "flex", justifyContent: "center", gap: 24, padding: "0 40px 36px", flexWrap: "wrap" }}>
        {[["Tech Male","8","#00d4ff"],["Tech Female","8","#f472b6"],["Non-Tech Male","8","#FF8C00"],["Non-Tech Female","8","#f9a8d4"]].map(([label, count, color]) => (
          <div key={label} style={{ textAlign: "center", padding: "12px 20px", background: "#0d0d1a", borderRadius: 10, border: `1px solid ${color}22` }}>
            <div style={{ fontSize: 22, fontWeight: 700, color }}>{count}</div>
            <div style={{ fontSize: 11, color: "#475569", marginTop: 2 }}>{label}</div>
          </div>
        ))}
      </div>

      {/* Banner Grid */}
      <div style={{ padding: "0 32px 80px", display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 520px), 1fr))", gap: 24 }}>
        {filtered.map(banner => (
          <BannerCard key={banner.id} banner={banner} />
        ))}
      </div>

      {/* Footer */}
      <div style={{ textAlign: "center", padding: "20px 40px 40px", borderTop: "1px solid #0d0d1a" }}>
        <div style={{ fontSize: 12, color: "#1e293b", fontFamily: "monospace" }}>
          {bgNames.join(" · ")}
        </div>
      </div>
    </div>
  );
}
