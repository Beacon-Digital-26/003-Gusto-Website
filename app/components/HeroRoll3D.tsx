"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { images } from "../lib/site-data";

type Three = typeof import("three");

type HeroRoll3DProps = {
  alt: string;
  sizes: string;
  className?: string;
};

// Label canvas is sized to the label's unwrapped proportions (2πr : height).
const LABEL_W = 2048;
const LABEL_H = 1034;
const ROLL_RADIUS = 0.82;
const ROLL_LENGTH = 3.8;
// Radians of spin per viewport height scrolled.
const SPIN_PER_VIEWPORT = Math.PI * 1.5;

/**
 * Procedural 3D garbage-bag roll that spins around its own axis as the page
 * scrolls. The static PNG is server-rendered for LCP and stays as the fallback
 * for reduced motion or missing WebGL.
 */
export function HeroRoll3D({ alt, sizes, className = "" }: HeroRoll3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cancelled = false;
    let dispose: (() => void) | undefined;

    (async () => {
      const [THREE, { RoomEnvironment }, logo] = await Promise.all([
        import("three"),
        import("three/addons/environments/RoomEnvironment.js"),
        loadImage(images.logo),
        document.fonts.ready,
      ]);
      if (cancelled) return;

      dispose = mountScene(THREE, RoomEnvironment, mount, logo, () =>
        setReady(true),
      );
    })().catch(() => {
      // Keep the static image if WebGL or assets fail.
    });

    return () => {
      cancelled = true;
      dispose?.();
    };
  }, []);

  return (
    <div role="img" aria-label={alt} className={`relative ${className}`}>
      <Image
        src={images.heroProduct}
        alt=""
        fill
        sizes={sizes}
        preload
        className={`object-contain transition-opacity duration-500 ${
          ready ? "opacity-0" : "opacity-100"
        }`}
      />
      <div
        ref={mountRef}
        aria-hidden="true"
        className={`absolute inset-0 transition-opacity duration-500 ${
          ready ? "opacity-100" : "opacity-0"
        }`}
      />
    </div>
  );
}

function loadImage(src: string) {
  const img = new window.Image();
  img.src = src;
  return img.decode().then(() => img);
}

