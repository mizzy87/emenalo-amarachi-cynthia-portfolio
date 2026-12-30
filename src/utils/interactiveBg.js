/**
 * Interactive Monochrome Editorial Coordinate Field
 * ---------------------------------------------------------------------------
 * A restrained, high-craft Swiss drafting & data-coordinate background
 * strictly aligned to the pure black-and-white palette (#000000 / #FFFFFF / #777777).
 *
 * - Responds smoothly to mouse movement, touch glides, click/tap calibration
 *   pulses, and subtle scroll drift.
 * - Sits strictly behind content & imagery (zero distortion to portraits or screenshots).
 * - Only renders canvases currently intersecting the viewport for 60fps efficiency.
 * - Respects prefers-reduced-motion and manual toggle state.
 */

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

export class InteractiveEditorialBackground {
  constructor() {
    this.layers = [];
    this.rafId = null;
    this.running = false;
    this.enabled = true;
    this.pointer = { x: -9999, y: -9999, active: false };
    this.pulses = [];
    this.scrollY = window.scrollY || 0;
    this.lastTime = 0;

    this.handlePointerMove = this.handlePointerMove.bind(this);
    this.handlePointerLeave = this.handlePointerLeave.bind(this);
    this.handlePointerDown = this.handlePointerDown.bind(this);
    this.handleScroll = this.handleScroll.bind(this);
    this.handleResize = this.handleResize.bind(this);
    this.handleVisibility = this.handleVisibility.bind(this);
    this.tick = this.tick.bind(this);

    this.intersectionObserver =
      'IntersectionObserver' in window
        ? new IntersectionObserver(
            (entries) => {
              for (const entry of entries) {
                const layer = this.layers.find((l) => l.canvas === entry.target);
                if (layer) layer.visible = entry.isIntersecting;
              }
            },
            { rootMargin: '120px 0px' }
          )
        : null;

    window.addEventListener('pointermove', this.handlePointerMove, { passive: true });
    window.addEventListener('pointerleave', this.handlePointerLeave, { passive: true });
    window.addEventListener('pointerdown', this.handlePointerDown, { passive: true });
    window.addEventListener('scroll', this.handleScroll, { passive: true });
    window.addEventListener('resize', this.handleResize, { passive: true });
    document.addEventListener('visibilitychange', this.handleVisibility);
  }

  prefersReducedMotion() {
    return (
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia(REDUCED_MOTION_QUERY).matches
    );
  }

  setEnabled(enabled) {
    this.enabled = Boolean(enabled);
    if (!this.enabled) {
      this.stop();
      this.drawStaticAll();
    } else {
      this.start();
    }
  }

  mount(root = document) {
    this.unmountLayers();
    const canvases = root.querySelectorAll('canvas.editorial-bg-canvas');
    canvases.forEach((canvas) => {
      const theme = canvas.getAttribute('data-bg-theme') === 'dark' ? 'dark' : 'light';
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const layer = {
        canvas,
        ctx,
        theme,
        width: 0,
        height: 0,
        dpr: 1,
        nodes: [],
        visible: true,
      };
      this.resizeLayer(layer);
      this.layers.push(layer);
      if (this.intersectionObserver) {
        this.intersectionObserver.observe(canvas);
      }
    });

    if (this.enabled && !this.prefersReducedMotion()) {
      this.start();
    } else {
      this.drawStaticAll();
    }
  }

  unmountLayers() {
    this.stop();
    if (this.intersectionObserver) {
      for (const layer of this.layers) {
        this.intersectionObserver.unobserve(layer.canvas);
      }
    }
    this.layers = [];
  }

