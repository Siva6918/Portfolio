import React, { useEffect, useRef, useState, useCallback } from 'react';
import { RotateCw, ZoomIn, ZoomOut, RefreshCw, Box } from 'lucide-react';

// Procedural 3D quad-mesh builder (lathe revolution around Y axis)
function buildLatheMesh(profile, segments = 20, colorFn = null) {
  const verts = [];
  const faces = [];
  const ringCount = profile.length;

  for (let i = 0; i < ringCount; i++) {
    const [r, y, tag] = profile[i];
    for (let j = 0; j < segments; j++) {
      const theta = (j / segments) * Math.PI * 2;
      verts.push({
        x: Math.cos(theta) * r,
        y,
        z: Math.sin(theta) * r,
        tag: tag || 'body',
      });
    }
  }

  for (let i = 0; i < ringCount - 1; i++) {
    for (let j = 0; j < segments; j++) {
      const nextJ = (j + 1) % segments;
      const a = i * segments + j;
      const b = i * segments + nextJ;
      const c = (i + 1) * segments + nextJ;
      const d = (i + 1) * segments + j;
      const tag = profile[i][2] || 'body';
      const baseColor = colorFn ? colorFn(tag, i, j) : [194, 89, 63];
      faces.push({ idx: [a, b, c, d], color: baseColor, tag });
    }
  }

  return { verts, faces, quads: faces.length, vertCount: verts.length };
}

const MODELS = {
  vessel: {
    id: 'vessel',
    name: 'Terracotta Apothecary Vessel',
    software: 'Blender 4.2 · Quad Topology + NPR Shader',
    build: () =>
      buildLatheMesh(
        [
          [0.01, -1.15, 'base'],
          [0.52, -1.15, 'base'],
          [0.64, -0.95, 'body'],
          [0.86, -0.45, 'body'],
          [0.90, 0.05, 'body'],
          [0.74, 0.45, 'body'],
          [0.42, 0.68, 'neck'],
          [0.48, 0.80, 'rim'],
          [0.38, 0.82, 'rim'],
          [0.44, 0.94, 'lid'],
          [0.24, 1.06, 'lid'],
          [0.14, 1.18, 'knob'],
          [0.01, 1.22, 'knob'],
        ],
        22,
        (tag) => {
          if (tag === 'lid' || tag === 'knob') return [218, 165, 92];
          if (tag === 'rim') return [229, 220, 203];
          return [194, 89, 63];
        }
      ),
  },
  lantern: {
    id: 'lantern',
    name: 'Ceramic & Timber Lantern',
    software: 'Cinema 4D / Blender · Faceted LookDev',
    build: () =>
      buildLatheMesh(
        [
          [0.01, -1.15, 'timber'],
          [0.68, -1.15, 'timber'],
          [0.72, -0.98, 'timber'],
          [0.56, -0.90, 'ceramic'],
          [0.58, -0.15, 'glow'],
          [0.58, 0.42, 'glow'],
          [0.64, 0.48, 'timber'],
          [0.88, 0.62, 'roof'],
          [0.52, 0.92, 'roof'],
          [0.20, 1.12, 'brass'],
          [0.01, 1.20, 'brass'],
        ],
        8,
        (tag) => {
          if (tag === 'glow') return [245, 178, 72];
          if (tag === 'timber' || tag === 'roof') return [124, 82, 52];
          if (tag === 'brass') return [212, 168, 86];
          return [61, 107, 88];
        }
      ),
  },
  telescope: {
    id: 'telescope',
    name: 'Brass & Timber Telescope',
    software: '3ds Max / Blender · Hard-Surface Stylized',
    build: () =>
      buildLatheMesh(
        [
          [0.01, -1.25, 'brass'],
          [0.22, -1.25, 'brass'],
          [0.26, -0.95, 'timber'],
          [0.32, -0.35, 'timber'],
          [0.36, -0.32, 'brass'],
          [0.36, -0.22, 'brass'],
          [0.42, 0.35, 'timber'],
          [0.48, 0.38, 'brass'],
          [0.48, 0.50, 'brass'],
          [0.56, 1.05, 'timber'],
          [0.60, 1.12, 'brass'],
          [0.54, 1.18, 'lens'],
          [0.01, 1.16, 'lens'],
        ],
        16,
        (tag) => {
          if (tag === 'brass') return [214, 166, 78];
          if (tag === 'lens') return [74, 134, 152];
          return [139, 90, 43];
        }
      ),
  },
};

const SHADING_MODES = [
  { id: 'wireframe', label: 'Wireframe', dot: '#e2e8f0' },
  { id: 'clay', label: 'Clay Matcap', dot: '#c2593f' },
  { id: 'npr', label: 'NPR Toon', dot: '#f59e0b' },
  { id: 'lookdev', label: 'LookDev', dot: '#3d6b58' },
];

