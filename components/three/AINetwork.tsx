"use client";

import { Float, Points, PointMaterial } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import type { Group, LineSegments } from "three";
import { AdditiveBlending, BufferAttribute, BufferGeometry, Color } from "three";

function Network() {
  const group = useRef<Group>(null);
  const lineRef = useRef<LineSegments>(null);
  const { nodes, connections } = useMemo(() => {
    const count = 48;
    const points = new Float32Array(count * 3);
    for (let index = 0; index < count; index += 1) {
      const radius = 1.5 + (index % 7) * 0.13;
      const angle = index * 2.399;
      points[index * 3] = Math.cos(angle) * radius;
      points[index * 3 + 1] = ((index % 11) - 5) * 0.25;
      points[index * 3 + 2] = Math.sin(angle) * radius * 0.6;
    }

    const segments: number[] = [];
    for (let a = 0; a < count; a += 1) {
      for (let b = a + 1; b < count; b += 1) {
        const ax = points[a * 3];
        const ay = points[a * 3 + 1];
        const az = points[a * 3 + 2];
        const bx = points[b * 3];
        const by = points[b * 3 + 1];
        const bz = points[b * 3 + 2];
        const distance = Math.hypot(ax - bx, ay - by, az - bz);
        if (distance < 0.72) {
          segments.push(ax, ay, az, bx, by, bz);
        }
      }
    }
    return { nodes: points, connections: new Float32Array(segments) };
  }, []);

  const geometry = useMemo(() => {
    const value = new BufferGeometry();
    value.setAttribute("position", new BufferAttribute(connections, 3));
    return value;
  }, [connections]);

  useFrame((state, delta) => {
    if (!group.current) return;
    group.current.rotation.y += delta * 0.055;
    group.current.rotation.x = state.pointer.y * 0.08;
    group.current.position.x += (state.pointer.x * 0.18 - group.current.position.x) * 0.025;
  });

  return (
    <group ref={group} rotation={[0.15, -0.4, -0.08]}>
      <Float speed={0.65} rotationIntensity={0.15} floatIntensity={0.35}>
        <Points positions={nodes} stride={3} frustumCulled>
          <PointMaterial
            transparent
            color="#75eeb3"
            size={0.035}
            sizeAttenuation
            depthWrite={false}
            blending={AdditiveBlending}
          />
        </Points>
        <lineSegments ref={lineRef} geometry={geometry}>
          <lineBasicMaterial
            color={new Color("#19C37D")}
            transparent
            opacity={0.16}
            depthWrite={false}
          />
        </lineSegments>
      </Float>
    </group>
  );
}

export default function AINetwork() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5.2], fov: 48 }}
      dpr={[1, 1.5]}
      gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
    >
      <Network />
    </Canvas>
  );
}