  resizeLayer(layer) {
    const parent = layer.canvas.parentElement;
    if (!parent) return;
    const rect = parent.getBoundingClientRect();
    const width = Math.max(1, Math.floor(rect.width));
    const height = Math.max(1, Math.floor(rect.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    layer.width = width;
    layer.height = height;
    layer.dpr = dpr;
    layer.canvas.width = Math.floor(width * dpr);
    layer.canvas.height = Math.floor(height * dpr);
    layer.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Responsive Swiss drafting spacing
    const spacing = width < 480 ? 52 : width < 1024 ? 64 : 74;
    const cols = Math.ceil(width / spacing) + 1;
    const rows = Math.ceil(height / spacing) + 1;
    const offsetX = (width - (cols - 1) * spacing) * 0.5;
    const offsetY = (height - (rows - 1) * spacing) * 0.5;

    const nodes = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const bx = offsetX + c * spacing;
        const by = offsetY + r * spacing;
        nodes.push({
          bx,
          by,
          x: bx,
          y: by,
          vx: 0,
          vy: 0,
          phase: (r * 0.45 + c * 0.32),
          angle: 0,
        });
      }
    }
    layer.nodes = nodes;
    layer.spacing = spacing;
  }

  handleResize() {
    for (const layer of this.layers) {
      this.resizeLayer(layer);
    }
    if (!this.running) {
      this.drawStaticAll();
    }
  }

  handleScroll() {
    this.scrollY = window.scrollY || 0;
  }

  handlePointerMove(event) {
    this.pointer.x = event.clientX;
    this.pointer.y = event.clientY;
    this.pointer.active = true;
  }

  handlePointerLeave() {
    this.pointer.active = false;
  }

  handlePointerDown(event) {
    if (!this.enabled || this.prefersReducedMotion()) return;
    // Only emit subtle calibration pulse on clean clicks/taps
    this.pulses.push({
      clientX: event.clientX,
      clientY: event.clientY,
      start: performance.now(),
      duration: 680,
      maxRadius: window.innerWidth < 600 ? 110 : 155,
    });
    if (this.pulses.length > 4) {
      this.pulses.shift();
    }
  }

  handleVisibility() {
    if (document.hidden) {
      this.stop();
    } else if (this.enabled && !this.prefersReducedMotion() && this.layers.length) {
      this.start();
    }
  }

  start() {
    if (this.running || !this.layers.length) return;
    this.running = true;
    this.lastTime = performance.now();
    this.rafId = window.requestAnimationFrame(this.tick);
  }

