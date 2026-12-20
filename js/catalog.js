(function (root) {
  'use strict';

  const categories = [
    'Buttons','Hover Effects','Text Effects','Typography','Cards','Inputs','Forms','Checkboxes','Radio Buttons','Toggles','Switches','Tooltips','Badges','Notifications','Alerts','Progress Bars','Spinners','Loaders','Skeleton Loaders','Navigation','Menus','Dropdowns','Modals','Popups','Tabs','Accordions','Backgrounds','Gradients','Glassmorphism','Neumorphism','Neon','Glow','Glitch','3D','Perspective','Parallax','Scroll Animations','Page Transitions','Image Effects','Border Effects','Shadow Effects','Cursor Effects','Micro Interactions','Particle Effects','Shapes','Blobs','Morphing','Waves','Liquid Effects','Aurora','Mesh Gradients','CSS Art','Retro','Futuristic','Cyberpunk','Minimal','Experimental','Developer Tools','Workflow','Data Visualization','Media Controls','AI & Chat','Tables','Commerce','Feedback & Status'
  ];

  const styles = [
    { key:'violet', label:'Soft Violet', c1:'#a78bfa', c2:'#c084fc', c3:'#f0abfc' },
    { key:'rose', label:'Rose Quartz', c1:'#fb7185', c2:'#f472b6', c3:'#fda4af' },
    { key:'ocean', label:'Ocean Mist', c1:'#38bdf8', c2:'#818cf8', c3:'#a5f3fc' },
    { key:'mint', label:'Mint Glass', c1:'#34d399', c2:'#2dd4bf', c3:'#a7f3d0' },
    { key:'amber', label:'Soft Amber', c1:'#fbbf24', c2:'#fb923c', c3:'#fde68a' },
    { key:'ice', label:'Arctic Ice', c1:'#e0f2fe', c2:'#7dd3fc', c3:'#c4b5fd' },
    { key:'ember', label:'Ember', c1:'#f97316', c2:'#ef4444', c3:'#fda4af' },
    { key:'lime', label:'Electric Lime', c1:'#a3e635', c2:'#4ade80', c3:'#bef264' },
    { key:'mono', label:'Mono Chrome', c1:'#d4d4d8', c2:'#71717a', c3:'#f4f4f5' },
    { key:'berry', label:'Blackberry', c1:'#8b5cf6', c2:'#ec4899', c3:'#f0abfc' }
  ];

  const motions = [
    { key:'breathe', label:'Breathing', duration:2.8, type:'continuous', kf:'breathe' },
    { key:'shimmer', label:'Shimmer', duration:2.1, type:'continuous', kf:'shimmer' },
    { key:'spring', label:'Spring', duration:1.1, type:'hover', kf:'spring' },
    { key:'drift', label:'Drift', duration:4.2, type:'continuous', kf:'drift' },
    { key:'snap', label:'Snap', duration:0.72, type:'state', kf:'snap' }
  ];

  const directions = [
    { key:'north', label:'Northbound', angle:'-1', deg:-1 },
    { key:'east', label:'Eastbound', angle:'1', deg:1 },
    { key:'south', label:'Southbound', angle:'1', deg:1 },
    { key:'west', label:'Westbound', angle:'-1', deg:-1 }
  ];

  const families = [
    ['aurora-glow-button','Aurora Glow Button','A layered glow blooms around a crisp call-to-action.','Buttons',['glow','aurora','button','hover'],'button','hover',true,false],
    ['neon-edge-button','Neon Edge Button','A luminous edge traces the button on hover.','Buttons',['neon','border','glow','button'],'button','hover',true,false],
    ['magnetic-cta','Magnetic CTA','A soft magnetic lift makes the action feel tactile.','Buttons',['magnetic','micro-interaction','button','3d'],'button','hover',true,true],
    ['ripple-action','Ripple Action Button','A click ripple expands from the interaction point.','Buttons',['ripple','click','micro-interaction'],'button','state',true,false],
    ['three-d-press','3D Press Button','A layered press state adds satisfying depth.','Buttons',['3d','perspective','press','button'],'button','hover',true,true],
    ['gradient-sweep','Gradient Sweep Button','A color band travels across a rounded surface.','Buttons',['gradient','sweep','button','motion'],'button','continuous',true,false],
    ['underline-reveal','Underline Reveal','A precise underline draws in from one edge.','Text Effects',['underline','reveal','typography','hover'],'text','hover',true,false],
    ['split-text-reveal','Split Text Reveal','Layered letters rise into view with a staggered rhythm.','Text Effects',['text','reveal','typography','motion'],'text','reveal',true,false],
    ['glitch-headline','Glitch Headline','A restrained digital offset gives type an experimental edge.','Text Effects',['glitch','futuristic','text'],'text','continuous',true,false],
    ['neon-type','Neon Type','Crisp type with a soft, animated neon halo.','Typography',['neon','text','glow'],'text','continuous',true,false],
    ['gradient-ink','Gradient Ink Text','A living gradient moves through the letterforms.','Typography',['gradient','text','color'],'text','continuous',true,false],
    ['soft-focus-input','Soft Focus Input','Focus brings a gentle halo and clearer hierarchy.','Inputs',['focus','input','forms','glow'],'input','state',true,false],
    ['neon-focus-field','Neon Focus Field','A clean focus ring sharpens into a colored edge.','Inputs',['neon','focus','forms','input'],'input','state',true,false],
    ['floating-label','Floating Label Field','The label makes room as the field receives focus.','Forms',['floating-label','input','form','focus'],'input','state',true,false],
    ['animated-checkbox','Animated Checkbox','A drawn checkmark lands with a quick spring.','Checkboxes',['checkbox','forms','state','spring'],'checkbox','state',true,false],
    ['bouncy-toggle','Bouncy Toggle','A compact switch snaps between two clear states.','Toggles',['toggle','switch','forms','spring'],'toggle','state',true,false],
    ['segmented-switch','Segmented Switch','A sliding indicator moves between tidy choices.','Switches',['switch','toggle','segmented','micro-interaction'],'toggle','state',true,false],
    ['glass-info-card','Glass Info Card','A frosted surface balances blur, depth, and contrast.','Cards',['glassmorphism','card','blur','surface'],'card','hover',true,false],
    ['tilt-spotlight-card','Tilt Spotlight Card','A directional light follows a card’s movement.','Cards',['3d','perspective','spotlight','card'],'card','hover',true,true],
    ['gradient-border-card','Gradient Border Card','A fine gradient outline gives a quiet sense of motion.','Cards',['gradient','border','card','glow'],'card','continuous',true,false],
    ['holo-badge-card','Holographic Badge Card','Iridescent color shifts over a dark, glossy surface.','Cards',['holographic','futuristic','glow','card'],'card','hover',true,false],
    ['skeleton-content','Skeleton Content Card','A low-contrast shimmer signals content loading.','Skeleton Loaders',['skeleton','loading','shimmer','card'],'skeleton','continuous',true,false],
    ['orbit-loader','Orbit Loader','Small satellites orbit a clean central core.','Loaders',['loader','spinner','orbit','continuous'],'spinner','continuous',true,false],
    ['elastic-spinner','Elastic Spinner','A soft loop stretches and contracts around its track.','Spinners',['spinner','loader','elastic'],'spinner','continuous',true,false],
    ['dot-wave-loader','Dot Wave Loader','A staggered wave of dots adds rhythm to waiting.','Loaders',['loader','dots','wave'],'dots','continuous',true,false],
    ['conic-loader','Conic Loader','A conic-gradient ring rotates around an open center.','Spinners',['spinner','gradient','conic'],'spinner','continuous',true,false],
    ['liquid-progress','Liquid Progress','A rounded fill rises with a fluid-looking edge.','Progress Bars',['progress','liquid','wave'],'progress','continuous',true,false],
    ['shimmer-progress','Shimmer Progress','A moving highlight makes progress feel responsive.','Progress Bars',['progress','shimmer','gradient'],'progress','continuous',true,false],
    ['neon-progress','Neon Progress','A compact meter glows gently against its track.','Progress Bars',['progress','neon','glow'],'progress','continuous',true,false],
    ['frosted-tooltip','Frosted Tooltip','A small glass label appears with a subtle lift.','Tooltips',['tooltip','glassmorphism','hover'],'tooltip','hover',true,false],
    ['animated-popover','Animated Popover','A compact popover scales and fades into place.','Popups',['popover','popup','reveal'],'tooltip','reveal',true,false],
    ['underline-nav','Underline Navigation Link','A fine indicator follows the selected navigation item.','Navigation',['navigation','underline','hover'],'nav','hover',true,false],
    ['morphing-menu','Morphing Menu Toggle','Three strokes reform into a compact close mark.','Menus',['menu','morphing','toggle'],'toggle','state',true,false],
    ['accordion-reveal','Accordion Reveal','A tidy content panel opens with a measured motion.','Accordions',['accordion','reveal','disclosure'],'accordion','reveal',true,false],
    ['glass-notification','Glass Notification','A notification floats above the canvas with frosted depth.','Notifications',['notification','glassmorphism','alert'],'alert','reveal',true,false],
    ['status-badge','Status Badge','A compact status indicator pairs color with motion.','Badges',['badge','status','pulse'],'badge','continuous',true,false],
    ['aurora-backdrop','Aurora Backdrop','Slow luminous bands drift across a deep surface.','Backgrounds',['aurora','background','gradient'],'background','continuous',true,false],
    ['mesh-gradient','Mesh Gradient Surface','A soft mesh of colored light breathes in the background.','Mesh Gradients',['mesh-gradient','background','gradient'],'background','continuous',true,false],
    ['liquid-blob','Liquid Blob','An organic gradient shape shifts its silhouette.','Blobs',['blob','morphing','liquid'],'blob','continuous',true,false],
    ['organic-morph','Organic Shape Morph','An abstract shape softly transforms between forms.','Morphing',['shape','morphing','3d'],'shape','continuous',true,true],
    ['css-wave-layer','CSS Wave Layer','Layered waves travel across a simple horizon.','Waves',['wave','background','css-art'],'wave','continuous',true,false],
    ['parallax-orb','Parallax Orb','A luminous orb creates depth against a layered scene.','Parallax',['parallax','3d','background'],'shape','hover',true,true],
    ['moving-border-beam','Moving Border Beam','A small beam sweeps around a thin border.','Border Effects',['border','beam','gradient'],'border','continuous',true,false],
    ['holographic-shine','Holographic Shine','A rainbow sheen sweeps over a glossy media tile.','Image Effects',['holographic','shine','image'],'image','hover',true,false],
    ['noise-glass-surface','Noise Glass Surface','Layered transparency creates a tactile glass surface.','Glassmorphism',['glassmorphism','noise','surface'],'card','hover',true,false],
    ['soft-neumorphic-tile','Soft Neumorphic Tile','Raised and inset shadows give a quiet tactile surface.','Neumorphism',['neumorphism','shadow','surface'],'neumorph','hover',true,false],
    ['scroll-progress-track','Scroll Progress Track','A slim animated line visualizes a reading position.','Scroll Animations',['scroll','progress','micro-interaction'],'progress','continuous',true,false],
    ['cursor-spotlight','Cursor Spotlight','A radial highlight responds to pointer position.','Cursor Effects',['cursor','spotlight','pointer'],'cursor','hover',false,false],
    ['particle-halo','Particle Halo','A constellation of points pulses around a focal point.','Particle Effects',['particles','halo','background'],'particles','continuous',true,false],
    ['retro-pixel-panel','Retro Pixel Panel','A pixel-inspired terminal panel with a subtle scan line.','Retro',['retro','pixel','css-art'],'retro','continuous',true,false]
  ].map((f, i) => ({
    familyIndex: i,
    familySlug: f[0],
    familyName: f[1],
    description: f[2],
    primaryCategory: f[3],
    tags: f[4],
    kind: f[5],
    motionClass: f[6],
    interactive: f[7],
    is3d: f[8],
    extraCategories: inferCategories(f[4], f[5], f[6])
  }));

  function inferCategories(tags, kind, motion) {
    const out = [];
    const tagString = tags.join(' ').toLowerCase();
    if (tagString.includes('glow')) out.push('Glow');
    if (tagString.includes('neon')) out.push('Neon');
    if (tagString.includes('gradient')) out.push('Gradients');
    if (tagString.includes('3d')) out.push('3D', 'Perspective');
    if (tagString.includes('glass')) out.push('Glassmorphism');
    if (tagString.includes('micro-interaction')) out.push('Micro Interactions');
    if (tagString.includes('morph')) out.push('Morphing');
    if (tagString.includes('liquid')) out.push('Liquid Effects');
    if (tagString.includes('wave')) out.push('Waves');
    if (tagString.includes('background')) out.push('Backgrounds');
    if (tagString.includes('css-art')) out.push('CSS Art');
    if (tagString.includes('futuristic') || tagString.includes('holographic')) out.push('Futuristic');
    if (tagString.includes('forms') || ['input','checkbox','toggle'].includes(kind)) out.push('Forms');
    if (motion === 'continuous') out.push('Experimental');
    return [...new Set(out)];
  }

  const directionAngle = { north: '-1', east: '1', south: '1', west: '-1' };
  const directionScale = { north: '-1', east: '1', south: '1', west: '-1' };
  const variantCounts = { families: families.length, styles: styles.length, motions: motions.length, directions: directions.length, curatedNewFamilies:40, curatedNewEffects:400 };

  function slugify(value) {
    return String(value).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  }

  function safeText(value) {
    return String(value).replace(/[&<>"']/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  }

  function innerMarkup(effect) {
    const title = safeText(effect.familyName);
    switch (effect.kind) {
      case 'button': return `<button class="demo-button fx-target" type="button"><span>${title}</span><span class="button-arrow" aria-hidden="true">↗</span></button>`;
      case 'text': return `<div class="demo-text-wrap"><span class="demo-overline">XCSS / TYPE</span><div class="demo-text fx-target">${title.split(' ').slice(0, 2).join(' ')}</div><span class="demo-text-sub">move your cursor</span></div>`;
      case 'input': return `<label class="demo-field"><span class="demo-field-label">Email address</span><input class="fx-target" type="email" placeholder="you@example.com" aria-label="Email address" /><span class="field-helper">Your next interaction starts here.</span></label>`;
      case 'checkbox': return `<label class="demo-checkbox"><input type="checkbox" class="fx-target" /><span class="check-visual"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10.5 8 14l8-8" /></svg></span><span>Enable motion</span></label>`;
      case 'toggle': return `<label class="demo-toggle"><input type="checkbox" class="fx-target" /><span class="toggle-track"><span class="toggle-knob"></span></span><span class="toggle-label">Live mode</span></label>`;
      case 'card': return `<article class="demo-card fx-target"><div class="demo-card-top"><span class="demo-card-icon">✳</span><span class="demo-card-status">ACTIVE</span></div><strong>${title}</strong><p>Thoughtfully layered motion for your next interface.</p><div class="demo-card-footer"><span>DESIGN SYSTEM</span><span>↗</span></div></article>`;
      case 'skeleton': return `<div class="demo-skeleton fx-target"><div class="skeleton-head"><span class="skeleton-avatar"></span><span class="skeleton-lines"><i></i><i></i></span></div><span class="skeleton-bar wide"></span><span class="skeleton-bar medium"></span><span class="skeleton-bar short"></span><span class="skeleton-image"></span></div>`;
      case 'spinner': return `<div class="demo-spinner fx-target" role="img" aria-label="Animated loading indicator"><i></i><i></i><i></i><span></span></div>`;
      case 'dots': return `<div class="demo-dots fx-target" role="img" aria-label="Loading"><i></i><i></i><i></i><i></i><i></i></div><span class="demo-dots-label">WORKING ON IT</span>`;
      case 'progress': return `<div class="demo-progress-wrap"><div class="demo-progress-meta"><span>BUILD STATUS</span><strong>${50 + ((effect.idNumber * 7) % 46)}%</strong></div><div class="demo-progress fx-target"><span style="--progress:${50 + ((effect.idNumber * 7) % 46)}%"></span></div><div class="demo-progress-foot"><span>Compiling assets</span><span>Just now</span></div></div>`;
      case 'tooltip': return `<button class="demo-tooltip-anchor fx-target" type="button"><span class="tooltip-anchor-icon">✦</span>Hover to explore<span class="demo-tooltip-bubble">A tiny detail, a better experience.</span></button>`;
      case 'nav': return `<nav class="demo-mini-nav" aria-label="Preview navigation"><a class="selected" href="#preview-one">Overview</a><a href="#preview-two">Details</a><a href="#preview-three">Explore</a></nav>`;
      case 'accordion': return `<details class="demo-accordion fx-target"><summary><span>What makes this effect special?</span><span class="accordion-plus">+</span></summary><p>Small, intentional motion can make an interface feel responsive, clear, and alive.</p></details>`;
      case 'alert': return `<div class="demo-alert fx-target" role="status"><span class="alert-icon">✦</span><span><strong>All systems smooth</strong><small>Your latest changes are looking good.</small></span><button type="button" class="alert-dismiss" aria-label="Dismiss notification">×</button></div>`;
      case 'badge': return `<div class="demo-badge-wrap"><span class="demo-badge fx-target"><i></i> AVAILABLE</span><span class="demo-badge-note">STATUS / LIVE</span></div>`;
      case 'background': return `<div class="demo-background fx-target"><span class="bg-blob bg-blob-a"></span><span class="bg-blob bg-blob-b"></span><span class="bg-blob bg-blob-c"></span><span class="bg-cross">✳</span><span class="bg-label">COLOR IN MOTION</span></div>`;
      case 'blob': return `<div class="demo-blob-wrap"><div class="demo-blob fx-target"></div><span class="blob-orbit"></span><span class="blob-caption">ORGANIC / 01</span></div>`;
      case 'shape': return `<div class="demo-shape-scene"><div class="demo-shape fx-target"><span></span><span></span><span></span></div><div class="shape-axis axis-x"></div><div class="shape-axis axis-y"></div><span class="shape-caption">DEPTH / MOTION</span></div>`;
      case 'wave': return `<div class="demo-wave-scene"><div class="demo-wave-line fx-target"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><span class="wave-caption">FLOW STATE</span></div>`;
      case 'border': return `<div class="demo-border-box fx-target"><span class="border-light"></span><span class="border-content"><strong>Moving border</strong><small>Precision at the edges.</small></span></div>`;
      case 'image': return `<div class="demo-image-tile fx-target"><div class="image-art"><span class="image-art-sun"></span><span class="image-art-mountain mountain-one"></span><span class="image-art-mountain mountain-two"></span><span class="image-art-grid"></span></div><div class="image-tile-label"><span>NO. 004 / VISUAL STUDIES</span><strong>Chromatic Surface</strong></div></div>`;
      case 'neumorph': return `<div class="demo-neumorph-wrap"><button type="button" class="demo-neumorph fx-target" aria-label="Press the tactile tile"><span>✳</span></button><span class="neumorph-caption">TACTILE SURFACE</span></div>`;
      case 'cursor': return `<div class="demo-cursor-scene fx-target"><span class="cursor-core"></span><span class="cursor-ring"></span><span class="cursor-crosshair">+</span><span class="cursor-caption">MOVE YOUR POINTER</span></div>`;
      case 'particles': return `<div class="demo-particle-scene fx-target">${Array.from({length:12},(_,i)=>`<i style="--i:${i};--px:${(i*37+13)%90}%;--py:${(i*23+12)%78}%;"></i>`).join('')}<span class="particle-focus"></span><span class="particle-caption">CONNECTED / 12</span></div>`;
      case 'retro': return `<div class="demo-retro fx-target"><div class="retro-top"><span>●</span><span>●</span><span>●</span><small>XCSS_TERMINAL</small></div><div class="retro-body"><span>&gt; rendering component...</span><strong>PIXEL <b>PERFECT_</b></strong><span class="retro-caret">▌</span></div><div class="retro-scanline"></div></div>`;
      default: return `<div class="demo-card fx-target"><strong>${title}</strong><p>Live CSS preview</p></div>`;
    }
  }

  function buildHTML(effect) {
    return `<div class="xcss-${effect.slug} xcss-effect-root" data-kind="${effect.kind}" data-motion="${effect.motion.key}" data-direction="${effect.direction.key}">\n  ${innerMarkup(effect)}\n</div>`;
  }

  function buildCSS(effect) {
    const id = `xcss-${effect.slug}`;
    const p = effect.palette;
    const d = effect.direction;
    const motionName = `${id}-${effect.motion.key}`;
    const duration = `${effect.motion.duration.toFixed(2)}s`;
    let rules = `/* XCSS · ${effect.name} · ${effect.id} */\n.${id} {\n  --xcss-c1: ${p.c1};\n  --xcss-c2: ${p.c2};\n  --xcss-c3: ${p.c3};\n  --xcss-duration: ${duration};\n  --xcss-direction: ${d.deg};\n  --xcss-angle: ${d.key === 'north' ? '0deg' : d.key === 'east' ? '90deg' : d.key === 'south' ? '180deg' : '270deg'};
  --xcss-shift-x: ${d.key === 'east' ? '6px' : d.key === 'west' ? '-6px' : '0px'};
  --xcss-shift-y: ${d.key === 'north' ? '-6px' : d.key === 'south' ? '6px' : '0px'};\n  --xcss-glow: 0 0 24px color-mix(in srgb, var(--xcss-c1) 34%, transparent);\n  color: #f7f6fb;\n  position: relative;\n  isolation: isolate;\n}\n`;
    const rulesByKind = {
      button: `.${id} .demo-button { display:flex; align-items:center; gap:1rem; border:1px solid color-mix(in srgb,var(--xcss-c1) 72%,white 8%); border-radius:14px; padding:14px 19px; color:#fff; background:linear-gradient(115deg,color-mix(in srgb,var(--xcss-c1) 23%,#181523),color-mix(in srgb,var(--xcss-c2) 17%,#181523)); box-shadow:var(--xcss-glow),inset 0 1px #ffffff22; font:600 13px/1.2 system-ui,sans-serif; cursor:pointer; transition:transform .25s,box-shadow .25s,background .25s; }\n.${id} .demo-button:hover { transform:translateY(-3px) scale(1.02); box-shadow:0 12px 32px color-mix(in srgb,var(--xcss-c1) 25%,transparent); background:linear-gradient(115deg,color-mix(in srgb,var(--xcss-c1) 38%,#181523),color-mix(in srgb,var(--xcss-c2) 30%,#181523)); }\n.${id} .button-arrow { color:var(--xcss-c1); }`,
      text: `.${id} .demo-text { font:750 clamp(24px,4vw,42px)/1.08 system-ui,sans-serif; letter-spacing:-.055em; color:var(--xcss-c1); background:linear-gradient(110deg,var(--xcss-c1),var(--xcss-c2) 52%,var(--xcss-c3)); color:transparent; background-clip:text; -webkit-background-clip:text; transition:filter .3s,letter-spacing .3s; }\n.${id}:hover .demo-text { filter:drop-shadow(0 0 12px color-mix(in srgb,var(--xcss-c2) 55%,transparent)); letter-spacing:-.025em; }\n.${id} .demo-overline,.${id} .demo-text-sub { display:block; font:600 9px/1.4 system-ui,sans-serif; letter-spacing:.22em; color:var(--xcss-c3); }`,
      input: `.${id} .demo-field { display:grid; gap:8px; width:min(100%,270px); font:500 11px system-ui,sans-serif; color:#d6d1e1; }\n.${id} .demo-field input { width:100%; box-sizing:border-box; background:#171522; color:#fff; border:1px solid #454052; border-radius:10px; padding:13px 14px; font:500 12px system-ui,sans-serif; outline:none; transition:border .25s,box-shadow .25s,transform .25s; }\n.${id} .demo-field input:focus { border-color:var(--xcss-c1); box-shadow:0 0 0 3px color-mix(in srgb,var(--xcss-c1) 20%,transparent),var(--xcss-glow); transform:translateY(-1px); }\n.${id} .field-helper { color:#8d879d; font-size:9px; }`,
      checkbox: `.${id} .demo-checkbox { display:inline-flex; align-items:center; gap:10px; color:#e8e3f2; font:600 12px system-ui,sans-serif; cursor:pointer; }\n.${id} .demo-checkbox input { position:absolute; opacity:0; width:1px; height:1px; }\n.${id} .check-visual { width:22px; height:22px; border:1px solid #5c546a; border-radius:7px; display:grid; place-items:center; transition:all .24s; background:#1b1826; }\n.${id} .check-visual svg { width:15px; fill:none; stroke:#fff; stroke-width:2.5; stroke-linecap:round; stroke-linejoin:round; stroke-dasharray:24; stroke-dashoffset:24; transition:stroke-dashoffset .25s; }\n.${id} input:checked + .check-visual { background:var(--xcss-c1); border-color:var(--xcss-c1); box-shadow:var(--xcss-glow); }\n.${id} input:checked + .check-visual svg { stroke-dashoffset:0; }\n.${id} input:focus-visible + .check-visual { outline:2px solid var(--xcss-c2); outline-offset:3px; }`,
      toggle: `.${id} .demo-toggle { display:flex; align-items:center; gap:10px; color:#e8e3f2; font:600 12px system-ui,sans-serif; cursor:pointer; }\n.${id} .demo-toggle input { position:absolute; opacity:0; width:1px; height:1px; }\n.${id} .toggle-track { width:43px; height:25px; display:block; border-radius:50px; background:#343040; padding:3px; box-sizing:border-box; transition:background .25s,box-shadow .25s; }\n.${id} .toggle-knob { display:block; height:19px; width:19px; border-radius:50%; background:#a5a0b2; transition:transform .28s cubic-bezier(.2,.8,.2,1.3),background .2s; }\n.${id} input:checked + .toggle-track { background:var(--xcss-c1); box-shadow:var(--xcss-glow); }\n.${id} input:checked + .toggle-track .toggle-knob { transform:translateX(18px); background:#fff; }\n.${id} input:focus-visible + .toggle-track { outline:2px solid var(--xcss-c2); outline-offset:3px; }`,
      card: `.${id} .demo-card { width:min(100%,270px); box-sizing:border-box; padding:19px; border-radius:17px; border:1px solid color-mix(in srgb,var(--xcss-c1) 35%,#4b4657); background:linear-gradient(145deg,#252132ed,#171520f5); box-shadow:inset 0 1px #fff1,0 14px 32px #0002; transition:transform .3s,border-color .3s,box-shadow .3s; }\n.${id}:hover .demo-card { transform:translateY(-4px) rotateX(2deg) rotateY(calc(var(--xcss-direction)*2deg)); border-color:var(--xcss-c1); box-shadow:0 18px 34px #0003,var(--xcss-glow); }\n.${id} .demo-card-top,.${id} .demo-card-footer { display:flex; align-items:center; justify-content:space-between; }\n.${id} .demo-card-icon { color:var(--xcss-c1); font-size:18px; }\n.${id} .demo-card-status,.${id} .demo-card-footer { color:#928ba4; font:600 8px system-ui,sans-serif; letter-spacing:.12em; }\n.${id} .demo-card strong { display:block; margin:15px 0 6px; font:650 15px system-ui,sans-serif; }\n.${id} .demo-card p { margin:0 0 17px; color:#b1aabe; font:11px/1.6 system-ui,sans-serif; }`,
      skeleton: `.${id} .demo-skeleton { width:min(100%,280px); padding:16px; border:1px solid #363142; border-radius:14px; background:#1b1825; }\n.${id} .skeleton-head { display:flex; gap:10px; align-items:center; margin-bottom:18px; }\n.${id} .skeleton-avatar { width:32px;height:32px;border-radius:50%;background:#393446; }\n.${id} .skeleton-lines { display:grid;gap:6px;flex:1; }\n.${id} .skeleton-lines i,.${id} .skeleton-bar,.${id} .skeleton-image { display:block; border-radius:6px; height:7px; background:linear-gradient(100deg,#2c2739 20%,color-mix(in srgb,var(--xcss-c1) 22%,#454052) 46%,#2c2739 72%);background-size:230% 100%; animation:${motionName} var(--xcss-duration) ease-in-out infinite; }\n.${id} .skeleton-lines i:last-child { width:57%; }\n.${id} .skeleton-bar { margin:9px 0; }\n.${id} .skeleton-bar.medium { width:78%; }\n.${id} .skeleton-bar.short { width:46%; }\n.${id} .skeleton-image { height:48px;margin-top:16px; }`,
      spinner: `.${id} .demo-spinner { width:70px;height:70px;position:relative;display:grid;place-items:center; }\n.${id} .demo-spinner i { position:absolute;inset:4px;border-radius:50%;border:2px solid transparent;border-top-color:var(--xcss-c1);border-right-color:color-mix(in srgb,var(--xcss-c2) 68%,transparent);animation:${motionName} var(--xcss-duration) linear infinite; }\n.${id} .demo-spinner i:nth-child(2) { inset:12px;border-top-color:var(--xcss-c2);border-right-color:transparent;animation-direction:reverse; }\n.${id} .demo-spinner i:nth-child(3) { inset:22px;border:2px solid var(--xcss-c3);border-left-color:transparent; }\n.${id} .demo-spinner span { width:5px;height:5px;border-radius:50%;background:var(--xcss-c3);box-shadow:0 0 14px var(--xcss-c1); }`,
      dots: `.${id} .demo-dots { display:flex;align-items:center;gap:7px;height:45px; }\n.${id} .demo-dots i { width:8px;height:8px;border-radius:50%;background:var(--xcss-c1);box-shadow:0 0 10px color-mix(in srgb,var(--xcss-c1) 50%,transparent);animation:${motionName} var(--xcss-duration) ease-in-out infinite;animation-delay:calc(var(--i)*.11s); }\n.${id} .demo-dots i:nth-child(1){--i:0}` + `.${id} .demo-dots i:nth-child(2){--i:1}` + `.${id} .demo-dots i:nth-child(3){--i:2}` + `.${id} .demo-dots i:nth-child(4){--i:3}` + `.${id} .demo-dots i:nth-child(5){--i:4}\n.${id} .demo-dots-label { font:600 8px system-ui,sans-serif;letter-spacing:.17em;color:#9991aa; }`,
      progress: `.${id} .demo-progress-wrap { width:min(100%,290px); }\n.${id} .demo-progress-meta,.${id} .demo-progress-foot { display:flex;justify-content:space-between;align-items:center;gap:10px;font:600 8px system-ui,sans-serif;letter-spacing:.1em;color:#a39bb5; }\n.${id} .demo-progress-meta strong { color:var(--xcss-c1);font:700 12px system-ui,sans-serif;letter-spacing:0; }\n.${id} .demo-progress { margin:11px 0 9px;height:8px;border-radius:99px;background:#312b3c;overflow:hidden; }\n.${id} .demo-progress span { display:block;height:100%;width:var(--progress,68%);border-radius:inherit;background:linear-gradient(90deg,var(--xcss-c1),var(--xcss-c2),var(--xcss-c3));box-shadow:var(--xcss-glow);background-size:220% 100%;animation:${motionName} var(--xcss-duration) ease-in-out infinite; }\n.${id} .demo-progress-foot { font-size:8px;letter-spacing:0;text-transform:none;color:#81798f; }`,
      tooltip: `.${id} .demo-tooltip-anchor { position:relative;display:flex;align-items:center;gap:8px;border:1px solid #40384f;border-radius:10px;padding:13px 16px;background:#201b2b;color:#e9e3f3;font:600 11px system-ui,sans-serif;cursor:pointer; }\n.${id} .tooltip-anchor-icon { color:var(--xcss-c1); }\n.${id} .demo-tooltip-bubble { position:absolute;left:50%;bottom:calc(100% + 12px);transform:translate(-50%,4px);width:max-content;max-width:230px;white-space:normal;background:color-mix(in srgb,var(--xcss-c1) 11%,#201b2b);border:1px solid color-mix(in srgb,var(--xcss-c1) 54%,#4b4459);border-radius:9px;padding:10px 12px;color:#fff;font:500 10px/1.5 system-ui,sans-serif;opacity:0;pointer-events:none;transition:opacity .2s,transform .2s;box-shadow:var(--xcss-glow); }\n.${id}:hover .demo-tooltip-bubble,.${id} .demo-tooltip-anchor:focus-visible .demo-tooltip-bubble,.${id} .demo-tooltip-anchor.is-open .demo-tooltip-bubble { opacity:1;transform:translate(-50%,0); }`,
      nav: `.${id} .demo-mini-nav { display:flex;align-items:center;gap:5px;padding:5px;border:1px solid #363142;background:#1b1825;border-radius:12px; }\n.${id} .demo-mini-nav a { text-decoration:none;color:#a7a0b4;padding:10px 12px;border-radius:8px;font:600 10px system-ui,sans-serif;position:relative;transition:color .2s,background .2s; }\n.${id} .demo-mini-nav a:hover,.${id} .demo-mini-nav a.selected { color:#fff;background:color-mix(in srgb,var(--xcss-c1) 17%,#262131); }\n.${id} .demo-mini-nav a.selected::after { content:'';position:absolute;left:15%;right:15%;bottom:3px;height:2px;background:var(--xcss-c1);border-radius:3px;box-shadow:var(--xcss-glow); }`,
      accordion: `.${id} .demo-accordion { width:min(100%,320px);padding:0 14px;border:1px solid #393246;border-radius:12px;background:#1c1927;color:#eee8f5; }\n.${id} .demo-accordion summary { list-style:none;display:flex;align-items:center;justify-content:space-between;gap:10px;padding:15px 1px;cursor:pointer;font:600 11px system-ui,sans-serif; }\n.${id} .demo-accordion summary::-webkit-details-marker { display:none; }\n.${id} .accordion-plus { color:var(--xcss-c1);font-size:20px;transition:transform .2s; }\n.${id} .demo-accordion[open] .accordion-plus { transform:rotate(45deg); }\n.${id} .demo-accordion p { padding:0 1px 13px;margin:0;color:#b8b0c5;font:11px/1.6 system-ui,sans-serif; }`,
      alert: `.${id} .demo-alert { display:flex;align-items:center;gap:11px;width:min(100%,310px);padding:14px;border:1px solid color-mix(in srgb,var(--xcss-c1) 30%,#3c3549);border-radius:12px;background:linear-gradient(120deg,color-mix(in srgb,var(--xcss-c1) 10%,#1d1928),#1a1723);box-shadow:inset 0 1px #fff1; }\n.${id} .alert-icon { width:30px;height:30px;display:grid;place-items:center;border-radius:9px;background:color-mix(in srgb,var(--xcss-c1) 18%,#292436);color:var(--xcss-c1); }\n.${id} .demo-alert strong,.${id} .demo-alert small { display:block;font-family:system-ui,sans-serif; }\n.${id} .demo-alert strong { color:#f5f1fa;font-size:11px; }\n.${id} .demo-alert small { color:#a69db5;font-size:9px;margin-top:4px; }\n.${id} .alert-dismiss { margin-left:auto;border:0;background:transparent;color:#9b93a9;font-size:18px;cursor:pointer; }`,
      badge: `.${id} .demo-badge-wrap { display:grid;justify-items:center;gap:13px; }\n.${id} .demo-badge { display:inline-flex;align-items:center;gap:8px;border:1px solid color-mix(in srgb,var(--xcss-c1) 52%,#3d364b);border-radius:99px;padding:10px 15px;color:#eee8f5;background:color-mix(in srgb,var(--xcss-c1) 9%,#201c2b);font:700 9px system-ui,sans-serif;letter-spacing:.13em; }\n.${id} .demo-badge i { width:6px;height:6px;border-radius:50%;background:var(--xcss-c1);box-shadow:0 0 12px var(--xcss-c1); }\n.${id} .demo-badge-note { color:#948ba5;font:600 8px system-ui,sans-serif;letter-spacing:.15em; }`,
      background: `.${id} .demo-background { position:relative;overflow:hidden;width:min(100%,320px);height:155px;border-radius:16px;border:1px solid #373043;background:#14121e;isolation:isolate; }\n.${id} .bg-blob { position:absolute;width:180px;height:125px;filter:blur(28px);opacity:.74;border-radius:50%;animation:${motionName} var(--xcss-duration) ease-in-out infinite alternate; }\n.${id} .bg-blob-a { background:var(--xcss-c1);left:-8%;top:-25%; }\n.${id} .bg-blob-b { background:var(--xcss-c2);right:-8%;bottom:-30%;animation-direction:alternate-reverse; }\n.${id} .bg-blob-c { width:100px;height:90px;background:var(--xcss-c3);left:38%;top:22%;opacity:.25; }\n.${id} .bg-cross { position:absolute;left:48%;top:32%;color:#fff;font-size:30px;text-shadow:0 0 18px var(--xcss-c1); }\n.${id} .bg-label { position:absolute;left:14px;bottom:12px;color:#fff9;font:700 8px system-ui,sans-serif;letter-spacing:.22em; }`,
      blob: `.${id} .demo-blob-wrap { position:relative;width:180px;height:150px;display:grid;place-items:center; }\n.${id} .demo-blob { width:108px;height:108px;background:linear-gradient(135deg,var(--xcss-c1),var(--xcss-c2) 60%,var(--xcss-c3));border-radius:63% 37% 51% 49% / 42% 46% 54% 58%;box-shadow:0 0 40px color-mix(in srgb,var(--xcss-c1) 23%,transparent),inset -14px -12px 22px #24152a55;animation:${motionName} var(--xcss-duration) ease-in-out infinite alternate; }\n.${id} .blob-orbit { position:absolute;width:145px;height:88px;border:1px solid color-mix(in srgb,var(--xcss-c1) 40%,transparent);border-radius:50%;transform:rotate(-24deg); }\n.${id} .blob-caption { position:absolute;left:0;right:0;bottom:0;text-align:center;color:#a49ab3;font:600 8px system-ui,sans-serif;letter-spacing:.2em; }`,
      shape: `.${id} .demo-shape-scene { height:180px;width:220px;position:relative;display:grid;place-items:center;perspective:500px; }\n.${id} .demo-shape { position:relative;width:88px;height:88px;transform-style:preserve-3d;transform:rotateX(58deg) rotateZ(-35deg);animation:${motionName} var(--xcss-duration) ease-in-out infinite alternate; }\n.${id} .demo-shape span { position:absolute;inset:0;border:1px solid #ffffff75;background:linear-gradient(145deg,color-mix(in srgb,var(--xcss-c1) 80%,white),color-mix(in srgb,var(--xcss-c2) 56%,#211a38));box-shadow:0 0 20px color-mix(in srgb,var(--xcss-c1) 32%,transparent); }\n.${id} .demo-shape span:nth-child(2) { transform:translateZ(28px);opacity:.8; }\n.${id} .demo-shape span:nth-child(3) { transform:translateZ(-28px);opacity:.45; }\n.${id} .shape-axis { position:absolute;background:color-mix(in srgb,var(--xcss-c1) 28%,transparent); }\n.${id} .axis-x { width:200px;height:1px;left:10px;top:50%; }\n.${id} .axis-y { width:1px;height:140px;left:50%;top:18px; }\n.${id} .shape-caption { position:absolute;bottom:0;color:#a49ab3;font:600 8px system-ui,sans-serif;letter-spacing:.18em; }`,
      wave: `.${id} .demo-wave-scene { width:min(100%,300px);height:120px;position:relative;display:grid;align-items:center;overflow:hidden; }\n.${id} .demo-wave-line { display:flex;align-items:center;justify-content:space-around;height:66px;gap:5px; }\n.${id} .demo-wave-line i { width:10%;height:35%;border-radius:99px;background:linear-gradient(180deg,var(--xcss-c1),var(--xcss-c2));box-shadow:0 0 15px color-mix(in srgb,var(--xcss-c1) 30%,transparent);animation:${motionName} var(--xcss-duration) ease-in-out infinite alternate;animation-delay:calc(var(--i)*-.16s); }\n.${id} .demo-wave-line i:nth-child(1){--i:0}`+`.${id} .demo-wave-line i:nth-child(2){--i:1}`+`.${id} .demo-wave-line i:nth-child(3){--i:2}`+`.${id} .demo-wave-line i:nth-child(4){--i:3}`+`.${id} .demo-wave-line i:nth-child(5){--i:4}`+`.${id} .demo-wave-line i:nth-child(6){--i:3}`+`.${id} .demo-wave-line i:nth-child(7){--i:2}`+`.${id} .demo-wave-line i:nth-child(8){--i:1}\n.${id} .wave-caption { position:absolute;bottom:1px;left:0;right:0;text-align:center;color:#a49ab3;font:600 8px system-ui,sans-serif;letter-spacing:.2em; }`,
      border: `.${id} .demo-border-box { position:relative;width:min(100%,270px);padding:1px;border-radius:15px;overflow:hidden;background:conic-gradient(from 0deg,var(--xcss-c1),#282333,var(--xcss-c2),#292434,var(--xcss-c3),var(--xcss-c1)); }\n.${id} .border-light { position:absolute;inset:-70%;background:conic-gradient(transparent 0 68%,var(--xcss-c1) 80%,transparent 90%);animation:${motionName} var(--xcss-duration) linear infinite; }\n.${id} .border-content { position:relative;z-index:1;display:grid;gap:5px;padding:19px;border-radius:14px;background:#1a1724; }\n.${id} .border-content strong { font:650 13px system-ui,sans-serif; }\n.${id} .border-content small { font:11px system-ui,sans-serif;color:#a49bb6; }`,
      image: `.${id} .demo-image-tile { width:min(100%,270px);border:1px solid #ffffff25;border-radius:15px;overflow:hidden;background:#1c1928;box-shadow:0 16px 32px #0003;transition:transform .3s,filter .3s; }\n.${id}:hover .demo-image-tile { transform:translateY(-4px) rotateX(2deg);filter:saturate(1.2); }\n.${id} .image-art { height:108px;position:relative;overflow:hidden;background:linear-gradient(135deg,#21182e,var(--xcss-c1),var(--xcss-c2)); }\n.${id} .image-art-sun { position:absolute;width:42px;height:42px;border-radius:50%;background:var(--xcss-c3);right:24%;top:15%;box-shadow:0 0 28px var(--xcss-c3); }\n.${id} .image-art-mountain { position:absolute;bottom:-35px;width:180px;height:110px;transform:rotate(45deg);border-radius:14px;background:linear-gradient(135deg,var(--xcss-c2),#252036); }\n.${id} .mountain-one { left:9%; }\n.${id} .mountain-two { left:46%;bottom:-53px;background:linear-gradient(135deg,var(--xcss-c1),#171520); }\n.${id} .image-art-grid { position:absolute;inset:0;background:linear-gradient(#fff1 1px,transparent 1px),linear-gradient(90deg,#fff1 1px,transparent 1px);background-size:17px 17px;mask-image:linear-gradient(transparent,#000); }\n.${id} .image-tile-label { display:grid;gap:7px;padding:13px 15px; }\n.${id} .image-tile-label span { color:#a49bb4;font:600 7px system-ui,sans-serif;letter-spacing:.15em; }\n.${id} .image-tile-label strong { font:650 12px system-ui,sans-serif; }`,
      neumorph: `.${id} .demo-neumorph-wrap { display:grid;justify-items:center;gap:13px; }\n.${id} .demo-neumorph { display:grid;place-items:center;width:92px;height:92px;border:0;border-radius:25px;color:var(--xcss-c1);font-size:28px;background:#252131;box-shadow:8px 8px 18px #0e0c15,-7px -7px 18px #383246;cursor:pointer;transition:box-shadow .2s,transform .2s,color .2s; }\n.${id} .demo-neumorph:hover,.${id} .demo-neumorph:active { box-shadow:inset 6px 6px 12px #111019,inset -5px -5px 12px #383246;transform:scale(.98); }\n.${id} .neumorph-caption { color:#a49bb4;font:600 8px system-ui,sans-serif;letter-spacing:.18em; }`,
      cursor: `.${id} .demo-cursor-scene { position:relative;width:min(100%,280px);height:150px;overflow:hidden;border:1px solid #3e354c;border-radius:14px;background:radial-gradient(circle at var(--pointer-x,50%) var(--pointer-y,50%),color-mix(in srgb,var(--xcss-c1) 25%,#231d31),#171520 44%);cursor:crosshair; }\n.${id} .cursor-core { position:absolute;left:var(--pointer-x,50%);top:var(--pointer-y,50%);width:6px;height:6px;border-radius:50%;background:var(--xcss-c1);box-shadow:0 0 18px var(--xcss-c1);transform:translate(-50%,-50%);pointer-events:none; }\n.${id} .cursor-ring { position:absolute;left:var(--pointer-x,50%);top:var(--pointer-y,50%);width:38px;height:38px;border:1px solid color-mix(in srgb,var(--xcss-c1) 68%,white);border-radius:50%;transform:translate(-50%,-50%);transition:width .2s,height .2s;pointer-events:none; }\n.${id} .cursor-caption { position:absolute;bottom:12px;left:0;right:0;text-align:center;color:#afa6bd;font:600 8px system-ui,sans-serif;letter-spacing:.17em; }`,
      particles: `.${id} .demo-particle-scene { position:relative;width:min(100%,285px);height:145px;border:1px solid #393247;border-radius:14px;background:radial-gradient(ellipse at center,#242033,#171520 70%);overflow:hidden; }\n.${id} .demo-particle-scene i { position:absolute;left:var(--px);top:var(--py);width:3px;height:3px;border-radius:50%;background:var(--xcss-c1);box-shadow:0 0 10px var(--xcss-c1);animation:${motionName} var(--xcss-duration) ease-in-out infinite alternate;animation-delay:calc(var(--i)*-.18s); }\n.${id} .particle-focus { position:absolute;left:50%;top:46%;width:50px;height:50px;border:1px solid color-mix(in srgb,var(--xcss-c2) 48%,transparent);border-radius:50%;box-shadow:0 0 30px color-mix(in srgb,var(--xcss-c1) 20%,transparent);transform:translate(-50%,-50%); }\n.${id} .particle-caption { position:absolute;bottom:10px;left:0;right:0;text-align:center;color:#a49bb4;font:600 8px system-ui,sans-serif;letter-spacing:.16em; }`,
      retro: `.${id} .demo-retro { position:relative;overflow:hidden;width:min(100%,290px);min-height:130px;border:1px solid color-mix(in srgb,var(--xcss-c1) 68%,#383244);border-radius:12px;background:#11131a;color:var(--xcss-c1);font-family:ui-monospace,SFMono-Regular,monospace;box-shadow:0 0 25px color-mix(in srgb,var(--xcss-c1) 12%,transparent); }\n.${id} .retro-top { display:flex;align-items:center;gap:5px;padding:10px;border-bottom:1px solid #ffffff14;background:#ffffff05; }\n.${id} .retro-top>span { font-size:9px;color:var(--xcss-c2); }\n.${id} .retro-top small { margin-left:auto;color:#747d8b;font-size:7px;letter-spacing:.1em; }\n.${id} .retro-body { display:grid;gap:9px;padding:18px 14px;font-size:9px; }\n.${id} .retro-body strong { font-size:17px;letter-spacing:.05em; }\n.${id} .retro-body strong b { color:var(--xcss-c2); }\n.${id} .retro-caret { animation:${motionName} var(--xcss-duration) steps(2,end) infinite; }\n.${id} .retro-scanline { pointer-events:none;position:absolute;inset:-100% 0 0;background:linear-gradient(transparent 49%,color-mix(in srgb,var(--xcss-c1) 13%,transparent) 50%,transparent 51%);background-size:100% 6px;animation:${motionName} var(--xcss-duration) linear infinite;opacity:.4; }`
    };
    rules += (rulesByKind[effect.kind] || rulesByKind.card) + '\n';
    if (effect.familySlug === 'ripple-action') rules += `.${id} .demo-button { overflow:hidden; }\n.${id} .xcss-ripple { position:absolute;width:8px;height:8px;border-radius:50%;background:#ffffff90;transform:translate(-50%,-50%) scale(0);pointer-events:none;animation:${id}-ripple .58s ease-out forwards; }\n@keyframes ${id}-ripple { to { opacity:0; transform:translate(-50%,-50%) scale(23); } }\n`;
    if (effect.familySlug === 'magnetic-cta') rules += `.${id} .demo-button { will-change:transform; transition:transform .18s ease-out,box-shadow .25s; }\n`;
    if (effect.familySlug === 'parallax-orb') rules += `.${id} .demo-shape { animation:none; transition:transform .12s ease-out; }\n`;
    if (effect.familySlug === 'particle-halo') rules += `.${id} .demo-particle-scene i { transition:left .2s ease-out,top .2s ease-out; }\n`;
    const keyframes = {
      breathe: `0%,100% { transform:translateY(0) scale(1); filter:saturate(.9); } 50% { transform:translateY(-3px) scale(1.035); filter:saturate(1.2); }`,
      shimmer: `0% { background-position:180% 0; transform:translateX(-1px); } 100% { background-position:-80% 0; transform:translateX(1px); }`,
      spring: `0%,100% { transform:translateY(0) scale(1); } 45% { transform:translateY(-7px) scale(1.04); } 70% { transform:translateY(2px) scale(.985); }`,
      drift: `0% { transform:translate3d(-4px,3px,0) rotate(-4deg); } 50% { transform:translate3d(6px,-7px,0) rotate(4deg); } 100% { transform:translate3d(-2px,2px,0) rotate(-2deg); }`,
      snap: `0% { transform:scale(.94) translateY(3px); opacity:.7; } 55% { transform:scale(1.025) translateY(-2px); opacity:1; } 100% { transform:scale(1) translateY(0); opacity:1; }`
    }[effect.motion.key];
    rules += `@keyframes ${motionName} { ${keyframes} }\n@media (prefers-reduced-motion: reduce) { .${id} *, .${id} *::before, .${id} *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; transition-duration: .01ms !important; scroll-behavior: auto !important; } }\n`;
    return rules;
  }

  function createCatalog() {
    const catalog = [];
    let idNumber = 1;
    families.forEach((family, fi) => {
      styles.forEach((palette, pi) => {
        motions.forEach((motion, mi) => {
          directions.forEach((direction, di) => {
            const id = `XCSS-${String(idNumber).padStart(5,'0')}`;
            const slug = `${family.familySlug}-${palette.key}-${motion.key}-${direction.key}`;
            const difficulty = ((fi + pi + mi + di) % 7 < 3) ? 'Beginner' : (((fi * 2 + pi + di) % 5 < 3) ? 'Intermediate' : 'Advanced');
            const tags = [...new Set([...family.tags, palette.key, motion.key, direction.key, direction.label.toLowerCase()])];
            const categoriesForItem = [...new Set([family.primaryCategory, ...family.extraCategories])];
            const usesJS = ['ripple-action','magnetic-cta','cursor-spotlight','parallax-orb','particle-halo'].includes(family.familySlug);
            const effect = {
              id,
              idNumber,
              name: `${family.familyName} · ${palette.label} · ${motion.label} · ${direction.label}`,
              slug,
              description: `${family.description} Styled with ${palette.label.toLowerCase()} colors, ${motion.label.toLowerCase()} motion, and a ${direction.label.toLowerCase()} directional bias.`,
              category: family.primaryCategory,
              categories: categoriesForItem,
              tags,
              difficulty,
              type: usesJS ? 'CSS + JS' : 'CSS only',
              kind: family.kind,
              familySlug: family.familySlug,
              familyName: family.familyName,
              palette,
              motion,
              direction,
              html: '',
              css: '',
              javascript: usesJS ? buildJS(family.kind, family.familySlug) : '',
              preview: family.kind,
              features: [...new Set([family.motionClass, palette.label, motion.label, direction.label, family.is3d ? '3D transforms' : '2D composition'])],
              browserSupport: ['Chrome','Firefox','Safari','Edge'],
              createdAt: new Date(Date.UTC(2026, 9, 1 + ((idNumber - 1) % 14))).toISOString(),
              rating: Number((3.8 + (((fi * 13 + pi * 7 + mi * 11 + di) % 13) / 10)).toFixed(1)),
              ratingCount: ((fi * 31 + pi * 17 + mi * 13 + di * 7) % 87) + 3,
              saveCount: ((fi * 97 + pi * 23 + mi * 19 + di * 11) % 650) + 12,
              motionType: family.motionClass,
              cssOnly: !usesJS,
              interactive: family.interactive,
              is3d: family.is3d,
              style: palette.label,
              animationType: family.motionClass
            };
            effect.html = buildHTML(effect);
            effect.css = buildCSS(effect);
            catalog.push(effect);
            idNumber++;
          });
        });
      });
    });
    const newEffectsAPI = root.XCSSNewEffects || (typeof require === 'function' ? require('./new-effects.js') : null);
    if (newEffectsAPI && typeof newEffectsAPI.createNewEffects === 'function') {
      catalog.push(...newEffectsAPI.createNewEffects({ startId:idNumber, palettes:styles, motions, directions }));
    }
    return catalog;
  }

  function buildJS(kind, familySlug) {
    if (familySlug === 'ripple-action') return `// Click ripple, scoped to this component.\nconst root = document.querySelector('.xcss-effect-root');\nconst button = root?.querySelector('.demo-button');\nif (button) {\n  button.addEventListener('click', (event) => {\n    const rect = button.getBoundingClientRect();\n    const ripple = document.createElement('span');\n    ripple.className = 'xcss-ripple';\n    ripple.style.left = (event.clientX - rect.left) + 'px';\n    ripple.style.top = (event.clientY - rect.top) + 'px';\n    button.appendChild(ripple);\n    ripple.addEventListener('animationend', () => ripple.remove(), { once: true });\n  });\n}\n`;
    if (familySlug === 'magnetic-cta') return `// Subtle pointer-follow movement, scoped to this button.\nconst root = document.querySelector('.xcss-effect-root');\nconst button = root?.querySelector('.demo-button');\nif (button) {\n  button.addEventListener('pointermove', (event) => {\n    const rect = button.getBoundingClientRect();\n    const x = (event.clientX - rect.left) / rect.width - 0.5;\n    const y = (event.clientY - rect.top) / rect.height - 0.5;\n    button.style.transform = 'translate(' + (x * 7) + 'px, ' + (y * 5) + 'px)';\n  });\n  button.addEventListener('pointerleave', () => { button.style.transform = ''; });\n}\n`;
    if (familySlug === 'cursor-spotlight') return `// Pointer spotlight interaction, scoped to this preview.\nconst root = document.querySelector('.xcss-effect-root');\nconst scene = root?.querySelector('.demo-cursor-scene');\nif (scene) {\n  scene.addEventListener('pointermove', (event) => {\n    const rect = scene.getBoundingClientRect();\n    scene.style.setProperty('--pointer-x', (event.clientX - rect.left) + 'px');\n    scene.style.setProperty('--pointer-y', (event.clientY - rect.top) + 'px');\n  });\n}\n`;
    if (familySlug === 'parallax-orb') return `// Tiny parallax tilt, scoped to this scene.\nconst root = document.querySelector('.xcss-effect-root');\nconst scene = root?.querySelector('.demo-shape-scene');\nconst shape = root?.querySelector('.demo-shape');\nif (scene && shape) {\n  scene.addEventListener('pointermove', (event) => {\n    const rect = scene.getBoundingClientRect();\n    const x = (event.clientX - rect.left) / rect.width - 0.5;\n    const y = (event.clientY - rect.top) / rect.height - 0.5;\n    shape.style.transform = 'rotateX(' + (58 - y * 20) + 'deg) rotateZ(' + (-35 + x * 24) + 'deg) translateY(' + (-y * 4) + 'px)';\n  });\n  scene.addEventListener('pointerleave', () => { shape.style.transform = ''; });\n}\n`;
    if (familySlug === 'particle-halo') return `// Reposition decorative particles towards the pointer, within this preview only.\nconst root = document.querySelector('.xcss-effect-root');\nconst scene = root?.querySelector('.demo-particle-scene');\nif (scene) {\n  scene.addEventListener('pointermove', (event) => {\n    const rect = scene.getBoundingClientRect();\n    const x = (event.clientX - rect.left) / rect.width;\n    const y = (event.clientY - rect.top) / rect.height;\n    scene.querySelectorAll('i').forEach((dot, index) => {\n      const a = (index * 37 + 13) % 90;\n      const b = (index * 23 + 12) % 78;\n      dot.style.left = (a * 0.7 + x * 30) + '%';\n      dot.style.top = (b * 0.7 + y * 25) + '%';\n    });\n  });\n}\n`;
    return `// This effect is fully styled with CSS.\n// No JavaScript is required for its core visual behavior.\n`;
  }

  const XCSS = { categories, styles, motions, directions, families, variantCounts, createCatalog, buildCSS, buildHTML, innerMarkup, slugify };
  root.XCSSCatalog = XCSS;
  if (typeof module !== 'undefined' && module.exports) module.exports = XCSS;
})(typeof window !== 'undefined' ? window : globalThis);