function mountScene(
  THREE: Three,
  RoomEnvironment: typeof import("three/addons/environments/RoomEnvironment.js").RoomEnvironment,
  mount: HTMLDivElement,
  logo: HTMLImageElement,
  onReady: () => void,
) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.domElement.style.width = "100%";
  renderer.domElement.style.height = "100%";
  mount.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envMap = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envMap;
  scene.environmentIntensity = 0.55;

  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 50);
  camera.position.set(0, 0, 8.4);

  const key = new THREE.DirectionalLight(0xffffff, 2.2);
  key.position.set(-4, 5, 6);
  const rim = new THREE.DirectionalLight(0xffd2a6, 2.5);
  rim.position.set(5, 2, -4);
  const fill = new THREE.DirectionalLight(0xffffff, 0.6);
  fill.position.set(3, -2, 4);
  scene.add(key, rim, fill);

  const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();
  const makeTexture = (canvas: HTMLCanvasElement, srgb = true) => {
    const texture = new THREE.CanvasTexture(canvas);
    if (srgb) texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = maxAnisotropy;
    return texture;
  };

  const labelTexture = makeTexture(drawLabel(logo));
  const filmCanvas = drawFilm();
  const filmTexture = makeTexture(filmCanvas);
  const filmBump = makeTexture(filmCanvas, false);
  const capTexture = makeTexture(drawCap());

  const labelMaterial = new THREE.MeshStandardMaterial({
    map: labelTexture,
    roughness: 0.38,
    metalness: 0.15,
  });
  const filmMaterial = new THREE.MeshStandardMaterial({
    map: filmTexture,
    bumpMap: filmBump,
    bumpScale: 1.5,
    roughness: 0.42,
    metalness: 0.1,
    side: THREE.DoubleSide,
  });
  const capMaterial = new THREE.MeshStandardMaterial({
    map: capTexture,
    color: 0x6a6a6a,
    roughness: 0.7,
    metalness: 0.05,
  });

  const half = ROLL_LENGTH / 2;
  const bottomBand = 0.5;
  const topBand = 0.7;
  const labelLength = ROLL_LENGTH - bottomBand - topBand;
  const filmRadius = ROLL_RADIUS;

  const spin = new THREE.Group();

  // thetaStart = π puts the label's horizontal centre on the front.
  const label = new THREE.Mesh(
    new THREE.CylinderGeometry(ROLL_RADIUS, ROLL_RADIUS, labelLength, 128, 1, true, Math.PI),
    labelMaterial,
  );
  label.position.y = -half + bottomBand + labelLength / 2;

  const edgeTube = 0.04;

  // Bands stop at the rounded edges' widest point so nothing sticks out.
  const bottom = new THREE.Mesh(
    new THREE.CylinderGeometry(filmRadius, filmRadius, bottomBand - edgeTube, 128, 1, true),
    filmMaterial,
  );
  bottom.position.y = -half + edgeTube + (bottomBand - edgeTube) / 2;

  const top = new THREE.Mesh(
    new THREE.CylinderGeometry(filmRadius, filmRadius, topBand - edgeTube, 128, 1, true),
    filmMaterial,
  );
  top.position.y = half - edgeTube - (topBand - edgeTube) / 2;

  const edgeGeometry = new THREE.TorusGeometry(filmRadius - edgeTube, edgeTube, 16, 128);
  const topEdge = new THREE.Mesh(edgeGeometry, filmMaterial);
  topEdge.rotation.x = Math.PI / 2;
  topEdge.position.y = half - edgeTube;
  const bottomEdge = topEdge.clone();
  bottomEdge.position.y = -half + edgeTube;

  const capGeometry = new THREE.CircleGeometry(filmRadius - edgeTube, 96);
  const topCap = new THREE.Mesh(capGeometry, capMaterial);
  topCap.rotation.x = -Math.PI / 2;
  topCap.position.y = half;
  const bottomCap = new THREE.Mesh(capGeometry, capMaterial);
  bottomCap.rotation.x = Math.PI / 2;
  bottomCap.position.y = -half;

  spin.add(label, bottom, top, topEdge, bottomEdge, topCap, bottomCap);

  // Match the PNG pose: top end leaning right and towards the viewer.
  const tilt = new THREE.Group();
  tilt.rotation.set(0.32, 0, -0.5, "ZXY");
  tilt.add(spin);
  scene.add(tilt);

  // Matches Tailwind's md breakpoint, where the hero becomes two columns.
  const desktop = window.matchMedia("(min-width: 768px)");

  const scrolledDistance = () => {
    if (desktop.matches) return window.scrollY;
    const { top, height } = mount.getBoundingClientRect();
    return Math.max(0, window.innerHeight / 2 - (top + height / 2));
  };

  const targetAngle = () =>
    (scrolledDistance() / window.innerHeight) * SPIN_PER_VIEWPORT;

  let current = targetAngle();
  let needsRender = true;
  let visible = true;
  let frame = 0;
  let announced = false;

  const tick = () => {
    frame = 0;
    const target = targetAngle();
    const delta = target - current;
    const settled = Math.abs(delta) < 0.0005;
    if (delta !== 0) {
      current = settled ? target : current + delta * 0.12;
      needsRender = true;
    }
    if (needsRender) {
      spin.rotation.y = current;
      renderer.render(scene, camera);
      needsRender = false;
      if (!announced) {
        announced = true;
        onReady();
      }
    }
    if (!settled) schedule();
  };

  const schedule = () => {
    if (!frame && visible) frame = requestAnimationFrame(tick);
  };

  const resize = () => {
    const { clientWidth: w, clientHeight: h } = mount;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    needsRender = true;
    schedule();
  };

  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(mount);

  const intersectionObserver = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    schedule();
  });
  intersectionObserver.observe(mount);

  window.addEventListener("scroll", schedule, { passive: true });
  resize();

  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener("scroll", schedule);
    resizeObserver.disconnect();
    intersectionObserver.disconnect();
    scene.traverse((object) => {
      if (object instanceof THREE.Mesh) object.geometry.dispose();
    });
    for (const material of [labelMaterial, filmMaterial, capMaterial]) {
      material.dispose();
    }
    for (const texture of [labelTexture, filmTexture, filmBump, capTexture, envMap]) {
      texture.dispose();
    }
    pmrem.dispose();
    renderer.dispose();
    renderer.domElement.remove();
  };
}

