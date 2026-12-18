import React, { useEffect, useRef, useState, useCallback } from 'react';
import { RotateCw, ZoomIn, ZoomOut, RefreshCw, Box } from 'lucide-react';

// Helper to append a transformed box (8 verts, 6 quad faces) into a mesh
function addBox(verts, faces, cx, cy, cz, sx, sy, sz, color, tag = 'body') {
  const hx = sx * 0.5;
  const hy = sy * 0.5;
  const hz = sz * 0.5;
  const base = verts.length;

  verts.push(
    { x: cx - hx, y: cy - hy, z: cz - hz },
    { x: cx + hx, y: cy - hy, z: cz - hz },
    { x: cx + hx, y: cy + hy, z: cz - hz },
    { x: cx - hx, y: cy + hy, z: cz - hz },
    { x: cx - hx, y: cy - hy, z: cz + hz },
    { x: cx + hx, y: cy - hy, z: cz + hz },
    { x: cx + hx, y: cy + hy, z: cz + hz },
    { x: cx - hx, y: cy + hy, z: cz + hz }
  );

  // Winding order outward
  const boxFaces = [
    [base + 0, base + 3, base + 2, base + 1], // back (-Z)
    [base + 4, base + 5, base + 6, base + 7], // front (+Z)
    [base + 0, base + 1, base + 5, base + 4], // bottom (-Y)
    [base + 3, base + 7, base + 6, base + 2], // top (+Y)
    [base + 0, base + 4, base + 7, base + 3], // left (-X)
    [base + 1, base + 2, base + 6, base + 5], // right (+X)
  ];

  for (const idx of boxFaces) {
    faces.push({ idx, color, tag });
  }
}

// Helper to append a cylinder/wheel oriented along X, Y, or Z
function addCylinder(verts, faces, cx, cy, cz, radius, length, axis, segments, color, tag = 'body') {
  const half = length * 0.5;
  const start = verts.length;

  for (let ring = 0; ring < 2; ring++) {
    const d = ring === 0 ? -half : half;
    for (let i = 0; i < segments; i++) {
      const a = (i / segments) * Math.PI * 2;
      const c = Math.cos(a) * radius;
      const s = Math.sin(a) * radius;
      if (axis === 'x') verts.push({ x: cx + d, y: cy + c, z: cz + s });
      else if (axis === 'z') verts.push({ x: cx + c, y: cy + s, z: cz + d });
      else verts.push({ x: cx + c, y: cy + d, z: cz + s });
    }
  }

  for (let i = 0; i < segments; i++) {
    const next = (i + 1) % segments;
    const a = start + i;
    const b = start + next;
    const c = start + segments + next;
    const d = start + segments + i;
    faces.push({ idx: [a, b, c, d], color, tag });
  }

  // End caps (triangulated as quads/fans from center)
  const c0 = verts.length;
  verts.push(
    axis === 'x'
      ? { x: cx - half, y: cy, z: cz }
      : axis === 'z'
        ? { x: cx, y: cy, z: cz - half }
        : { x: cx, y: cy - half, z: cz }
  );
  const c1 = verts.length;
  verts.push(
    axis === 'x'
      ? { x: cx + half, y: cy, z: cz }
      : axis === 'z'
        ? { x: cx, y: cy, z: cz + half }
        : { x: cx, y: cy + half, z: cz }
  );

  for (let i = 0; i < segments; i += 2) {
    const n1 = (i + 1) % segments;
    const n2 = (i + 2) % segments;
    faces.push({ idx: [c0, start + n2, start + n1, start + i], color, tag });
    faces.push({
      idx: [c1, start + segments + i, start + segments + n1, start + segments + n2],
      color,
      tag,
    });
  }
}

