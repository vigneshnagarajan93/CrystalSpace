# CINEMATIC MULTI-STAGE ROCKET HERO — Claude Code Agent Prompt
# ============================================================
# Drop this entire document into your Claude Code agent.
# It is a complete, self-contained build specification.

---

## MISSION BRIEF

Build a cinematic, scroll-driven 3D hero section for a website landing page. This should feel like a real space agency launch broadcast — not a game, not a toy. Every material, every light, every camera move should be deliberate and cinematic. When someone scrolls through this, they should feel something.

---

## STACK (no restrictions — use the best tools for the job)

| Layer | Tool |
|---|---|
| 3D Engine | **Three.js r160+** via importmap (esm.sh or jsdelivr) |
| Scroll Driver | **GSAP 3 + ScrollTrigger** via CDN |
| Post-Processing | **Three.js EffectComposer**, UnrealBloomPass, custom ShaderPass |
| Fonts | Google Fonts CDN |
| Output | Single self-contained `index.html` — zero external assets |
| Textures | All procedural via `CanvasTexture` or `ShaderMaterial` — no file loads |

---

## NARRATIVE SCROLL ARC (9× page-height scroll space)

The page is pinned during the entire experience. Scroll progress drives everything.

### SCENE 1 — 0%–12% : THE COCKPIT
Camera is slightly behind and above the astronaut's helmet. We can see the back of the helmet, the visor's gold-amber reflection, the cockpit interior flanking the view. Instrument panels glow with real gauge data on each side. Everything breathes slightly — a 3-second idle float on the astronaut, subtle panel light flicker.

### SCENE 2 — 12%–26% : THE LAUNCH SEQUENCE
Camera pushes gently forward and tilts toward the console. The astronaut's right gloved arm extends slowly toward the center console. A launch button pulses — red ring rippling outward. As the hand nears it, the button transitions from amber → red → blazing green. `emissiveIntensity` spikes, the panel light around the button shifts color.

### SCENE 3 — 26%–44% : IGNITION + LIFTOFF
At ~28% scroll, ignition fires. All three core engines AND both SRBs ignite simultaneously. A full-screen white flash, chromatic aberration spike, and a shockwave torus expands from the base. 1,200 exhaust particles rain downward. Bloom spikes to maximum then settles. Camera begins a dramatic pullback — from inside the cockpit to a wide exterior view of the full rocket stack on the pad within 4 seconds of scroll. The pad's service towers and water deluge system are visible below. The rocket begins its climb.

### SCENE 4 — 44%–56% : MAX-Q ASCENT
Wide dramatic angle shot. Camera orbits slightly around the ascending rocket. Sky transitions from amber dawn → deep cobalt → darkening blue. Stars begin fading in. Flame effects are at peak intensity. HUD shows Max-Q values (peak dynamic pressure) climbing then dropping.

### SCENE 5 — 56%–62% : SRB SEPARATION (CINEMATIC CENTERPIECE)
At ~58% scroll, SRB separation fires. This is the most dramatic moment:

- **Flash**: Full-screen white flash, bloom spike
- **Retro-rocket pyro**: Two `PointLight` flashes at the separation rings, one for each booster (orange-gold)
- **SRB animation**: Each SRB arcs dramatically outward — left booster translates left + rotates counterclockwise, right booster translates right + rotates clockwise — tumbling slightly as they fall backward. They shrink into the star field. Their individual flame cones fade to zero as they separate.
- **Debris particles**: 200 sparkling debris points scatter outward at the separation plane, fading over 1.5 seconds
- **Stage indicator UI**: SRB row goes dim/crossed-out. Core stage row stays active.
- **Event callout**: Centered lower-screen text: "SRB SEPARATION" / subtitle "Solid rocket boosters jettisoned"
- **Core engines**: Continue burning — three-engine cluster, full intensity

### SCENE 6 — 62%–76% : CORE STAGE BURN + CAPABILITIES
Wide tracking shot. Camera drifts around the ascending rocket at a low angle as it climbs. Sky is fully black. Stars at full opacity. Rocket is beautifully lit by the sun from above-right. As altitude increases, four capability cards animate in/out alternating left and right:

- **Card 1 (left)**: DESIGN — "Interfaces that feel inevitable."
- **Card 2 (right)**: ENGINEERING — "Systems that scale under pressure."
- **Card 3 (left)**: STRATEGY — "Clarity forged from complexity."
- **Card 4 (right)**: GROWTH — "Momentum compounded to escape velocity."

Each card: dark glass background, blur backdrop, gold accent border, `Bebas Neue` title, `DM Sans` body. Animate: blur fade-in from side, clean hold, blur fade-out upward.

### SCENE 7 — 76%–82% : STAGE SEPARATION + UPPER STAGE IGNITION
At ~78% scroll, core stage separates:

- Separation ring pyro flash (PointLight)
- Core stage fuselage slowly drifts downward and rotates, shrinking out of frame
- Grid fins on the core stage could be seen deploying (rotating outward) as it falls for re-entry
- **Upper stage ignites**: Different flame — vacuum-optimized, wider bell ratio. Flame color shifts from orange-red to **blue-white** (high Isp vacuum engine). Stage 2's `PointLight` is `#88DDFF`. Bloom takes on a cooler tint.
- Stage indicator: Core stage dims. Upper stage activates.
- **Event callout**: "STAGE SEPARATION" / "Upper stage ignition confirmed"

### SCENE 8 — 82%–100% : ORBIT + CTA
Serene wide-angle shot. Earth fills the lower third of the frame — curved horizon, atmospheric rim glow, cloud shader slowly rotating. Stars are dense and twinkling. The upper stage rocket floats small against the black, its blue flame a quiet flicker. Camera slowly orbits.

At 85% scroll, the orbit CTA overlay fades in:
- Eyebrow: "WE HAVE REACHED ORBIT" (gold, spaced caps)
- Headline: "Ready to Launch?" (`Cormorant Garamond`, italic, massive)
- Body: "Tell us about your mission."
- CTA button: amber-to-orange gradient pill, "Contact Mission Control →"

---

## ROCKET GEOMETRY — BUILD SPEC

This rocket is a heavy-lift vehicle inspired by the heritage of real orbital launchers. It must look the part. Build everything with Three.js primitives and `ExtrudeGeometry`.