function createCanvas(width: number, height: number) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  return [canvas, canvas.getContext("2d")!] as const;
}

/** Text running along the roll's length, read bottom-to-top like the PNG. */
function axialText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  font: string,
  color: string,
  maxLength?: number,
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(-Math.PI / 2);
  ctx.font = font;
  ctx.fillStyle = color;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  if (maxLength) {
    const width = ctx.measureText(text).width;
    if (width > maxLength) ctx.scale(maxLength / width, 1);
  }
  ctx.fillText(text, 0, 0);
  ctx.restore();
}

function axialImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  x: number,
  y: number,
  length: number,
) {
  const thickness = (length * img.naturalHeight) / img.naturalWidth;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(-Math.PI / 2);
  ctx.drawImage(img, -length / 2, -thickness / 2, length, thickness);
  ctx.restore();
}

function drawHexPattern(ctx: CanvasRenderingContext2D, width: number, height: number) {
  // Column count divides the width so the pattern wraps seamlessly.
  const hexW = width / 64;
  const size = hexW / Math.sqrt(3);
  const rowH = size * 1.5;
  ctx.strokeStyle = "#2a2a2a";
  ctx.lineWidth = 2;
  for (let row = -1; row * rowH < height + size; row++) {
    for (let col = -1; col * hexW < width + hexW; col++) {
      const cx = col * hexW + (row % 2 ? hexW / 2 : 0);
      const cy = row * rowH;
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const angle = (Math.PI / 180) * (60 * i - 30);
        const px = cx + size * 0.88 * Math.cos(angle);
        const py = cy + size * 0.88 * Math.sin(angle);
        if (i) ctx.lineTo(px, py);
        else ctx.moveTo(px, py);
      }
      ctx.closePath();
      ctx.stroke();
    }
  }
}

