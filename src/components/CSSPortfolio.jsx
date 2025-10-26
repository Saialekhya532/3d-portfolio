import React from "react";
import { useThree } from "@react-three/fiber";
import { Html } from "@react-three/drei";

export default function ResumeCard({ data }) {
  // Simple rectangular plane with HTML content attached
  return (
    <group>
      {/* background panel as a plane */}
      <mesh rotation={[0, 0, 0]}>
        <boxGeometry args={[4, 2.5, 0.05]} />
        <meshStandardMaterial color={"#ffffff"} metalness={0.2} roughness={0.6} />
      </mesh>

      {/* Html overlay for crisp text -- appears attached in 3D */}
      <Html position={[0, 0, 0.03]} transform occlude>
        <div style={{
          width: 520, // px to approx match 4 units, tweak as needed
          fontFamily: "Inter, sans-serif",
          padding: 20,
          boxSizing: "border-box"
        }}>
          <h1 style={{ margin: 0 }}>{data.name}</h1>
          <h3 style={{ marginTop: 4 }}>{data.title}</h3>
          <p>{data.summary}</p>
          <strong>Skills:</strong>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {data.skills.map(s => <span key={s} style={{ padding: "4px 8px", borderRadius: 6, border: "1px solid #ddd" }}>{s}</span>)}
          </div>
        </div>
      </Html>
    </group>
  );
}
