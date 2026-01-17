"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function Earth() {
    const earthRef = useRef<THREE.Mesh>(null);
    const atmosphereRef = useRef<THREE.Mesh>(null);

    useFrame((state) => {
        if (earthRef.current) {
            earthRef.current.rotation.y += 0.001;
        }
        if (atmosphereRef.current) {
            atmosphereRef.current.rotation.y += 0.0012;
        }
    });

    return (
        <group>
            {/* Core Earth Sphere */}
            <mesh ref={earthRef}>
                <sphereGeometry args={[1, 64, 64]} />
                <meshStandardMaterial
                    color="#1c3b72" // Deep ocean blue base
                    roughness={0.7}
                    metalness={0.1}
                />
            </mesh>

            {/* Wireframe / Grid Overlay for "Tech" feel */}
            <mesh>
                <sphereGeometry args={[1.001, 32, 32]} />
                <meshBasicMaterial
                    color="#00F3FF"
                    wireframe
                    transparent
                    opacity={0.15}
                />
            </mesh>

            {/* Atmosphere Glow */}
            <mesh ref={atmosphereRef} scale={[1.1, 1.1, 1.1]}>
                <sphereGeometry args={[1, 64, 64]} />
                <meshBasicMaterial
                    color="#00F3FF"
                    transparent
                    opacity={0.05}
                    side={THREE.BackSide}
                    blending={THREE.AdditiveBlending}
                />
            </mesh>

            {/* Lighting */}
            <ambientLight intensity={0.5} />
            <directionalLight position={[5, 3, 5]} intensity={2} />
            <pointLight position={[-5, -3, -5]} color="#00F3FF" intensity={0.5} />
        </group>
    );
}