function drawLabel(logo: HTMLImageElement) {
  const [canvas, ctx] = createCanvas(LABEL_W, LABEL_H);
  const W = LABEL_W;
  const H = LABEL_H;
  const rootStyle = getComputedStyle(document.documentElement);
  const display = rootStyle.getPropertyValue("--font-archivo") || "Arial";
  const sans = rootStyle.getPropertyValue("--font-poppins") || "Arial";
  ctx.fontStretch = "expanded";

  ctx.fillStyle = "#121212";
  ctx.fillRect(0, 0, W, H);
  drawHexPattern(ctx, W, H);

  // Back of the roll (wraps across the texture seam at x = 0 / W).
  axialImage(ctx, logo, 200, H / 2, 380);
  axialText(ctx, "TECHNOLOGY & FORMULATION BY", 320, H / 2, `600 26px ${sans}`, "#bdbdbd", H * 0.8);
  axialText(ctx, "HENG HENG PLASTIC TRADING MALAYSIA", 360, H / 2, `700 26px ${sans}`, "#ffffff", H * 0.8);
  axialText(ctx, "3-LAYER FILM  ·  HOLDS 35KG", W - 220, H / 2, `900 44px ${display}`, "#ff7a00", H * 0.85);
  axialText(ctx, "WATER RESISTANT", W - 150, H / 2, `700 30px ${sans}`, "#e5e5e5", H * 0.7);

  // Red claims strip.
  ctx.fillStyle = "#e3261b";
  ctx.beginPath();
  ctx.moveTo(560, H * 0.5);
  ctx.lineTo(680, H * 0.42);
  ctx.lineTo(680, H);
  ctx.lineTo(560, H);
  ctx.closePath();
  ctx.fill();
  axialText(ctx, "✓ LEAK PROOF", 598, H * 0.76, `800 30px ${sans}`, "#ffffff", H * 0.42);
  axialText(ctx, "✓ TEAR RESISTANT", 642, H * 0.72, `800 30px ${sans}`, "#ffffff", H * 0.5);

  // Orange flame band with the logo.
  const band = ctx.createLinearGradient(700, 0, 900, 0);
  band.addColorStop(0, "#ffd400");
  band.addColorStop(0.45, "#ff7a00");
  band.addColorStop(1, "#e3261b");
  ctx.fillStyle = band;
  ctx.beginPath();
  ctx.moveTo(730, 0);
  ctx.lineTo(905, 0);
  ctx.lineTo(880, H);
  ctx.lineTo(705, H);
  ctx.closePath();
  ctx.fill();
  axialImage(ctx, logo, 805, H * 0.4, 380);

  axialText(ctx, "HEAVY DUTY", 1000, H / 2, `900 128px ${display}`, "#ffffff", H * 0.86);
  axialText(ctx, "Garbage Bag", 1100, H * 0.56, `italic 600 68px Georgia, serif`, "#d9d9d9", H * 0.6);

  // Silver information panel.
  const silver = ctx.createLinearGradient(1160, 0, 1620, 0);
  silver.addColorStop(0, "#f4f4f4");
  silver.addColorStop(0.5, "#bfbfbf");
  silver.addColorStop(1, "#e8e8e8");
  ctx.fillStyle = silver;
  ctx.beginPath();
  ctx.moveTo(1190, 0);
  ctx.lineTo(1620, 0);
  ctx.lineTo(1620, H);
  ctx.lineTo(1160, H);
  ctx.closePath();
  ctx.fill();
  axialText(ctx, "EXTREMELY TEAR PROOF", 1215, H * 0.38, `800 38px ${sans}`, "#1f1f1f", H * 0.62);
  axialText(ctx, "MULTI-LAYER STRENGTH", 1258, H * 0.38, `600 30px ${sans}`, "#333333", H * 0.55);

  // Quality badge.
  const badgeX = 1440;
  const badgeY = H * 0.26;
  const ring = ctx.createRadialGradient(badgeX, badgeY, 20, badgeX, badgeY, 110);
  ring.addColorStop(0, "#4a4a4a");
  ring.addColorStop(1, "#111111");
  ctx.fillStyle = ring;
  ctx.beginPath();
  ctx.arc(badgeX, badgeY, 105, 0, Math.PI * 2);
  ctx.fill();
  ctx.lineWidth = 6;
  ctx.strokeStyle = "#9a9a9a";
  ctx.stroke();
  ctx.fillStyle = "#e3261b";
  ctx.fillRect(badgeX - 50, badgeY - 95, 100, 190);
  axialText(ctx, "PREMIUM", badgeX - 18, badgeY, `900 34px ${display}`, "#ffffff", 170);
  axialText(ctx, "QUALITY", badgeX + 22, badgeY, `900 34px ${display}`, "#ffffff", 170);

  // Size box.
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.roundRect(1300, H * 0.58, 230, H * 0.39, 18);
  ctx.fill();
  axialText(ctx, "XXL size", 1385, H * 0.775, `italic 900 76px ${display}`, "#1e2a5a", H * 0.35);
  axialText(ctx, "10 pcs", 1465, H * 0.775, `700 42px ${sans}`, "#222222", H * 0.3);

  // Metallic trims where the label meets the film.
  for (const y of [0, H - 10]) {
    const trim = ctx.createLinearGradient(0, y, 0, y + 10);
    trim.addColorStop(0, "#d0d0d0");
    trim.addColorStop(1, "#6b6b6b");
    ctx.fillStyle = trim;
    ctx.fillRect(0, y, W, 10);
  }

  return canvas;
}

function drawFilm() {
  const [canvas, ctx] = createCanvas(64, 256);
  for (let y = 0; y < 256; y += 4) {
    const shade = 14 + Math.round(Math.random() * 18);
    ctx.fillStyle = `rgb(${shade},${shade},${shade})`;
    ctx.fillRect(0, y, 64, 4);
  }
  return canvas;
}

function drawCap() {
  const size = 512;
  const [canvas, ctx] = createCanvas(size, size);
  const c = size / 2;
  ctx.fillStyle = "#0b0b0b";
  ctx.fillRect(0, 0, size, size);
  ctx.lineWidth = 2.5;
  for (let r = 40; r < c; r += 5) {
    const shade = 18 + Math.round(Math.random() * 24);
    ctx.strokeStyle = `rgb(${shade},${shade},${shade})`;
    ctx.beginPath();
    ctx.ellipse(c, c, r, r * (0.98 + Math.random() * 0.04), Math.random(), 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.fillStyle = "#000000";
  ctx.beginPath();
  ctx.arc(c, c, 34, 0, Math.PI * 2);
  ctx.fill();
  return canvas;
}
