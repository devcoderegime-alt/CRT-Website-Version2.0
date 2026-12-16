"use client";

import { useEffect, useRef } from "react";

/** Pointer tilt for the hero illustration (desktop with hover only). */
export default function HeroStage() {
  const stageRef = useRef(null);
  const sceneRef = useRef(null);

  useEffect(() => {
    const stage = stageRef.current;
    const scene = sceneRef.current;
    if (!stage || !scene) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(hover: hover) and (min-width: 981px)").matches) return;

    const onMove = (e) => {
      const r = stage.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      scene.style.transform = `rotateY(${x * 18}deg) rotateX(${-y * 14}deg)`;
    };
    const onLeave = () => { scene.style.transform = ""; };

    stage.addEventListener("mousemove", onMove);
    stage.addEventListener("mouseleave", onLeave);
    return () => {
      stage.removeEventListener("mousemove", onMove);
      stage.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <div ref={stageRef} className="stage" id="stage" aria-hidden="true"><div ref={sceneRef} className="scene" id="scene"><div className="aiw"><div className="or" style={{"width": "470px", "height": "470px", "--t": "40s", "--c": "#4285F4"}}><div className="arm" style={{"--a": "0deg"}}><span className="sat" style={{"--a": "0deg", "--t": "40s", "--c": "#4285F4"}}>🤖</span></div><div className="arm" style={{"--a": "150deg"}}><span className="sat" style={{"--a": "150deg", "--t": "40s", "--c": "#34A853"}}>☁️</span></div><div className="arm" style={{"--a": "260deg"}}><span className="sat" style={{"--a": "260deg", "--t": "40s", "--c": "#FBBC05"}}>📱</span></div></div><div className="or" style={{"width": "330px", "height": "330px", "--t": "26s", "--c": "#EA4335", "animationDirection": "reverse"}}><div className="arm" style={{"--a": "60deg"}}><span className="sat" style={{"--a": "60deg", "--t": "26s", "--c": "#EA4335"}}>⚙️</span></div><div className="arm" style={{"--a": "240deg"}}><span className="sat" style={{"--a": "240deg", "--t": "26s", "--c": "#34A853"}}>🧠</span></div></div><div className="or" style={{"width": "200px", "height": "200px", "--t": "16s", "--c": "#FBBC05"}}><div className="arm" style={{"--a": "120deg"}}><span className="sat" style={{"--a": "120deg", "--t": "16s", "--c": "#FBBC05"}}>⚡</span></div></div><div className="core"><i></i><i></i><span>AI</span></div><div className="tm"><div className="tb"><i></i><i></i><i></i><em>ai-agent.ts</em></div><span style={{"--w": "17ch", "animationDelay": "0s,0s"}}>› train(model)</span><span className="g" style={{"--w": "15ch", "animationDelay": "1.2s,0s"}}>✓ data ready</span><span className="y" style={{"--w": "20ch", "animationDelay": "2.4s,0s"}}>› deploy(yourApp)</span><div className="pg"><b></b></div></div><span className="hchip" style={{"--c": "#34A853", "right": "-250px", "top": "-150px"}}>Machine Learning</span><span className="hchip" style={{"--c": "#EA4335", "right": "-262px", "top": "150px", "animationDelay": "-2s"}}>Automation</span><span className="hchip" style={{"--c": "#FBBC05", "left": "-70px", "top": "-250px", "animationDelay": "-3s"}}>&lt;/&gt; Clean Code</span></div></div></div>
  );
}
