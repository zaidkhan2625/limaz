"use client";
import { Float } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, type MutableRefObject } from "react";
import * as THREE from "three";
import { mergeVertices } from "three/examples/jsm/utils/BufferGeometryUtils.js";

type Pointer = MutableRefObject<{ x: number; y: number }>;

const CREAM = new THREE.Color("#f7f0e1");
const BROWN = new THREE.Color("#8a5a3b");

// [x, y, z, scale] – small pieces around the edges so the text and the product pack stay clear
const PUFFS: [number, number, number, number][] = [
  [-5.5, 2.8, -1, 0.3], [-2.5, 3.0, -2, 0.25], [-4.0, -2.9, -1, 0.32], [-0.8, -3.0, -1.5, 0.25],
  [6.0, 1.8, -1, 0.35], [5.0, 3.0, -2, 0.28], [-6.2, -1.2, -2.5, 0.22],
];

// A bumpy, slightly flattened sphere with brown speckles – a procedural makhana.
function makhanaGeometry() {
  const base = new THREE.IcosahedronGeometry(1, 5);
  base.deleteAttribute("normal");
  base.deleteAttribute("uv");
  const g = mergeVertices(base); // weld seams so normals come out smooth
  base.dispose();
  const pos = g.attributes.position;
  const colors = new Float32Array(pos.count * 3);
  const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const bump = 0.09 * Math.sin(6 * v.x + 1) * Math.sin(7 * v.y + 2) * Math.sin(6 * v.z) + 0.035 * Math.sin(17 * v.x) * Math.cos(15 * v.z);
    v.multiplyScalar(1 + bump);
    v.y *= 0.85;
    pos.setXYZ(i, v.x, v.y, v.z);
    const speck = Math.sin(v.x * 41.3 + v.y * 27.1) * Math.cos(v.z * 33.7 - v.x * 12.9) > 0.9;
    (speck ? BROWN : CREAM).toArray(colors, i * 3);
  }
  g.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  g.computeVertexNormals();
  return g;
}

function Puffs({ pointer }: { pointer: Pointer }) {
  const group = useRef<THREE.Group>(null);
  const geometry = useMemo(makhanaGeometry, []);
  useEffect(() => () => geometry.dispose(), [geometry]);

  useFrame(() => {
    const g = group.current;
    if (!g) return;
    g.rotation.y = THREE.MathUtils.lerp(g.rotation.y, pointer.current.x * 0.2, 0.05);
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, -pointer.current.y * 0.12, 0.05);
  });

  return (
    <group ref={group}>
      {PUFFS.map(([x, y, z, s], i) => (
        <Float key={i} speed={1.2 + (i % 4) * 0.3} rotationIntensity={1.4} floatIntensity={1.6}>
          <mesh geometry={geometry} position={[x, y, z]} scale={s} rotation={[i, i * 2, 0]}>
            <meshStandardMaterial vertexColors roughness={0.85} />
          </mesh>
        </Float>
      ))}
    </group>
  );
}

// Kept mounted and faded out (not unmounted) so the WebGL context isn't rebuilt on every slide change.
export default function MakhanaScene({ visible = true }: { visible?: boolean }) {
  const pointer = useRef({ x: 0, y: 0 });
  useEffect(() => {
    const move = (e: PointerEvent) => {
      pointer.current = { x: (e.clientX / window.innerWidth) * 2 - 1, y: (e.clientY / window.innerHeight) * 2 - 1 };
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);

  return (
    <div className="hero-3d" aria-hidden style={{ opacity: visible ? 1 : 0 }}>
      <Canvas camera={{ position: [0, 0, 8], fov: 45 }} dpr={[1, 1.5]} gl={{ alpha: true, antialias: true }}>
        <ambientLight intensity={0.9} />
        <directionalLight position={[5, 6, 5]} intensity={2.2} color="#fff4e0" />
        <directionalLight position={[-6, -2, 3]} intensity={0.6} color="#d8f0d0" />
        <Puffs pointer={pointer} />
      </Canvas>
    </div>
  );
}