  stop() {
    this.running = false;
    if (this.rafId !== null) {
      window.cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  drawStaticAll() {
    const now = performance.now();
    for (const layer of this.layers) {
      this.drawLayer(layer, now, true);
    }
  }

  tick(now) {
    if (!this.running) return;
    // Prune finished pulses
    this.pulses = this.pulses.filter((p) => now - p.start < p.duration);

    for (const layer of this.layers) {
      if (layer.visible) {
        this.drawLayer(layer, now, false);
      }
    }
    this.rafId = window.requestAnimationFrame(this.tick);
  }

  drawLayer(layer, now, isStatic) {
    const { ctx, width, height, nodes, theme } = layer;
    ctx.clearRect(0, 0, width, height);

    const rect = layer.canvas.getBoundingClientRect();
    const localPointerX = this.pointer.x - rect.left;
    const localPointerY = this.pointer.y - rect.top;
    const pointerInside =
      !isStatic &&
      this.pointer.active &&
      localPointerX > -160 &&
      localPointerX < width + 160 &&
      localPointerY > -160 &&
      localPointerY < height + 160;

    const influenceRadius = width < 640 ? 135 : 190;
    const influenceSq = influenceRadius * influenceRadius;
    const t = now * 0.00055;
    const scrollDrift = isStatic ? 0 : (this.scrollY % 240) * 0.035;

    // Pure monochrome ink channels
    const ink = theme === 'dark' ? '255, 255, 255' : '0, 0, 0';
    const baseAlpha = theme === 'dark' ? 0.13 : 0.1;
    const activeAlpha = theme === 'dark' ? 0.36 : 0.3;
    const lineAlphaMax = theme === 'dark' ? 0.2 : 0.16;

    const nearNodes = [];

    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      const waveX = isStatic ? 0 : Math.sin(t + n.phase) * 1.6;
      const waveY = isStatic ? 0 : Math.cos(t * 0.85 + n.phase) * 1.6 - scrollDrift;
      let targetX = n.bx + waveX;
      let targetY = n.by + waveY;
      let proximity = 0;
      let targetAngle = 0;

      if (pointerInside) {
        const dx = targetX - localPointerX;
        const dy = targetY - localPointerY;
        const distSq = dx * dx + dy * dy;

        if (distSq < influenceSq && distSq > 0.01) {
          const dist = Math.sqrt(distSq);
          proximity = 1 - dist / influenceRadius;
          const ease = proximity * proximity;
          const push = ease * 14;
          targetX += (dx / dist) * push;
          targetY += (dy / dist) * push;
          targetAngle = ease * (Math.PI * 0.25);

          if (nearNodes.length < 18) {
            nearNodes.push({ node: n, dist, proximity });
          }
        }
      }

      // Smooth damped spring response
      if (isStatic) {
        n.x = targetX;
        n.y = targetY;
        n.angle = 0;
      } else {
        n.x += (targetX - n.x) * 0.12;
        n.y += (targetY - n.y) * 0.12;
        n.angle += (targetAngle - n.angle) * 0.12;
      }

      // Draw crisp editorial registration crosshair (+)
      const alpha = baseAlpha + proximity * (activeAlpha - baseAlpha);
      const arm = 2.6 + proximity * 2.2;

      ctx.save();
      ctx.translate(n.x, n.y);
      if (n.angle > 0.005) ctx.rotate(n.angle);
      ctx.strokeStyle = `rgba(${ink}, ${alpha.toFixed(3)})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(-arm, 0);
      ctx.lineTo(arm, 0);
      ctx.moveTo(0, -arm);
      ctx.lineTo(0, arm);
      ctx.stroke();
      ctx.restore();
    }

    // Draw subtle analytical coordinate connectors near active pointer
    if (pointerInside && nearNodes.length > 0) {
      nearNodes.sort((a, b) => a.dist - b.dist);
      const topNodes = nearNodes.slice(0, 6);

      ctx.lineWidth = 0.75;
      for (let i = 0; i < topNodes.length; i++) {
        const item = topNodes[i];
        const a = item.proximity * lineAlphaMax;
        ctx.strokeStyle = `rgba(${ink}, ${a.toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(localPointerX, localPointerY);
        ctx.lineTo(item.node.x, item.node.y);
        ctx.stroke();

        // Connect neighboring top nodes to evoke a refined analytical coordinate triangulation
        if (i + 1 < topNodes.length) {
          const next = topNodes[i + 1];
          const pairAlpha = Math.min(item.proximity, next.proximity) * (lineAlphaMax * 0.75);
          ctx.strokeStyle = `rgba(${ink}, ${pairAlpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(item.node.x, item.node.y);
          ctx.lineTo(next.node.x, next.node.y);
          ctx.stroke();
        }
      }

      // Whisper-thin pointer coordinate reticle
      ctx.strokeStyle = `rgba(${ink}, ${(lineAlphaMax * 1.15).toFixed(3)})`;
      ctx.lineWidth = 0.85;
      ctx.beginPath();
      ctx.arc(localPointerX, localPointerY, 5, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Draw click/tap calibration rings
    if (!isStatic && this.pulses.length > 0) {
      for (const pulse of this.pulses) {
        const px = pulse.clientX - rect.left;
        const py = pulse.clientY - rect.top;
        if (px < -pulse.maxRadius || px > width + pulse.maxRadius || py < -pulse.maxRadius || py > height + pulse.maxRadius) {
          continue;
        }
        const progress = Math.min(1, (now - pulse.start) / pulse.duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        const radius = 8 + eased * pulse.maxRadius;
        const alpha = (1 - progress) * (theme === 'dark' ? 0.28 : 0.22);

        ctx.strokeStyle = `rgba(${ink}, ${alpha.toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(px, py, radius, 0, Math.PI * 2);
        ctx.stroke();
      }
    }
  }
}
