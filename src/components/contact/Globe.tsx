import { useEffect, useRef } from "react";
import type { FeatureCollection, Polygon } from "geojson";

const radians = Math.PI / 180;
const point = (lng: number, lat: number) => [
  Math.sin(lng * radians) * Math.cos(lat * radians),
  Math.sin(lat * radians),
  Math.cos(lng * radians) * Math.cos(lat * radians),
];
const grid = [
  ...Array.from({length: 12}, (_, i) =>
    Array.from({length: 91}, (_, j) => point(i * 30, j * 2 - 90))),
  ...Array.from({length: 5}, (_, i) =>
    Array.from({length: 181}, (_, j) => point(j * 2, i * 30 - 60))),
];

type Position = {lat: number; lng: number};
type Marker = Position & {intensity: number};
type Props = {
  zh: boolean;
  preview: boolean;
  note?: {position?: Position | null};
  bubble: React.RefObject<HTMLDivElement | null>;
};

export function Globe({ zh, preview, note, bubble }: Props) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const locate = useRef<(position?: Position | null) => void>(() => {});
  useEffect(() => {
    const el = canvas.current!;
    const ctx = el.getContext("2d");
    if (!ctx) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const controller = new AbortController();
    let coast: number[][][] = [];
    let yaw = -1.85, tilt = .48;
    let markers: Marker[] = [];
    let anchor: Position | null = null;
    let target: Position | null = null;
    let holdUntil = 0;
    locate.current = position => {
      anchor = position ?? null;
      target = null;
      if (anchor) {
        const lat = anchor.lat * radians;
        const depth = Math.cos(lat) * Math.cos(anchor.lng * radians + yaw) * Math.cos(tilt)
          + Math.sin(lat) * Math.sin(tilt);
        if (depth < .78) target = anchor;
        holdUntil = performance.now() + 10000;
      }
      update();
    };
    if (preview) {
      markers = [
        {lat:22,lng:114,intensity:.95}, {lat:31,lng:121,intensity:.55},
        {lat:1,lng:104,intensity:.24}, {lat:51,lng:0,intensity:.68},
        {lat:-38,lng:145,intensity:.34}, {lat:49,lng:-123,intensity:.15},
      ];
    } else {
      fetch("/api/visits", {signal: controller.signal})
        .then(res => res.ok ? res.json() : [])
        .then(data => {
          if (!controller.signal.aborted && Array.isArray(data)) {
            markers = data;
            update();
          }
        }).catch(() => {});
    }
    let last = 0, frame = 0;
    let drag: {x: number; y: number} | null = null;

    function draw(now: number) {
      if (!ctx) return;
      if (target) {
        const angle = -target.lng * radians - yaw;
        const dx = Math.atan2(Math.sin(angle), Math.cos(angle));
        const dy = target.lat * radians - tilt;
        const ease = motion.matches ? 1 : 1 - Math.exp(-Math.min(now - last, 60) / 190);
        yaw += dx * ease;
        tilt += dy * ease;
        if (motion.matches || Math.abs(dx) + Math.abs(dy) < .004) {
          target = null;
          holdUntil = now + 9000;
        }
      } else if (!drag && !motion.matches && now > holdUntil) yaw += Math.min(now - last, 64) * .000055;
      last = now;
      const s = Math.sin(yaw), c = Math.cos(yaw);
      const a = Math.sin(tilt), b = Math.cos(tilt);
      ctx.clearRect(0, 0, 1200, 1200);
      for (const lines of [grid, coast]) {
        ctx.beginPath();
        for (const line of lines) {
          let pen = false;
          for (const [x, y, z] of line) {
            const depth = z * c - x * s;
            if (depth * b + y * a <= 0) {
              pen = false;
              continue;
            }
            const u = 600 + 584 * (x * c + z * s);
            const v = 600 - 584 * (y * b - depth * a);
            if (pen) ctx.lineTo(u, v);
            else ctx.moveTo(u, v);
            pen = true;
          }
        }
        ctx.strokeStyle = lines === grid ? "#c0dfff30" : "#d9edffcd";
        ctx.lineWidth = lines === grid ? 1 : 1.8;
        ctx.stroke();
      }
      function project(position: Position) {
        const [x, y, z] = point(position.lng, position.lat);
        const depth = z * c - x * s;
        return {
          front: depth * b + y * a > 0,
          u: 584 * (x * c + z * s),
          v: -584 * (y * b - depth * a),
        };
      }
      const lights = anchor && !markers.some(m => m.lat === anchor?.lat && m.lng === anchor.lng)
        ? [...markers, {...anchor, intensity: .15}] : markers;
      lights.forEach((marker, i) => {
        const p = project(marker);
        if (!p.front) return;
        const u = 600 + p.u, v = 600 + p.v;
        const radius = 13 + 35 * marker.intensity + (motion.matches ? 0 : 1.5 * Math.sin(now / 850 + i));
        const glow = ctx.createRadialGradient(u,v,0,u,v,radius);
        glow.addColorStop(0, "#fff7da");
        glow.addColorStop(.18, "#ffbd78");
        glow.addColorStop(1, "#ff773300");
        ctx.globalAlpha = .55 + .45 * marker.intensity;
        ctx.fillStyle = glow;
        ctx.fillRect(u-radius,v-radius,2*radius,2*radius);
        ctx.globalAlpha = 1;
      });
      const label = bubble.current;
      if (label && anchor) {
        const p = project(anchor);
        const scale = el.clientWidth / 1200;
        const limit = Math.max(0, (window.innerWidth - label.offsetWidth) / 2 - 10);
        const x = Math.max(-limit, Math.min(limit, p.u * scale));
        label.style.translate = `${x}px ${p.v * scale}px`;
        label.style.visibility = p.front ? "visible" : "hidden";
      }
      if (!motion.matches && !drag) frame = requestAnimationFrame(draw);
    }
    function update() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(draw);
    }
    // Natural Earth, 1:110m land polygons, public domain.
    fetch("/data/ne_110m_land.geojson", {signal: controller.signal})
      .then(response => response.json())
      .then((data: FeatureCollection<Polygon>) => {
        if (controller.signal.aborted) return;
        coast = data.features.flatMap(f => f.geometry.coordinates.map(
          ring => ring.map(([lng, lat]) => point(lng, lat))
        ));
        update();
      })
      .catch(error => { if (!controller.signal.aborted) console.error(error); });

    function turn(dx: number, dy: number) {
      target = null;
      yaw += dx;
      tilt = Math.max(-1.57, Math.min(1.57, tilt + dy));
      update();
    }
    const options = {signal: controller.signal};
    el.addEventListener("pointerdown", e => {
      el.setPointerCapture(e.pointerId);
      drag = {x: e.clientX, y: e.clientY};
    }, options);
    el.addEventListener("pointermove", e => {
      if (!drag) return;
      const k = 3 / el.clientWidth;
      turn((e.clientX - drag.x) * k, (e.clientY - drag.y) * k);
      drag = {x: e.clientX, y: e.clientY};
    }, options);
    el.addEventListener("lostpointercapture", () => { drag = null; update(); }, options);
    el.addEventListener("keydown", e => {
      if (!e.key.startsWith("Arrow")) return;
      e.preventDefault();
      turn(e.key === "ArrowLeft" ? -.2 : e.key === "ArrowRight" ? .2 : 0,
        e.key === "ArrowUp" ? -.2 : e.key === "ArrowDown" ? .2 : 0);
    }, options);
    motion.addEventListener("change", update, options);
    update();
    return () => {
      controller.abort();
      cancelAnimationFrame(frame);
    };
  }, [preview, bubble]);

  useEffect(() => { locate.current(note?.position); }, [note]);
  return <canvas ref={canvas} width={1200} height={1200} tabIndex={0}
    aria-label={zh ? "拖动或用方向键旋转地球" : "Drag or use arrow keys to rotate Earth"} />;
}
