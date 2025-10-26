import React from "react";
import { Html } from "@react-three/drei";

export default function ResumeCard({ data }) {
  return (
    <group>
      {/* Background panel */}
      <mesh>
        <boxGeometry args={[5, 5, 0.05]} />
        <meshStandardMaterial color="#ffffff" metalness={0.2} roughness={0.6} />
      </mesh>

      {/* HTML overlay */}
      <Html position={[0, 0, 0.03]} transform occlude>
        <div
          style={{
            width: 600,
            maxHeight: "70vh",
            overflowY: "auto",
            fontFamily: "Inter, sans-serif",
            padding: 20,
            boxSizing: "border-box",
            lineHeight: 1.6,
          }}
        >
          {/* Header */}
          <h1 style={{ margin: 0 }}>{data.name}</h1>
          <h3 style={{ margin: "4px 0" }}>{data.title}</h3>

          {/* Summary */}
          <section>
            <h4>Summary</h4>
            {data.summary.map((s, i) => (
              <p key={i}>{s}</p>
            ))}
          </section>

          {/* Skills */}
          <section>
            <h4>Skills</h4>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {data.skills.map((s) => (
                <span
                  key={s}
                  style={{
                    padding: "4px 8px",
                    border: "1px solid #ddd",
                    borderRadius: 6,
                    fontSize: "0.9em",
                  }}
                >
                  {s}
                </span>
              ))}
            </div>
          </section>

          {/* Experience */}
          <section>
            <h4>Experience</h4>
            {data.experience.map((exp, i) => (
              <div key={i}>
                <h5 style={{ marginBottom: 0 }}>{exp.role}</h5>
                <p style={{ margin: 0, fontWeight: 500 }}>{exp.company}</p>
                <small>
                  {exp.start} - {exp.end}
                </small>
                <ul>
                  {exp.bullets.map((b, j) => (
                    <li key={j}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          {/* Projects */}
          <section>
            <h4>Projects</h4>
            {data.projects.map((proj, i) => (
              <div key={i}>
                <h5>{proj.name}</h5>
                <ul>
                  {proj.desc.map((d, j) => (
                    <li key={j}>{d}</li>
                  ))}
                </ul>
                <a href={proj.link} target="_blank" rel="noreferrer">
                  View Project
                </a>
              </div>
            ))}
          </section>

          {/* Internship */}
          <section>
            <h4>Internship</h4>
            {data.internship.map((intern, i) => (
              <div key={i}>
                <h5>{intern.role}</h5>
                <p style={{ margin: 0, fontWeight: 500 }}>{intern.company}</p>
                <small>
                  {intern.start} - {intern.end}
                </small>
                <ul>
                  {intern.bullets.map((b, j) => (
                    <li key={j}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          {/* Education */}
          <section>
            <h4>Education</h4>
            {data.education.map((edu, i) => (
              <div key={i}>
                <h5>{edu.role}</h5>
                <p style={{ margin: 0 }}>{edu.college}</p>
                <small>
                  {edu.start} - {edu.end}
                </small>
              </div>
            ))}
          </section>

          {/* Contact */}
          <section>
            <h4>Contact</h4>
            <p>Email: {data.contact.email}</p>
            <p>Location: {data.contact.location}</p>
          </section>
        </div>
      </Html>
    </group>
  );
}