const BlenderViewport3D = () => {
  const canvasRef = useRef(null);
  const [modelKey, setModelKey] = useState('vessel');
  const [shading, setShading] = useState('npr');
  const [autoRotate, setAutoRotate] = useState(true);
  const [zoom, setZoom] = useState(1);

  const rotRef = useRef({ rx: 0.34, ry: 0.65 });
  const dragRef = useRef({ active: false, lastX: 0, lastY: 0 });
  const zoomRef = useRef(1);
  zoomRef.current = zoom;

  const modelDef = MODELS[modelKey];
  const meshRef = useRef(null);
  meshRef.current = modelDef.build();

  const drawScene = useCallback(() => {
    const canvas = canvasRef.current;
    const mesh = meshRef.current;
    if (!canvas || !mesh) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;

    // Blender-style dark slate viewport background
    const bgGrad = ctx.createRadialGradient(w * 0.5, h * 0.45, 20, w * 0.5, h * 0.5, w * 0.65);
    bgGrad.addColorStop(0, '#2c2932');
    bgGrad.addColorStop(1, '#18161c');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, w, h);

    const { rx, ry } = rotRef.current;
    const cosX = Math.cos(rx);
    const sinX = Math.sin(rx);
    const cosY = Math.cos(ry);
    const sinY = Math.sin(ry);
    const scale = Math.min(w, h) * 0.29 * zoomRef.current;
    const cx = w * 0.5;
    const cy = h * 0.52;

    const project = (vx, vy, vz) => {
      const x1 = vx * cosY - vz * sinY;
      const z1 = vx * sinY + vz * cosY;
      const y2 = vy * cosX - z1 * sinX;
      const z2 = vy * sinX + z1 * cosX;
      const persp = 4.2 / (4.2 - z2);
      return {
        sx: cx + x1 * scale * persp,
        sy: cy - y2 * scale * persp,
        z: z2,
        wx: x1,
        wy: y2,
        wz: z2,
      };
    };

    // Blender-style perspective ground grid
    ctx.lineWidth = 1;
    for (let g = -4; g <= 4; g++) {
      const p1 = project(g * 0.45, -1.18, -1.8);
      const p2 = project(g * 0.45, -1.18, 1.8);
      ctx.strokeStyle = g === 0 ? 'rgba(61, 158, 108, 0.45)' : 'rgba(255, 255, 255, 0.06)';
      ctx.beginPath();
      ctx.moveTo(p1.sx, p1.sy);
      ctx.lineTo(p2.sx, p2.sy);
      ctx.stroke();

      const p3 = project(-1.8, -1.18, g * 0.45);
      const p4 = project(1.8, -1.18, g * 0.45);
      ctx.strokeStyle = g === 0 ? 'rgba(194, 89, 63, 0.5)' : 'rgba(255, 255, 255, 0.06)';
      ctx.beginPath();
      ctx.moveTo(p3.sx, p3.sy);
      ctx.lineTo(p4.sx, p4.sy);
      ctx.stroke();
    }

    const projectedVerts = mesh.verts.map((v) => project(v.x, v.y, v.z));

    // Painter's algorithm depth sort
    const sortedFaces = mesh.faces
      .map((face) => {
        const pts = face.idx.map((i) => projectedVerts[i]);
        const avgZ = (pts[0].z + pts[1].z + pts[2].z + pts[3].z) * 0.25;
        // Face normal in view space
        const ux = pts[1].wx - pts[0].wx;
        const uy = pts[1].wy - pts[0].wy;
        const uz = pts[1].wz - pts[0].wz;
        const vx = pts[2].wx - pts[0].wx;
        const vy = pts[2].wy - pts[0].wy;
        const vz = pts[2].wz - pts[0].wz;
        let nx = uy * vz - uz * vy;
        let ny = uz * vx - ux * vz;
        let nz = ux * vy - uy * vx;
        const len = Math.hypot(nx, ny, nz) || 1;
        nx /= len;
        ny /= len;
        nz /= len;
        return { face, pts, avgZ, nx, ny, nz };
      })
      .sort((a, b) => a.avgZ - b.avgZ);

    // Warm top-left key light direction
    const lx = -0.55;
    const ly = 0.65;
    const lz = 0.52;

    for (const item of sortedFaces) {
      const { face, pts, nx, ny, nz } = item;
      if (shading !== 'wireframe' && nz < -0.18) continue;

      const dot = Math.max(0, nx * lx + ny * ly + nz * lz);
      const rim = Math.pow(Math.max(0, 1 - Math.abs(nz)), 2.2) * 0.32;

      ctx.beginPath();
      ctx.moveTo(pts[0].sx, pts[0].sy);
      ctx.lineTo(pts[1].sx, pts[1].sy);
      ctx.lineTo(pts[2].sx, pts[2].sy);
      ctx.lineTo(pts[3].sx, pts[3].sy);
      ctx.closePath();

      if (shading === 'wireframe') {
        ctx.fillStyle = 'rgba(24, 22, 28, 0.18)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(245, 158, 11, 0.65)';
        ctx.lineWidth = 0.9;
        ctx.stroke();
      } else if (shading === 'clay') {
        const shade = 0.32 + dot * 0.68 + rim * 0.4;
        const r = Math.min(255, Math.round(188 * shade));
        const g = Math.min(255, Math.round(142 * shade));
        const b = Math.min(255, Math.round(122 * shade));
        ctx.fillStyle = `rgb(${r},${g},${b})`;
        ctx.fill();
        ctx.strokeStyle = 'rgba(30,27,24,0.16)';
        ctx.lineWidth = 0.5;
        ctx.stroke();
      } else if (shading === 'npr') {
        // Quantized 3-band cel shading
        const band = dot > 0.62 ? 1.05 : dot > 0.25 ? 0.74 : 0.45;
        const [br, bg, bb] = face.color;
        const r = Math.min(255, Math.round(br * band + rim * 70));
        const g = Math.min(255, Math.round(bg * band + rim * 45));
        const b = Math.min(255, Math.round(bb * band + rim * 20));
        ctx.fillStyle = `rgb(${r},${g},${b})`;
        ctx.fill();
        ctx.strokeStyle = nz < 0.32 ? 'rgba(20, 16, 14, 0.85)' : 'rgba(20, 16, 14, 0.15)';
        ctx.lineWidth = nz < 0.32 ? 1.2 : 0.4;
        ctx.stroke();
      } else {
        // LookDev smooth shading + specular highlight
        const spec = Math.pow(dot, 12) * 85;
        const shade = 0.38 + dot * 0.68;
        const [br, bg, bb] = face.color;
        const r = Math.min(255, Math.round(br * shade + spec + rim * 55));
        const g = Math.min(255, Math.round(bg * shade + spec + rim * 40));
        const b = Math.min(255, Math.round(bb * shade + spec + rim * 25));
        ctx.fillStyle = `rgb(${r},${g},${b})`;
        ctx.fill();
      }
    }

    // Top-right X/Y/Z Axis Gizmo
    const gx = w - 42;
    const gy = 42;
    const gLen = 18;
    const axes = [
      { v: [1, 0, 0], c: '#e05a47', l: 'X' },
      { v: [0, 1, 0], c: '#5bb36e', l: 'Y' },
      { v: [0, 0, 1], c: '#4b8fe2', l: 'Z' },
    ];
    ctx.font = 'bold 10px Inter, sans-serif';
    for (const ax of axes) {
      const x1 = ax.v[0] * cosY - ax.v[2] * sinY;
      const z1 = ax.v[0] * sinY + ax.v[2] * cosY;
      const y2 = ax.v[1] * cosX - z1 * sinX;
      const ex = gx + x1 * gLen;
      const ey = gy - y2 * gLen;
      ctx.strokeStyle = ax.c;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(gx, gy);
      ctx.lineTo(ex, ey);
      ctx.stroke();
      ctx.fillStyle = ax.c;
      ctx.fillText(ax.l, ex + (x1 >= 0 ? 4 : -10), ey + 3);
    }
  }, [shading]);

  useEffect(() => {
    let rafId;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const tick = () => {
      if (autoRotate && !dragRef.current.active && !reduced) {
        rotRef.current.ry += 0.008;
      }
      drawScene();
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [autoRotate, drawScene, modelKey]);

  const onPointerDown = (e) => {
    dragRef.current = { active: true, lastX: e.clientX, lastY: e.clientY };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.lastX;
    const dy = e.clientY - dragRef.current.lastY;
    dragRef.current.lastX = e.clientX;
    dragRef.current.lastY = e.clientY;
    rotRef.current.ry += dx * 0.012;
    rotRef.current.rx = Math.max(-1.1, Math.min(1.1, rotRef.current.rx + dy * 0.01));
  };

  const onPointerUp = (e) => {
    dragRef.current.active = false;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') rotRef.current.ry -= 0.14;
    if (e.key === 'ArrowRight') rotRef.current.ry += 0.14;
    if (e.key === 'ArrowUp') rotRef.current.rx = Math.max(-1.1, rotRef.current.rx - 0.1);
    if (e.key === 'ArrowDown') rotRef.current.rx = Math.min(1.1, rotRef.current.rx + 0.1);
  };

  const meshStats = meshRef.current;

  return (
    <div className="rounded-2xl bg-[#EFE8DA] border border-[#D8CEBE] p-3 sm:p-4 shadow-sm">
      {/* Blender-style Header Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 mb-3 border-b border-[#D8CEBE]">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#1E1B18] text-[#F6F1E7] text-[11px] font-semibold">
            <Box className="w-3.5 h-3.5 text-[#f59e0b]" />
            <span>3D Viewport</span>
          </span>
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Select 3D mesh">
            {Object.values(MODELS).map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setModelKey(m.id)}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-colors border ${
                  modelKey === m.id
                    ? 'bg-[#C2593F] text-[#F6F1E7] border-[#C2593F]'
                    : 'bg-[#F6F1E7] text-[#5C544B] border-[#D8CEBE] hover:text-[#1E1B18]'
                }`}
              >
                {m.name}
              </button>
            ))}
          </div>
        </div>

        {/* Blender Shading Mode Spheres */}
        <div className="flex items-center gap-1.5 flex-wrap" role="group" aria-label="Viewport shading mode">
          {SHADING_MODES.map((mode) => (
            <button
              key={mode.id}
              type="button"
              onClick={() => setShading(mode.id)}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium border transition-colors ${
                shading === mode.id
                  ? 'bg-[#1E1B18] text-[#F6F1E7] border-[#1E1B18]'
                  : 'bg-[#F6F1E7] text-[#5C544B] border-[#D8CEBE] hover:text-[#1E1B18]'
              }`}
            >
              <span
                className="w-2.5 h-2.5 rounded-full border border-white/25"
                style={{ backgroundColor: mode.dot }}
                aria-hidden="true"
              />
              <span>{mode.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Interactive 3D Canvas */}
      <div className="relative rounded-xl overflow-hidden border border-[#D8CEBE] bg-[#18161c]">
        <canvas
          ref={canvasRef}
          width={920}
          height={460}
          tabIndex={0}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          onKeyDown={handleKeyDown}
          aria-label={`Interactive 3D Blender viewport showing ${modelDef.name} in ${shading} mode. Drag to orbit or use arrow keys.`}
          className="w-full h-[300px] sm:h-[380px] block cursor-grab active:cursor-grabbing touch-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C2593F]"
        />

        {/* Top-left Blender HUD */}
        <div className="absolute top-3 left-3 px-3 py-1.5 rounded-lg bg-[#1E1B18]/80 backdrop-blur-sm border border-white/10 text-[11px] text-[#F6F1E7] pointer-events-none">
          <div className="font-semibold">{modelDef.software}</div>
          <div className="text-[10px] text-[#d8d1e0] mt-0.5">
            Object Mode · Quads: {meshStats.quads} · Verts: {meshStats.vertCount}
          </div>
        </div>

        {/* Bottom-right Viewport Controls */}
        <div className="absolute bottom-3 right-3 flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setAutoRotate((a) => !a)}
            title={autoRotate ? 'Pause turntable' : 'Resume turntable'}
            className={`px-2.5 py-1.5 rounded-lg border text-[11px] font-medium flex items-center gap-1 backdrop-blur-sm ${
              autoRotate
                ? 'bg-[#C2593F] text-[#F6F1E7] border-[#C2593F]'
                : 'bg-[#1E1B18]/80 text-[#F6F1E7] border-white/15'
            }`}
          >
            <RotateCw className="w-3.5 h-3.5" />
            <span>Turntable</span>
          </button>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(1.6, +(z + 0.15).toFixed(2)))}
            aria-label="Zoom in"
            className="p-1.5 rounded-lg bg-[#1E1B18]/80 text-[#F6F1E7] border border-white/15 hover:border-[#f59e0b]"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(0.65, +(z - 0.15).toFixed(2)))}
            aria-label="Zoom out"
            className="p-1.5 rounded-lg bg-[#1E1B18]/80 text-[#F6F1E7] border border-white/15 hover:border-[#f59e0b]"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => {
              rotRef.current = { rx: 0.34, ry: 0.65 };
              setZoom(1);
            }}
            aria-label="Reset camera"
            className="p-1.5 rounded-lg bg-[#1E1B18]/80 text-[#F6F1E7] border border-white/15 hover:border-[#f59e0b]"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 pt-3 text-xs text-[#5C544B]">
        <span>Drag anywhere to orbit 360° or use Arrow keys · Toggle Wireframe / Clay / NPR Toon / LookDev</span>
        <span className="text-[#C2593F] font-medium">Personal study / interactive 3D topology</span>
      </div>
    </div>
  );
};

export default BlenderViewport3D;
