import React, { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Float, Html, SoftShadows } from "@react-three/drei";
import ResumeCard from "./Card3D";
import resume from "../data/resume.json";

export default function Scene3D() {
  return (
    <div style={{ height: "100vh", width: "100%" }}>
      <Canvas shadows camera={{ position: [0, 0, 6], fov: 50 }}>
        <ambientLight intensity={0.7} />
        <directionalLight position={[5, 5, 5]} intensity={0.8} />
        <Suspense fallback={null}>
          <Float speed={2} rotationIntensity={0.5} floatIntensity={0.8}>
            <ResumeCard data={resume} />
          </Float>
        </Suspense>
        <OrbitControls enablePan={false} minDistance={3} maxDistance={10} />
      </Canvas>
    </div>
  );
}
