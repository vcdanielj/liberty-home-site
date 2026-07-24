"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/* ── Particle System ──────────────────────────────────────────────────── */

const PARTICLE_COUNT = 120;
const FIELD_SIZE = 18;
const PARTICLE_SIZE = 0.035;

function Particles() {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const prefersReduced = useReducedMotion();

  // Generate random particle positions and velocities
  const particleData = useMemo(() => {
    const data = [];
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      data.push({
        position: new THREE.Vector3(
          (Math.random() - 0.5) * FIELD_SIZE,
          (Math.random() - 0.5) * FIELD_SIZE,
          (Math.random() - 0.5) * 6
        ),
        velocity: new THREE.Vector3(
          (Math.random() - 0.5) * 0.003,
          (Math.random() - 0.5) * 0.003,
          (Math.random() - 0.5) * 0.001
        ),
        baseOpacity: 0.15 + Math.random() * 0.55,
        scale: 0.5 + Math.random() * 1.5,
        phase: Math.random() * Math.PI * 2,
      });
    }
    return data;
  }, []);

  // Mouse tracking for parallax
  useMemo(() => {
    if (typeof window === "undefined") return;
    const handler = (e: MouseEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseRef.current.y = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", handler, { passive: true });
    return () => window.removeEventListener("mousemove", handler);
  }, []);

  const dummy = useMemo(() => new THREE.Object3D(), []);
  const color = useMemo(() => new THREE.Color("#00D4FF"), []);

  useFrame((_, delta) => {
    if (!meshRef.current || prefersReduced) return;

    const time = performance.now() * 0.001;
    const mx = mouseRef.current.x * 0.3;
    const my = mouseRef.current.y * 0.3;

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const p = particleData[i];

      // Float animation
      p.position.x += p.velocity.x;
      p.position.y += p.velocity.y;
      p.position.z += p.velocity.z;

      // Wrap around field
      if (p.position.x > FIELD_SIZE / 2) p.position.x = -FIELD_SIZE / 2;
      if (p.position.x < -FIELD_SIZE / 2) p.position.x = FIELD_SIZE / 2;
      if (p.position.y > FIELD_SIZE / 2) p.position.y = -FIELD_SIZE / 2;
      if (p.position.y < -FIELD_SIZE / 2) p.position.y = FIELD_SIZE / 2;

      // Set transform with parallax
      dummy.position.set(
        p.position.x + mx * (0.5 + p.scale * 0.3),
        p.position.y + my * (0.5 + p.scale * 0.3),
        p.position.z
      );

      // Pulsing scale
      const pulse = 1 + Math.sin(time * 0.8 + p.phase) * 0.2;
      const s = PARTICLE_SIZE * p.scale * pulse;
      dummy.scale.set(s, s, s);
      dummy.updateMatrix();

      meshRef.current.setMatrixAt(i, dummy.matrix);
    }

    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  if (prefersReduced) return null;

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, PARTICLE_COUNT]}>
      <sphereGeometry args={[1, 8, 8]} />
      <meshBasicMaterial
        color={color}
        transparent
        opacity={0.4}
        depthWrite={false}
      />
    </instancedMesh>
  );
}

/* ── Connection Lines ─────────────────────────────────────────────────── */

function ConnectionLines() {
  const linesRef = useRef<THREE.LineSegments>(null);
  const prefersReduced = useReducedMotion();

  // Static decorative lines
  const geometry = useMemo(() => {
    const positions: number[] = [];
    const lineCount = 15;

    for (let i = 0; i < lineCount; i++) {
      const x1 = (Math.random() - 0.5) * FIELD_SIZE * 0.8;
      const y1 = (Math.random() - 0.5) * FIELD_SIZE * 0.8;
      const z1 = (Math.random() - 0.5) * 3;
      const angle = Math.random() * Math.PI * 2;
      const length = 0.5 + Math.random() * 2;

      positions.push(x1, y1, z1);
      positions.push(
        x1 + Math.cos(angle) * length,
        y1 + Math.sin(angle) * length,
        z1 + (Math.random() - 0.5) * 0.5
      );
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(positions, 3)
    );
    return geo;
  }, []);

  useFrame((_, delta) => {
    if (!linesRef.current || prefersReduced) return;
    linesRef.current.rotation.z += delta * 0.01;
  });

  if (prefersReduced) return null;

  return (
    <lineSegments ref={linesRef} geometry={geometry}>
      <lineBasicMaterial
        color="#00D4FF"
        transparent
        opacity={0.06}
        depthWrite={false}
      />
    </lineSegments>
  );
}

/* ── Canvas Wrapper ───────────────────────────────────────────────────── */

/**
 * React Three Fiber scene with floating particles and subtle connection lines.
 * Performance-optimized: instanced mesh, 120 particles, no shadows, no post-processing.
 * Disabled when prefers-reduced-motion is active.
 */
export function HeroParticles() {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) return null;

  return (
    <Canvas
      camera={{ position: [0, 0, 8], fov: 60 }}
      dpr={[1, 1.5]}
      gl={{
        antialias: false,
        alpha: true,
        powerPreference: "low-power",
      }}
      style={{ pointerEvents: "none" }}
    >
      <Particles />
      <ConnectionLines />
    </Canvas>
  );
}
