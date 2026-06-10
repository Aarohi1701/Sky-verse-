"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Sphere, Line } from "@react-three/drei";
import * as THREE from "three";

function Earth() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.08;
    }
  });

  return (
    <Sphere ref={meshRef} args={[2, 64, 64]}>
      <meshStandardMaterial
        color="#0B1120"
        roughness={0.8}
        metalness={0.2}
        wireframe={false}
      />
      {/* Continents wireframe overlay */}
      <Sphere args={[2.005, 32, 32]}>
        <meshBasicMaterial
          color="#00E5FF"
          wireframe={true}
          transparent
          opacity={0.08}
        />
      </Sphere>
    </Sphere>
  );
}

function GlobeGlow() {
  return (
    <>
      <Sphere args={[2.15, 32, 32]}>
        <meshBasicMaterial
          color="#00E5FF"
          transparent
          opacity={0.04}
          side={THREE.BackSide}
        />
      </Sphere>
      <Sphere args={[2.3, 32, 32]}>
        <meshBasicMaterial
          color="#8B5CF6"
          transparent
          opacity={0.02}
          side={THREE.BackSide}
        />
      </Sphere>
    </>
  );
}

// Convert lat/lng to 3D position on sphere
function latLngToVector3(lat: number, lng: number, radius: number): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -(radius * Math.sin(phi) * Math.cos(theta)),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}

function AirportDots() {
  const airports = useMemo(
    () => [
      { lat: 28.5562, lng: 77.1 },      // DEL
      { lat: 19.0896, lng: 72.8656 },    // BOM
      { lat: 25.2532, lng: 55.3657 },    // DXB
      { lat: 51.47, lng: -0.4543 },      // LHR
      { lat: 40.6413, lng: -73.7781 },   // JFK
      { lat: 1.3644, lng: 103.9915 },    // SIN
      { lat: 35.7647, lng: 140.3864 },   // NRT
      { lat: 49.0097, lng: 2.5479 },     // CDG
      { lat: -33.9461, lng: 151.1772 },  // SYD
      { lat: 13.69, lng: 100.7501 },     // BKK
    ],
    []
  );

  return (
    <>
      {airports.map((a, i) => {
        const pos = latLngToVector3(a.lat, a.lng, 2.02);
        return (
          <mesh key={i} position={pos}>
            <sphereGeometry args={[0.025, 8, 8]} />
            <meshBasicMaterial color="#00E5FF" />
          </mesh>
        );
      })}
    </>
  );
}

function FlightArc({
  from,
  to,
  color,
}: {
  from: { lat: number; lng: number };
  to: { lat: number; lng: number };
  color: string;
}) {
  const points = useMemo(() => {
    const start = latLngToVector3(from.lat, from.lng, 2.02);
    const end = latLngToVector3(to.lat, to.lng, 2.02);

    const mid = new THREE.Vector3()
      .addVectors(start, end)
      .multiplyScalar(0.5);
    const dist = start.distanceTo(end);
    mid.normalize().multiplyScalar(2 + dist * 0.25);

    const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
    return curve.getPoints(50);
  }, [from, to]);

  return (
    <Line
      points={points}
      color={color}
      lineWidth={1}
      transparent
      opacity={0.4}
    />
  );
}

function FlightArcs() {
  const routes = useMemo(
    () => [
      { from: { lat: 28.56, lng: 77.1 }, to: { lat: 25.25, lng: 55.37 }, color: "#00E5FF" },
      { from: { lat: 28.56, lng: 77.1 }, to: { lat: 51.47, lng: -0.45 }, color: "#8B5CF6" },
      { from: { lat: 28.56, lng: 77.1 }, to: { lat: 1.36, lng: 103.99 }, color: "#00FFB3" },
      { from: { lat: 19.09, lng: 72.87 }, to: { lat: 40.64, lng: -73.78 }, color: "#F59E0B" },
      { from: { lat: 25.25, lng: 55.37 }, to: { lat: 51.47, lng: -0.45 }, color: "#00E5FF" },
      { from: { lat: 51.47, lng: -0.45 }, to: { lat: 40.64, lng: -73.78 }, color: "#8B5CF6" },
      { from: { lat: 35.76, lng: 140.39 }, to: { lat: 33.94, lng: -118.41 }, color: "#00FFB3" },
    ],
    []
  );

  return (
    <>
      {routes.map((r, i) => (
        <FlightArc key={i} from={r.from} to={r.to} color={r.color} />
      ))}
    </>
  );
}

function Stars() {
  const starsRef = useRef<THREE.Points>(null);

  const [positions] = useMemo(() => {
    const pos = new Float32Array(2000 * 3);
    for (let i = 0; i < 2000; i++) {
      const r = 15 + Math.random() * 25;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);
    }
    return [pos];
  }, []);

  return (
    <points ref={starsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial color="#ffffff" size={0.05} sizeAttenuation transparent opacity={0.6} />
    </points>
  );
}

export default function InteractiveGlobe() {
  return (
    <div className="w-full h-full">
      <Canvas
        camera={{ position: [0, 0, 5.5], fov: 45 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        <ambientLight intensity={0.3} />
        <directionalLight position={[5, 3, 5]} intensity={0.8} color="#00E5FF" />
        <directionalLight position={[-5, -3, -5]} intensity={0.3} color="#8B5CF6" />
        <pointLight position={[3, 3, 3]} intensity={0.5} color="#00FFB3" />

        <Stars />
        <Earth />
        <GlobeGlow />
        <AirportDots />
        <FlightArcs />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.3}
          minPolarAngle={Math.PI / 3}
          maxPolarAngle={Math.PI / 1.5}
        />
      </Canvas>
    </div>
  );
}