### CORE STAGE (First Stage)
- **Fuselage**: `CylinderGeometry(1.2, 1.2, 11, 64, 8)` — tall, substantial
- **Texture**: Canvas-painted with panel lines, a dark interstage band at y=5.5, racing stripe pair, gold band gradient, mission patch circle
- **Interstage ring**: `TorusGeometry(1.2, 0.08, 8, 64)` — metallic, sits at y=5.5
- **Separation pyro ring**: Thin torus on top of interstage, `emissive` orange-red (#cc4400)
- **Engine cluster (3 engines)**: Center engine + 2 offset flanking engines. Each nozzle is a truncated `CylinderGeometry` (wide bell). 5 rib rings on each bell using `TorusGeometry`. Engine mount struts connect nozzle to thrust frame.
- **Grid fins (4)**: Box mesh + 3 thin rib slices through. Positioned near top of core. These deploy (rotate outward) during stage separation fall.
- **4 base fins**: `ExtrudeGeometry` from a trapezoidal shape, one per quadrant at base.

### SOLID ROCKET BOOSTERS (2 SRBs)
Each SRB is its own `THREE.Group` stored in `srbGroups[0]` and `srbGroups[1]`.

- **Position**: x = ±2.38 from core center, `rMaster` child
- **Body**: `CylinderGeometry(0.65, 0.65, 14.5, 48, 8)` — tall, narrower than core
- **Texture**: Distinctive — white body, red/orange bands at top and bottom, vertical segment lines, "SRB-L" / "SRB-R" stencil lettering. Give them a slightly different texture hue than the core so they read distinctly.
- **Ogive nose**: `ConeGeometry(0.65, 2.8, 48)` — smooth nose section
- **Nose tip**: small `SphereGeometry(0.12)` in dark metallic
- **SRB nozzle**: Single large nozzle, `CylinderGeometry(0.35, 0.68, 1.3, 32)`, tilted 3–4° outward from center axis for thrust vector feel
- **Nozzle bell ribs**: 4 `TorusGeometry` rings down the nozzle in dark metal
- **Attachment struts (3 per SRB)**: `CylinderGeometry(0.06, 0.06, length, 8)`, rotated 90° on Z, bridging the gap between SRB and core at y = -3, 0, +3. End caps are small spheres.
- **Two separation pyro rings** per SRB: At y=+4.5 and y=-4.5 on the SRB body
- **Two small base fins** per SRB: One at front, one at rear of booster base

### UPPER STAGE (Second Stage)
- **Fuselage**: `CylinderGeometry(0.95, 0.95, 7, 64)` — slightly narrower than core
- **Transition skirt**: `CylinderGeometry(0.95, 1.2, 0.8, 64)` — connects core diameter to upper stage
- **Separation interstage ring** at base of upper stage
- **Payload fairing**: TWO halves — each is a half-cylinder + half-cone, so the fairing visually appears to be a clamshell that could open. `CylinderGeometry(0.94, 0.94, 3.8, 32, 1, false, side?0:PI, PI)`. Give each half a separate mesh so they can be animated opening in orbit if desired.
- **Avionics ring**: Thin dark cylinder at top of upper stage
- **Nose tip**: small dark metallic sphere
- **Vacuum engine nozzle**: Larger bell ratio than core engines — `CylinderGeometry(0.28, 0.72, 1.4, 32)` — positioned under upper stage

### MATERIALS
Every material must use `MeshPhysicalMaterial` or `MeshStandardMaterial` with proper PBR values. No `MeshBasicMaterial` on structural parts (only for glow/additive FX).

| Part | roughness | metalness | clearcoat | notes |
|---|---|---|---|---|
| Core body | 0.30 | 0.42 | 0.38 | map: canvas texture |
| SRB body | 0.32 | 0.38 | 0.40 | map: canvas texture |
| Nose/fairing | 0.28 | 0.32 | 0.45 | clean white |
| Nozzles | 0.16 | 0.97 | 0 | very metallic |
| Nozzle ribs | 0.12 | 0.98 | 0 | darker tone |
| Struts | 0.40 | 0.70 | 0 | structural grey |
| Fins | 0.42 | 0.48 | 0 | medium metal |
| Separation rings | 0.30 | 0.80 | 0 | emissive orange |
| Helmet | 0.16 | 0.75 | 0.70 | visor separate |
| Visor | 0.02 | 0.95 | 0 | gold/amber, ENV x3 |
| Suit | 0.70 | 0.06 | 0.14 | fabric texture |

---

## FLAME SYSTEM — SHADER SPEC

Build a single `ShaderMaterial` template, then `.clone()` it for each engine. This gives independent `uniforms` per flame.

### Vertex Shader (flame distortion)
```glsl
uniform float uTime, uIntensity;
varying float vT, vNoise;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f);
  return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y);
}
float fbm(vec2 p) { return noise(p)*.5 + noise(p*2.)*.25 + noise(p*4.)*.125 + noise(p*8.)*.0625; }

void main() {
  vT = clamp(-position.y / 8.0, 0.0, 1.0);
  float n = fbm(vec2(position.y * 1.6 + uTime * 3.2, position.x * 2.1 + uTime * 1.8));
  vNoise = n;
  vec3 pos = position;
  float disp = n * 0.42 * uIntensity;
  pos.x += disp * sin(uTime * 5.5 + position.y * 2.8);
  pos.z += disp * cos(uTime * 4.2 + position.y * 2.2);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
}
```

### Fragment Shader (flame color + flicker)
```glsl
uniform float uTime, uIntensity;
uniform vec3 uColor; // varies per engine type
varying float vT, vNoise;

void main() {
  vec3 core = vec3(1.0, 1.0, 0.92);
  vec3 mid = uColor; // orange for SRB/core, blue-white for S2
  vec3 tip = vec3(0.6, 0.04, 0.0);
  float t2 = pow(vT, 0.65);
  vec3 col = mix(core, mid, min(t2 * 1.6, 1.0));
  col = mix(col, tip, max(0.0, t2 - 0.5) * 2.8);
  float flicker = 0.80 + 0.20 * sin(uTime * 15.0 + vNoise * 9.0);
  float alpha = pow(1.0 - vT, 0.55) * uIntensity * flicker * (1.0 - vT * 0.25) * 0.88;
  gl_FragColor = vec4(col, alpha);
}
```

### Engine Configuration

| Engine | Geometry | Color (uColor) | Max Intensity |
|---|---|---|---|
| Core center | `ConeGeometry(1.1, 8.0, 32, 8, true)` | vec3(1, 0.40, 0.04) | 1.3 |
| Core flanking ×2 | `ConeGeometry(0.9, 8.0, 32, 8, true)` | vec3(1, 0.40, 0.04) | 0.9 |
| SRB left | `ConeGeometry(1.05, 10.0, 32, 10, true)` | vec3(1, 0.35, 0.03) | 1.15 |
| SRB right | same | same | 1.15 |
| Upper stage | `ConeGeometry(0.5, 5.5, 32, 8, true)` | vec3(0.5, 0.85, 1.0) | 0.85 |

All flame meshes: `blending: THREE.AdditiveBlending`, `depthWrite: false`, `side: THREE.DoubleSide`, `transparent: true`. Position each flame below its respective nozzle, rotated 180° on X.

**Sync flame world positions every frame** — the rocket moves in Y, so all flames must be repositioned each `requestAnimationFrame` based on `rMaster.position.y` + their engine's local offset.

### Dynamic Lighting Per Engine
- Core 3 engines share 1 `PointLight(0xFF5500)` — intensity ramps 0→9 on ignition
- Each SRB has its own `PointLight(0xFF3300)` — intensity 0→7, zeroes out at SRB sep
- Upper stage has `PointLight(0x88DDFF)` — activates at stage 2 ignition, intensity 0→6
- All flame lights cast no shadows (performance) — `castShadow: false`

---

## POST-PROCESSING STACK

### 1. UnrealBloomPass
```javascript
const bloom = new UnrealBloomPass(new THREE.Vector2(W, H), 0.4, 0.5, 0.80);
```
Dynamic `bloom.strength` values by scene:
- Cockpit: 0.38
- Ignition flash: 6.0 (spike, then settle)
- Liftoff: 2.4 → 1.8
- Ascent: 1.4 → 0.8
- SRB sep flash: 5.0 (spike)
- Core burn: 1.2
- Stage sep flash: 4.5 (spike)
- Orbit (S2 flame): 0.7 + 0.5×t

### 2. Custom Cinematic ShaderPass
Implement as a single ShaderPass with these effects in one fragment shader:
```glsl
// Chromatic Aberration (CA)
float caS = ca * 0.005;
col.r = texture2D(tDiffuse, uv + vec2(caS, 0.0)).r;
col.g = texture2D(tDiffuse, uv).g;
col.b = texture2D(tDiffuse, uv - vec2(caS, 0.0)).b;

// Film Grain
float grain = hash(uv + fract(time)) * 0.018 - 0.009;
col.rgb += grain;

// Subtle Scanlines
col.rgb *= 1.0 - sin(uv.y * 900.0) * 0.009;

// Vignette
vec2 q = uv * (1.0 - uv.yx);
float vi = pow(q.x * q.y * 15.0, vig);
col.rgb *= vi;

// Saturation control (desaturate slightly in space)
float lum = dot(col.rgb, vec3(0.299, 0.587, 0.114));
col.rgb = mix(vec3(lum), col.rgb, sat);

// Brightness flash
col.rgb += bright;
```

Uniform timeline:
- `ca` (chromatic aberration): 0 normally → 0.45 during liftoff → 0 by orbit
- `bright`: 0 normally → 1.4–1.8 on ignition/separation flashes → 0 quickly
- `vig` (vignette power): 0.48 → 0.38 in orbit
- `sat` (saturation): 1.0 → 0.88 in deep space

---

## CAMERA CHOREOGRAPHY

Use GSAP scrub + Three.js `camera.position.lerp()` with lerp factor `0.05` per frame for smooth damping. Store `camPosTarget` and `camLookTarget` as `THREE.Vector3`, update them in scroll callback, lerp toward them in animation loop.

### Key Camera Positions

```
Scene 1 (cockpit):      pos(0.30, 0.70, 2.30)  look(0.0, 0.20, -0.80)
Scene 2 (button press): pos(0.22, 0.35, 1.72)  look(0.08, -0.42, -0.28)
Scene 3 (liftoff):      rapid lerp to pos(18, 22, 52)  look(0, 12, 0)
Scene 4 (ascent):       pos(22 + sin(t·π·0.5)·12, 26+t·80, 52)  orbiting
Scene 5 (SRB sep):      pos(30+t·18, worldAlt·0.85, 40)  look at rocket
Scene 6 (core burn):    wide arc, pos orbits ~30 units from rocket
Scene 7 (stage sep):    close-ish, pos(32+t·18, rocketAlt, 62)
Scene 8 (orbit):        pos(26+sin·22, 400+t·50, 60+cos·18)  look at Earth
```

**Field of View**: Start at 56°, hold through liftoff, very gradually narrow to 48° in orbit for that "compressed telephoto" space-photography feel. Animate `camera.fov` → `camera.updateProjectionMatrix()`.

---

## SEPARATION EVENTS — EXACT IMPLEMENTATION

### SRB Separation (at ~58% scroll)

```javascript
function triggerSRBSep() {
  // 1. Flash + bloom spike
  // 2. Animate SRB groups
  gsap.to(srbGroups[0].position, { x: -22, y: -40, z: -3, duration: 5, ease: 'power2.in' });
  gsap.to(srbGroups[0].rotation, { z: -PI*0.38, x: 0.12, duration: 5, ease: 'power1.in' });
  gsap.to(srbGroups[1].position, { x: +22, y: -40, z: +3, duration: 5, ease: 'power2.in' });
  gsap.to(srbGroups[1].rotation, { z: +PI*0.38, x: -0.12, duration: 5, ease: 'power1.in' });

  // 3. Fade SRB flames to zero immediately
  gsap.to(srbFlameL.uniforms.uIntensity, { value: 0, duration: 0.4 });
  gsap.to(srbFlameR.uniforms.uIntensity, { value: 0, duration: 0.4 });

  // 4. Pyro flash PointLights at separation rings
  const flashL = new THREE.PointLight(0xffaa44, 18, 22, 2);
  flashL.position.set(-2.38, srbWorldY + 4.5, 0); scene.add(flashL);
  gsap.to(flashL, { intensity: 0, duration: 0.5, ease: 'expo.out', onComplete: () => scene.remove(flashL) });
  // mirror for right side

  // 5. Debris particles: 200 points scatter outward at separation plane
  // Reinitialize particle positions to separation plane, velocities biased outward

  // 6. Stage indicator UI: mark SRB as separated
  // 7. Show event callout text
}
```

### Core Stage Separation (at ~78% scroll)

```javascript
function triggerStageSep() {
  // 1. Flash
  // 2. Core fuselage group starts drifting downward
  gsap.to(s1FuseGroup.position, { y: -120, duration: 6, ease: 'power2.in' });
  gsap.to(s1FuseGroup.rotation, { z: 0.18, x: 0.05, duration: 6 });
  // Grid fins on core deploy (rotate outward)
  gridFins.forEach(gf => gsap.to(gf.rotation, { z: PI/2, duration: 0.6, ease: 'back.out' }));

  // 3. Pyro flash at interstage
  // 4. S2 engine ignites (blue-white flame)
  gsap.to(s2Flame.uniforms.uIntensity, { value: 0.85, duration: 0.8, ease: 'power2.out' });
  gsap.to(stage2Light, { intensity: 6, duration: 0.8 });

  // 5. Core engine flames → zero
  // 6. Stage indicator: core dims, S2 activates
}
```

---

## HUD + UI ELEMENTS

### Top HUD Bar
Three columns: LOGO left | MISSION CLOCK center | STATS right.
Stats: Altitude / Velocity / Dynamic Pressure.
All values animate as scroll progresses. Use `Bebas Neue` for numbers, 8px letter-spaced labels.
HUD fades in on ignition (scroll > 26%) and stays visible through orbit.

### Stage Indicator (left side, vertical)
Three rows, one per stage:
- **SRB × 2** — active (green dot + label) → separated (dim dot + dim label)
- **Core Stage** — active → separated
- **Upper Stage** — inactive → active

### Altitude Counter (right side)
Large `Bebas Neue` number, 3 digits with leading zeros. Units label below. Thin vertical bar beneath.
Values: 000 → 003 (liftoff) → 050 (SRB sep) → 250 (stage sep) → 408 (orbit).

### Capability Cards
Absolutely positioned HTML over canvas. `backdrop-filter: blur(24px)`. `border: 1px solid rgba(245,197,24,.32)`. `border-radius: 2px`. No box-shadows — rely on the bloom from behind.

Animate in from the side with blur: `filter: blur(9px)` → `blur(0)`, `opacity: 0→1`, simultaneous lateral translate.

### Event Callout
Fixed, centered horizontally, near bottom. Appears on: Ignition, SRB Separation, Stage Separation.
`font-family: Bebas Neue`, `letter-spacing: 0.5em`. Color varies by event type. Auto-fades after 2.5s.

### Orbit CTA Overlay
Full-screen overlay (z-index above canvas). Transparent background so Earth + stars show through.
- Eyebrow: 9px, 0.6em tracking, gold
- Headline: `Cormorant Garamond`, italic 600, clamp(54px, 10.5vw, 138px), line-height 0.88
- Body: `DM Sans` 300, 0.015em tracking, rgba(255,255,255,.42)
- Button: gradient `#F5C518 → #FF7A00`, pill shape, hover scale 1.08 + translateY(-3px)

---

## ENVIRONMENT + WORLD

### Background Sky Sphere
`SphereGeometry(1200, 32, 32)`, `BackSide`, custom `ShaderMaterial`.
Uniform `alt` drives colour blend:
- 0.0–0.2: Ground orange → dawn → low atmosphere blue
- 0.2–0.6: Atmosphere → space transition
- 0.6–1.0: Deep space, near-black

The sphere follows `camera.position` every frame.

### Star Field
6,000 points, `AdditiveBlending`. Each star has `aSize` and `aBrightness` attributes for twinkling.
```glsl
// In vertex shader
vAlpha = aBrightness * 0.7 + 0.3 * sin(uTime * 0.35 + aBrightness * 6.28);
```
`uOpacity` uniform lerps 0→1 as altitude rises past 0.45.
Stars follow `camera.position` each frame (same trick as sky sphere).

### Earth
`SphereGeometry(145, 64, 64)`. Canvas texture (1024×512): ocean gradient base, continent ellipses per-painted in code, polar ice caps, Greenland, cloud wisps. Rotate 0.00016 radians/frame.

**Atmospheric rim** using `BackSide` sphere (r=153) with rim-lighting ShaderMaterial. `uOpacity` animates from 0→1 as orbit is reached.

**Cloud layer**: separate sphere (r=147) with time-animated `ShaderMaterial` generating cloud-like noise.

### Launch Pad
Visible only during liftoff (Scene 3). Wide circular pad platform, 3 service towers with cross-bracing, water deluge cone shapes at base. Pad animates rapidly downward (`position.y -= scroll`) so the camera seems to pull up away from it.

---

## EXHAUST PARTICLE SYSTEM

1,200 particles, emitted from 3 engine origins (core center + 2 SRB bases).
```javascript
// Per particle, per frame:
life -= 0.022;
if (life < 0) {
  // respawn at nozzle exit plane, offset to match engine position
  // velocity: random spread cone downward + outward
  life = 0.7 + Math.random() * 0.6;
}
position += velocity;
velocity.y -= 0.015; // gravity
```
`PointsMaterial`, size 0.22, `AdditiveBlending`, `color: 0xFF5522`. Fade `opacity` to zero as flame intensity approaches zero.

### SRB Separation Debris
200 separate particles, spawned **only at separation event**:
- Initial position: at each SRB separation ring world position (left and right)
- Velocity: strongly biased outward (left debris goes left, right goes right), with vertical spread
- Life: 0.9–1.7 seconds per particle, fade over life
- Color: `0xFFAA44` — hotter, brighter than exhaust
- Removed from scene after all particles expire

---

## COLOUR SYSTEM

```css
:root {
  --gold:        #F5C518;
  --gold-dim:    rgba(245, 197, 24, 0.32);
  --gold-glow:   rgba(245, 197, 24, 0.52);
  --flame-core:  #FF6020;
  --flame-srb:   #FF3D00;
  --s2-cold:     #4FC3F7;
  --hud-green:   #00FFAA;
  --hud-dim:     rgba(0, 255, 170, 0.35);
  --space-dark:  #05070F;
  --suit-white:  #CDD1DF;
  --sep-pyro:    #CC4400;
}
```

---

## TYPOGRAPHY

```html
<link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Cormorant+Garamond:ital,wght@1,300;1,600&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500&display=swap" rel="stylesheet">
```

| Use | Font | Weight |
|---|---|---|
| HUD numbers, stage labels | Bebas Neue | — |
| Orbit headline | Cormorant Garamond | 600 italic |
| Cards, body copy | DM Sans | 300 |
| Event callouts | Bebas Neue | — |
| Loader | Bebas Neue | — |

---

## PERFORMANCE REQUIREMENTS

- `renderer.setPixelRatio(Math.min(devicePixelRatio, 2))`
- `renderer.toneMapping = THREE.ACESFilmicToneMapping`; `toneMappingExposure = 1.1`
- `renderer.shadowMap.type = THREE.PCFSoftShadowMap`
- Flame meshes: `depthWrite: false`, `blending: AdditiveBlending`
- Star field: `depthWrite: false`, `blending: AdditiveBlending`
- Only 1 shadow-casting directional light (sun); all others cast no shadows
- `gsap.ticker.lagSmoothing(0)` for consistent frame pacing
- Use `IntersectionObserver` to pause animation loop when section off-screen

---

## CUSTOM CURSOR

```javascript
// Dot: 8px gold circle, position = exact mouse
// Ring: 32px circle, border 1px gold-dim, follows with lerp factor 0.10
// On button hover: dot grows to 16px, ring scales 1.7×
// body { cursor: none; }
```

---

## LOADER SEQUENCE

Full-screen black loader. Logo fades in. A mock pre-launch checklist animates line by line:
```
FUEL LOAD: ██████████ 100%
OXIDIZER:  ██████████ 100%
HELIUM PRESSURIZATION OK
FLIGHT COMPUTER ARMED
GO FOR LAUNCH
```
Then a thin progress bar (gold→orange gradient) fills to 100%. Fade out.

---

## FILE OUTPUT

Single `index.html`. Structure:
```
<head>
  importmap (Three.js)
  CDN scripts (GSAP + ScrollTrigger)
  Google Fonts
  <style> (all CSS)
</head>
<body>
  #cursor + #cursor-ring
  #loader
  #flash (white overlay)
  #hud
  #stage-indicator
  #altitude
  #scene-label
  #event-callout
  #scroll-hint
  #canvas-wrap (Three.js renders here)
  #scroll-space (height: 900vh, pointer-events: none)
  #cards
  #orbit-cta
  <script type="module"> (all JS)
</body>
```

All textures generated via `CanvasTexture` inside `<script>`. Zero external file dependencies. Zero `fetch()` calls. Must work when opened directly as a local file.

---

## WHAT MAKES THIS EXTRAORDINARY

1. **The SRB separation** — this is the hero moment. Debris, pyro flashes, boosters tumbling away, core continuing to burn. Time this perfectly.
2. **The flame quality** — fbm noise with 4 octaves. It must look like fire, not a glowing cone.
3. **The camera** — never static, always breathing. Even when "held" on a shot, it gently rolls.
4. **The cockpit opening** — the contrast between the intimate, warm interior and then the violent explosion of scale on liftoff.
5. **Materials** — the visor reflection, the nozzle bell metal, the SRB texture. These details tell the viewer this is a real spacecraft.
6. **Sound of silence** — the CTA in orbit is deliberately calm. The contrast with everything before it lands harder.

Build this as if someone's career depended on it.

Also use some parallax scrollings as well.

If you need assets give me the prompts in a seperate file and also find aboslute free tools that I can use to generate those assets.

I already have Gemini Pro subscription