const MODELS = {
  character: {
    id: 'character',
    name: 'Stylized Courier Character',
    software: 'Blender 4.2 · Stylized Character Blockout & NPR',
    build: () => {
      const verts = [];
      const faces = [];
      // Boots & Legs
      addBox(verts, faces, -0.22, -0.92, 0.04, 0.24, 0.22, 0.34, [62, 54, 52], 'boots');
      addBox(verts, faces, 0.22, -0.92, 0.04, 0.24, 0.22, 0.34, [62, 54, 52], 'boots');
      addBox(verts, faces, -0.22, -0.56, 0, 0.20, 0.50, 0.22, [61, 107, 88], 'legs');
      addBox(verts, faces, 0.22, -0.56, 0, 0.20, 0.50, 0.22, [61, 107, 88], 'legs');
      // Torso & Jacket
      addBox(verts, faces, 0, -0.02, 0, 0.68, 0.62, 0.38, [194, 89, 63], 'torso');
      addBox(verts, faces, 0, -0.28, 0, 0.72, 0.12, 0.42, [218, 165, 92], 'belt');
      // Backpack
      addBox(verts, faces, 0, 0.04, -0.30, 0.48, 0.52, 0.22, [139, 90, 43], 'pack');
      addBox(verts, faces, 0, 0.34, -0.30, 0.32, 0.12, 0.16, [245, 178, 72], 'pack');
      // Arms & Gloves
      addBox(verts, faces, -0.48, 0.02, 0.02, 0.18, 0.50, 0.20, [194, 89, 63], 'arms');
      addBox(verts, faces, 0.48, 0.02, 0.02, 0.18, 0.50, 0.20, [194, 89, 63], 'arms');
      addBox(verts, faces, -0.48, -0.28, 0.06, 0.20, 0.16, 0.22, [229, 220, 203], 'gloves');
      addBox(verts, faces, 0.48, -0.28, 0.06, 0.20, 0.16, 0.22, [229, 220, 203], 'gloves');
      // Stylized Head, Hood & Visor
      addBox(verts, faces, 0, 0.62, 0.02, 0.54, 0.52, 0.50, [229, 205, 182], 'head');
      addBox(verts, faces, 0, 0.90, -0.02, 0.60, 0.18, 0.56, [48, 54, 66], 'hair');
      addBox(verts, faces, 0, 0.66, 0.28, 0.42, 0.16, 0.08, [74, 168, 194], 'visor');
      // Antenna / Ear pods
      addCylinder(verts, faces, -0.30, 0.66, 0.02, 0.10, 0.08, 'x', 10, [245, 178, 72], 'accent');
      addCylinder(verts, faces, 0.30, 0.66, 0.02, 0.10, 0.08, 'x', 10, [245, 178, 72], 'accent');
      return { verts, faces, quads: faces.length, vertCount: verts.length };
    },
  },
  vehicle: {
    id: 'vehicle',
    name: 'Stylized Scout Rover Vehicle',
    software: 'Blender 4.2 · Hard-Surface Vehicle + Clean Topology',
    build: () => {
      const verts = [];
      const faces = [];
      // Main Chassis & Bumper
      addBox(verts, faces, 0, -0.26, 0, 1.08, 0.36, 1.88, [194, 89, 63], 'chassis');
      addBox(verts, faces, 0, -0.34, 0.98, 1.02, 0.18, 0.18, [56, 54, 60], 'bumper');
      addBox(verts, faces, 0, -0.34, -0.98, 1.02, 0.18, 0.18, [56, 54, 60], 'bumper');
      // Cabin & Windshield
      addBox(verts, faces, 0, 0.16, -0.08, 0.88, 0.48, 1.06, [229, 220, 203], 'cabin');
      addBox(verts, faces, 0, 0.16, 0.46, 0.78, 0.34, 0.06, [74, 168, 194], 'glass');
      addBox(verts, faces, 0, 0.16, -0.62, 0.78, 0.30, 0.06, [74, 168, 194], 'glass');
      // Roof Rack & Cargo
      addBox(verts, faces, 0, 0.44, -0.10, 0.76, 0.08, 0.84, [61, 107, 88], 'rack');
      addBox(verts, faces, -0.16, 0.54, -0.18, 0.32, 0.16, 0.44, [218, 165, 92], 'cargo');
      addBox(verts, faces, 0.20, 0.52, -0.04, 0.24, 0.12, 0.32, [139, 90, 43], 'cargo');
      // Headlights
      addCylinder(verts, faces, -0.34, -0.20, 0.95, 0.10, 0.08, 'z', 10, [250, 210, 95], 'light');
      addCylinder(verts, faces, 0.34, -0.20, 0.95, 0.10, 0.08, 'z', 10, [250, 210, 95], 'light');
      // 4 Chunky Stylized Wheels + Hubs
      const wheelCoords = [
        [-0.60, -0.44, 0.58],
        [0.60, -0.44, 0.58],
        [-0.60, -0.44, -0.58],
        [0.60, -0.44, -0.58],
      ];
      for (const [wx, wy, wz] of wheelCoords) {
        addCylinder(verts, faces, wx, wy, wz, 0.32, 0.24, 'x', 14, [38, 36, 42], 'tire');
        addCylinder(verts, faces, wx + (wx < 0 ? -0.04 : 0.04), wy, wz, 0.16, 0.20, 'x', 10, [218, 165, 92], 'rim');
      }
      return { verts, faces, quads: faces.length, vertCount: verts.length };
    },
  },
  drone: {
    id: 'drone',
    name: 'Stylized Companion Mecha-Bot',
    software: 'Blender 4.2 / C4D · Sub-D Prop & Rigging Prep',
    build: () => {
      const verts = [];
      const faces = [];
      // Hover Thruster Base
      addCylinder(verts, faces, 0, -0.78, 0, 0.34, 0.26, 'y', 14, [56, 54, 60], 'thruster');
      addCylinder(verts, faces, 0, -0.94, 0, 0.22, 0.10, 'y', 12, [245, 178, 72], 'glow');
      // Armored Core Body
      addBox(verts, faces, 0, -0.16, 0, 0.86, 0.84, 0.78, [61, 107, 88], 'shell');
      addBox(verts, faces, 0, 0.28, 0, 0.72, 0.16, 0.64, [229, 220, 203], 'cap');
      // Front Optic Visor & Lens
      addBox(verts, faces, 0, -0.04, 0.41, 0.64, 0.34, 0.08, [34, 32, 38], 'visor');
      addCylinder(verts, faces, -0.14, -0.04, 0.45, 0.10, 0.08, 'z', 12, [245, 178, 72], 'optic');
      addCylinder(verts, faces, 0.14, -0.04, 0.45, 0.10, 0.08, 'z', 12, [245, 178, 72], 'optic');
      // Side Stabilizer Pods & Arms
      addCylinder(verts, faces, -0.54, -0.10, 0, 0.22, 0.22, 'x', 12, [194, 89, 63], 'pod');
      addCylinder(verts, faces, 0.54, -0.10, 0, 0.22, 0.22, 'x', 12, [194, 89, 63], 'pod');
      addBox(verts, faces, -0.62, -0.42, 0.08, 0.16, 0.44, 0.16, [218, 165, 92], 'arm');
      addBox(verts, faces, 0.62, -0.42, 0.08, 0.16, 0.44, 0.16, [218, 165, 92], 'arm');
      // Dual Top Antennas
      addBox(verts, faces, -0.22, 0.56, -0.10, 0.06, 0.42, 0.06, [218, 165, 92], 'antenna');
      addBox(verts, faces, 0.22, 0.56, -0.10, 0.06, 0.42, 0.06, [218, 165, 92], 'antenna');
      return { verts, faces, quads: faces.length, vertCount: verts.length };
    },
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
  const [modelKey, setModelKey] = useState('character');
  const [shading, setShading] = useState('npr');
  const [autoRotate, setAutoRotate] = useState(true);
  const [zoom, setZoom] = useState(1);

  const rotRef = useRef({ rx: 0.26, ry: 0.58 });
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
    const scale = Math.min(w, h) * 0.30 * zoomRef.current;
    const cx = w * 0.5;
    const cy = h * 0.50;

    const project = (vx, vy, vz) => {
      const x1 = vx * cosY - vz * sinY;
      const z1 = vx * sinY + vz * cosY;
      const y2 = vy * cosX - z1 * sinX;
      const z2 = vy * sinX + z1 * cosX;
      const persp = 4.6 / (4.6 - z2);
      return {
        sx: cx + x1 * scale * persp,
        sy: cy - y2 * scale * persp,
        z: z2,
        wx: x1,
        wy: y2,
        wz: z2,
      };
    };

    // Blender ground grid
    ctx.lineWidth = 1;
    for (let g = -4; g <= 4; g++) {
      const p1 = project(g * 0.48, -1.04, -1.9);
      const p2 = project(g * 0.48, -1.04, 1.9);
      ctx.strokeStyle = g === 0 ? 'rgba(61, 158, 108, 0.45)' : 'rgba(255, 255, 255, 0.06)';
      ctx.beginPath();
      ctx.moveTo(p1.sx, p1.sy);
      ctx.lineTo(p2.sx, p2.sy);
      ctx.stroke();

      const p3 = project(-1.9, -1.04, g * 0.48);
      const p4 = project(1.9, -1.04, g * 0.48);
      ctx.strokeStyle = g === 0 ? 'rgba(194, 89, 63, 0.5)' : 'rgba(255, 255, 255, 0.06)';
      ctx.beginPath();
      ctx.moveTo(p3.sx, p3.sy);
      ctx.lineTo(p4.sx, p4.sy);
      ctx.stroke();
    }

    const projectedVerts = mesh.verts.map((v) => project(v.x, v.y, v.z));

    const sortedFaces = mesh.faces
      .map((face) => {
        const pts = face.idx.map((i) => projectedVerts[i]);
        const avgZ = (pts[0].z + pts[1].z + pts[2].z + pts[3].z) * 0.25;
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

    const lx = -0.52;
    const ly = 0.68;
    const lz = 0.52;

    for (const item of sortedFaces) {
      const { face, pts, nx, ny, nz } = item;
      if (shading !== 'wireframe' && nz < -0.15) continue;

      const dot = Math.max(0, nx * lx + ny * ly + nz * lz);
      const rim = Math.pow(Math.max(0, 1 - Math.abs(nz)), 2.1) * 0.30;

      ctx.beginPath();
      ctx.moveTo(pts[0].sx, pts[0].sy);
      ctx.lineTo(pts[1].sx, pts[1].sy);
      ctx.lineTo(pts[2].sx, pts[2].sy);
      ctx.lineTo(pts[3].sx, pts[3].sy);
      ctx.closePath();

      if (shading === 'wireframe') {
        ctx.fillStyle = 'rgba(24, 22, 28, 0.16)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(245, 158, 11, 0.70)';
        ctx.lineWidth = 1;
        ctx.stroke();
      } else if (shading === 'clay') {
        const shade = 0.36 + dot * 0.64 + rim * 0.35;
        const r = Math.min(255, Math.round(188 * shade));
        const g = Math.min(255, Math.round(142 * shade));
        const b = Math.min(255, Math.round(122 * shade));
        ctx.fillStyle = `rgb(${r},${g},${b})`;
        ctx.fill();
        ctx.strokeStyle = 'rgba(30,27,24,0.22)';
        ctx.lineWidth = 0.7;
        ctx.stroke();
      } else if (shading === 'npr') {
        const band = dot > 0.58 ? 1.05 : dot > 0.22 ? 0.76 : 0.48;
        const [br, bg, bb] = face.color;
        const r = Math.min(255, Math.round(br * band + rim * 65));
        const g = Math.min(255, Math.round(bg * band + rim * 42));
        const b = Math.min(255, Math.round(bb * band + rim * 20));
        ctx.fillStyle = `rgb(${r},${g},${b})`;
        ctx.fill();
        ctx.strokeStyle = 'rgba(18, 14, 12, 0.78)';
        ctx.lineWidth = nz < 0.35 ? 1.5 : 0.8;
        ctx.stroke();
      } else {
        const spec = Math.pow(dot, 12) * 80;
        const shade = 0.40 + dot * 0.66;
        const [br, bg, bb] = face.color;
        const r = Math.min(255, Math.round(br * shade + spec + rim * 50));
        const g = Math.min(255, Math.round(bg * shade + spec + rim * 38));
        const b = Math.min(255, Math.round(bb * shade + spec + rim * 24));
        ctx.fillStyle = `rgb(${r},${g},${b})`;
        ctx.fill();
        ctx.strokeStyle = 'rgba(18,16,14,0.12)';
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }
    }

    // X/Y/Z Axis Gizmo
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
            <span>Blender 3D</span>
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
            Object Mode · Faces: {meshStats.quads} · Verts: {meshStats.vertCount}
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
              rotRef.current = { rx: 0.26, ry: 0.58 };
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
        <span>Drag anywhere to orbit 360° or use Arrow keys · Switch Character, Vehicle & Mecha-Bot</span>
        <span className="text-[#C2593F] font-medium">Personal study / interactive 3D topology</span>
      </div>
    </div>
  );
};

export default BlenderViewport3D;
