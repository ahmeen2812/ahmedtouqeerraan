"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";

interface ArchitectureCanvasProps {
  activeLayer: number; // 0..3, or -1 for assembled
  scrollProgress?: number; // 0..1 continuous scroll scrub
}

const LAYER_LABELS = [
  "FRONTEND LAYER",
  "API & WORKFLOW LAYER",
  "DATABASE LAYER",
  "AI & AUTOMATION LAYER",
];

export function ArchitectureCanvas({
  activeLayer,
  scrollProgress = 0,
}: ArchitectureCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const activeLayerRef = useRef(activeLayer);
  const progressRef = useRef(scrollProgress);
  const [webglActive, setWebglActive] = useState(false);

  activeLayerRef.current = activeLayer;
  progressRef.current = scrollProgress;

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      setWebglActive(false);
      return;
    }

    const getSize = () => ({
      w: Math.max(260, el.clientWidth || 320),
      h: Math.max(240, el.clientHeight || 320),
    });

    const initial = getSize();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(initial.w, initial.h);
    el.innerHTML = "";
    el.appendChild(renderer.domElement);
    setWebglActive(true);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, initial.w / initial.h, 0.1, 100);
    camera.position.set(5.8, 4.3, 6.4);
    camera.lookAt(0, 0, 0);

    const group = new THREE.Group();
    scene.add(group);

    const planes: THREE.Group[] = [];
    const baseY = [1.35, 0.45, -0.45, -1.35];

    for (let i = 0; i < 4; i++) {
      const layerGroup = new THREE.Group();
      layerGroup.position.y = baseY[i];

      const planeGeo = new THREE.BoxGeometry(3.4, 0.05, 2.3);
      const planeMat = new THREE.MeshBasicMaterial({
        color: 0x111315,
        transparent: true,
        opacity: 0.1,
      });
      layerGroup.add(new THREE.Mesh(planeGeo, planeMat));

      const edges = new THREE.EdgesGeometry(planeGeo);
      const lineMat = new THREE.LineBasicMaterial({
        color: 0x111315,
        transparent: true,
        opacity: 0.72,
      });
      layerGroup.add(new THREE.LineSegments(edges, lineMat));

      // Architectural grid subdivision lines
      const gridPoints: THREE.Vector3[] = [];
      for (let gx = -1.2; gx <= 1.2; gx += 0.8) {
        gridPoints.push(new THREE.Vector3(gx, 0.032, -0.95));
        gridPoints.push(new THREE.Vector3(gx, 0.032, 0.95));
      }
      for (let gz = -0.7; gz <= 0.7; gz += 0.7) {
        gridPoints.push(new THREE.Vector3(-1.5, 0.032, gz));
        gridPoints.push(new THREE.Vector3(1.5, 0.032, gz));
      }
      const gridGeo = new THREE.BufferGeometry().setFromPoints(gridPoints);
      const gridMat = new THREE.LineBasicMaterial({
        color: 0x34383b,
        transparent: true,
        opacity: 0.45,
      });
      layerGroup.add(new THREE.LineSegments(gridGeo, gridMat));

      // Active structural nodes
      const dotGeo = new THREE.SphereGeometry(0.065, 12, 12);
      const dotMat = new THREE.MeshBasicMaterial({ color: 0x111315 });
      const coords = [
        [-1.0, 0.045, -0.45],
        [0.0, 0.045, 0.0],
        [1.0, 0.045, 0.45],
      ];
      for (const [x, y, z] of coords) {
        const dot = new THREE.Mesh(dotGeo, dotMat);
        dot.position.set(x, y, z);
        layerGroup.add(dot);
      }

      layerGroup.userData = { fillMat: planeMat, lineMat };
      group.add(layerGroup);
      planes.push(layerGroup);
    }

    // Vertical request-flow telemetry spines
    const connPoints = [
      new THREE.Vector3(-1.0, 1.4, -0.45),
      new THREE.Vector3(-1.0, -1.4, -0.45),
      new THREE.Vector3(0.0, 1.4, 0.0),
      new THREE.Vector3(0.0, -1.4, 0.0),
      new THREE.Vector3(1.0, 1.4, 0.45),
      new THREE.Vector3(1.0, -1.4, 0.45),
    ];
    const connGeo = new THREE.BufferGeometry().setFromPoints(connPoints);
    const connMat = new THREE.LineDashedMaterial({
      color: 0x34383b,
      dashSize: 0.12,
      gapSize: 0.08,
      transparent: true,
      opacity: 0.65,
    });
    const connectors = new THREE.LineSegments(connGeo, connMat);
    connectors.computeLineDistances();
    group.add(connectors);

    const packetGeo = new THREE.BoxGeometry(0.16, 0.16, 0.16);
    const packetMat = new THREE.MeshBasicMaterial({ color: 0x111315 });
    const packet = new THREE.Mesh(packetGeo, packetMat);
    group.add(packet);

    let pointerX = 0;
    let pointerY = 0;
    const onPointerMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.32;
      pointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.18;
    };
    el.addEventListener("pointermove", onPointerMove);

    const updateSize = () => {
      if (!el || !renderer) return;
      const { w, h } = getSize();
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const ro = new ResizeObserver(updateSize);
    ro.observe(el);
    window.addEventListener("resize", updateSize);

    let raf = 0;
    const animate = () => {
      const rect = el.getBoundingClientRect();
      const onScreen = rect.bottom >= -150 && rect.top <= window.innerHeight + 150;

      if (onScreen) {
        const active = activeLayerRef.current;
        const prog = progressRef.current;
        const isAssembled = active === -1;
        const spread = isAssembled ? 0.24 : 1.04;

        planes.forEach((plane, idx) => {
          const targetY = (1.5 - idx) * spread + (active === idx ? 0.16 : 0);
          plane.position.y += (targetY - plane.position.y) * 0.12;

          const targetScale = active === idx ? 1.06 : isAssembled ? 1.0 : 0.96;
          plane.scale.x += (targetScale - plane.scale.x) * 0.12;
          plane.scale.z += (targetScale - plane.scale.z) * 0.12;

          const isFocused = isAssembled || active === idx;
          const { fillMat, lineMat } = plane.userData as {
            fillMat: THREE.MeshBasicMaterial;
            lineMat: THREE.LineBasicMaterial;
          };
          fillMat.opacity += ((isFocused ? 0.2 : 0.05) - fillMat.opacity) * 0.14;
          lineMat.opacity += ((isFocused ? 0.96 : 0.3) - lineMat.opacity) * 0.14;
        });

        const topY = 1.5 * spread;
        const botY = -1.5 * spread;
        packet.position.y = topY + (botY - topY) * Math.min(1, Math.max(0, prog));

        if (!reduced) {
          const orbitAngle = -0.35 + prog * 0.72 + pointerX;
          group.rotation.y += (orbitAngle - group.rotation.y) * 0.08;
          group.rotation.x += (pointerY * 0.35 - group.rotation.x) * 0.08;
          packet.rotation.y += 0.03;
        }

        renderer?.render(scene, camera);
      }

      raf = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("resize", updateSize);
      el.removeEventListener("pointermove", onPointerMove);
      renderer?.dispose();
    };
  }, []);

  return (
    <div style={{ position: "relative", width: "100%", height: "100%", minHeight: 280 }}>
      {/* Clean isometric SVG fallback if WebGL is unavailable */}
      {!webglActive && (
        <svg
          viewBox="0 0 400 280"
          aria-hidden="true"
          style={{ width: "100%", height: "100%", display: "block" }}
        >
          {[0, 1, 2, 3].map((idx) => {
            const y = 50 + idx * (activeLayer === -1 ? 26 : 52);
            const active = activeLayer === -1 || activeLayer === idx;
            return (
              <g key={idx} opacity={active ? 1 : 0.35}>
                <polygon
                  points={`200,${y - 26} 330,${y} 200,${y + 26} 70,${y}`}
                  fill={active ? "rgba(17,19,21,0.12)" : "rgba(17,19,21,0.03)"}
                  stroke="#111315"
                  strokeWidth={active ? 1.5 : 1}
                />
              </g>
            );
          })}
        </svg>
      )}

      <div
        ref={containerRef}
        aria-label="Interactive 4-layer software engineering architecture diagram"
        style={{ width: "100%", height: "100%", minHeight: 280 }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 10,
          left: 14,
          right: 14,
          display: "flex",
          justifyContent: "space-between",
          pointerEvents: "none",
          fontFamily: "var(--font-mono)",
          fontSize: 10,
          letterSpacing: "0.1em",
          color: "var(--graphite)",
        }}
      >
        <span>
          {activeLayer === -1
            ? "SYSTEM RECONSTRUCTED · UNIFIED CORE"
            : `0${activeLayer + 1} · ${LAYER_LABELS[activeLayer]}`}
        </span>
        <span>SCROLL · {Math.round(scrollProgress * 100)}%</span>
      </div>
    </div>
  );
}
