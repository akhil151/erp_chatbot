import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { AIOrbState } from '../../types';

interface ThreeAICoreProps {
  state?: AIOrbState;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  interactive?: boolean;
  className?: string;
}

export const ThreeAICore: React.FC<ThreeAICoreProps> = ({
  state = 'idle',
  size = 'md',
  interactive = true,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const stateRef = useRef<AIOrbState>(state);

  useEffect(() => {
    stateRef.current = state;
  }, [state]);

  const sizePixels = {
    sm: { width: 140, height: 140, fov: 45, cameraZ: 5.5 },
    md: { width: 220, height: 220, fov: 45, cameraZ: 5.2 },
    lg: { width: 320, height: 320, fov: 45, cameraZ: 5.0 },
    xl: { width: 440, height: 440, fov: 45, cameraZ: 4.8 },
  }[size];

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // 1. Scene & Camera
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      sizePixels.fov,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );
    camera.position.z = sizePixels.cameraZ;

    // 2. WebGL Renderer
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // 3. Central AI Icosahedron Core
    const coreGroup = new THREE.Group();
    scene.add(coreGroup);

    const innerGeometry = new THREE.IcosahedronGeometry(1.0, 1);
    const innerMaterial = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      wireframe: true,
      transparent: true,
      opacity: 0.75,
      blending: THREE.AdditiveBlending,
    });
    const innerCore = new THREE.Mesh(innerGeometry, innerMaterial);
    coreGroup.add(innerCore);

    // Solid inner glowing orb
    const solidGeometry = new THREE.SphereGeometry(0.7, 24, 24);
    const solidMaterial = new THREE.MeshBasicMaterial({
      color: 0x0284c7,
      transparent: true,
      opacity: 0.45,
      blending: THREE.AdditiveBlending,
    });
    const solidOrb = new THREE.Mesh(solidGeometry, solidMaterial);
    coreGroup.add(solidOrb);

    // 4. Orbital Ring 1
    const ring1Geometry = new THREE.TorusGeometry(1.6, 0.015, 16, 100);
    const ring1Material = new THREE.MeshBasicMaterial({
      color: 0x00f0ff,
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending,
    });
    const ring1 = new THREE.Mesh(ring1Geometry, ring1Material);
    ring1.rotation.x = Math.PI / 3;
    coreGroup.add(ring1);

    // Orbital Ring 2
    const ring2Geometry = new THREE.TorusGeometry(1.85, 0.012, 16, 100);
    const ring2Material = new THREE.MeshBasicMaterial({
      color: 0x818cf8,
      transparent: true,
      opacity: 0.45,
      blending: THREE.AdditiveBlending,
    });
    const ring2 = new THREE.Mesh(ring2Geometry, ring2Material);
    ring2.rotation.y = Math.PI / 4;
    ring2.rotation.x = -Math.PI / 6;
    coreGroup.add(ring2);

    // 5. Cloud of Swarming Particles
    const particleCount = 200;
    const particlePositions = new Float32Array(particleCount * 3);
    const particleColors = new Float32Array(particleCount * 3);
    const originalPositions: { r: number; theta: number; phi: number; speed: number }[] = [];

    const baseColorCyan = new THREE.Color(0x38bdf8);
    const baseColorPurple = new THREE.Color(0xa855f7);

    for (let i = 0; i < particleCount; i++) {
      const r = 1.3 + Math.random() * 0.9;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);
      const speed = (0.5 + Math.random() * 0.5) * (Math.random() > 0.5 ? 1 : -1);

      originalPositions.push({ r, theta, phi, speed });

      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = r * Math.sin(phi) * Math.sin(theta);
      const z = r * Math.cos(phi);

      particlePositions[i * 3] = x;
      particlePositions[i * 3 + 1] = y;
      particlePositions[i * 3 + 2] = z;

      const pCol = Math.random() > 0.4 ? baseColorCyan : baseColorPurple;
      particleColors[i * 3] = pCol.r;
      particleColors[i * 3 + 1] = pCol.g;
      particleColors[i * 3 + 2] = pCol.b;
    }

    const particlesGeometry = new THREE.BufferGeometry();
    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    particlesGeometry.setAttribute('color', new THREE.BufferAttribute(particleColors, 3));

    // Particle sprite texture
    const canvas = document.createElement('canvas');
    canvas.width = 16;
    canvas.height = 16;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      const gradient = ctx.createRadialGradient(8, 8, 0, 8, 8, 8);
      gradient.addColorStop(0, 'rgba(255,255,255,1)');
      gradient.addColorStop(0.4, 'rgba(56,189,248,0.9)');
      gradient.addColorStop(1, 'rgba(2,132,199,0)');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, 16, 16);
    }
    const particleTexture = new THREE.CanvasTexture(canvas);

    const particlesMaterial = new THREE.PointsMaterial({
      size: 0.12,
      vertexColors: true,
      map: particleTexture,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
    coreGroup.add(particlesMesh);

    // Mouse Tracking for subtle parallax
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      if (!interactive) return;
      const rect = container.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      mouseX = x * 1.5;
      mouseY = y * 1.5;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    // Resize Handler
    const handleResize = () => {
      if (!container) return;
      const width = container.clientWidth;
      const height = container.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    // Animation Loop
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      const elapsed = clock.getElapsedTime();
      const currentState = stateRef.current;

      if (!prefersReducedMotion) {
        // Smooth mouse lag
        targetX += (mouseX - targetX) * 0.08;
        targetY += (mouseY - targetY) * 0.08;
        coreGroup.rotation.y = targetX;
        coreGroup.rotation.x = -targetY;

        // Dynamic State Parameters
        let rotSpeed = 0.008;
        let pulseSpeed = 1.8;
        let pulseScale = 0.06;
        let targetColor = new THREE.Color(0x38bdf8); // Sky / Cyan
        let solidColor = new THREE.Color(0x0284c7);

        if (currentState === 'input') {
          rotSpeed = 0.018;
          pulseSpeed = 3.2;
          pulseScale = 0.09;
          targetColor.setHex(0x00f0ff);
          solidColor.setHex(0x0369a1);
        } else if (currentState === 'processing') {
          rotSpeed = 0.038;
          pulseSpeed = 6.0;
          pulseScale = 0.16;
          targetColor.setHex(0xa855f7); // Purple / Violet
          solidColor.setHex(0x6366f1);
        } else if (currentState === 'response' || currentState === 'success') {
          rotSpeed = 0.012;
          pulseSpeed = 2.4;
          pulseScale = 0.08;
          targetColor.setHex(0x10b981); // Emerald
          solidColor.setHex(0x059669);
        } else if (currentState === 'error') {
          rotSpeed = 0.025;
          pulseSpeed = 5.0;
          pulseScale = 0.12;
          targetColor.setHex(0xf43f5e); // Rose / Red
          solidColor.setHex(0xbe123c);
        }

        // Color Lerp
        innerMaterial.color.lerp(targetColor, 0.08);
        solidMaterial.color.lerp(solidColor, 0.08);
        ring1Material.color.lerp(targetColor, 0.08);

        // Breathing Pulse
        const scale = 1.0 + Math.sin(elapsed * pulseSpeed) * pulseScale;
        innerCore.scale.set(scale, scale, scale);
        solidOrb.scale.set(scale * 0.9, scale * 0.9, scale * 0.9);

        // Core Rotations
        innerCore.rotation.x += rotSpeed;
        innerCore.rotation.y += rotSpeed * 1.3;

        ring1.rotation.z += rotSpeed * 1.5;
        ring2.rotation.z -= rotSpeed * 1.2;

        // Particle Swarm Movement
        const posArray = particlesGeometry.attributes.position.array as Float32Array;
        for (let i = 0; i < particleCount; i++) {
          const p = originalPositions[i];
          p.theta += p.speed * rotSpeed * 0.8;

          const r = p.r * (1 + Math.sin(elapsed * pulseSpeed + i) * 0.05);
          posArray[i * 3] = r * Math.sin(p.phi) * Math.cos(p.theta);
          posArray[i * 3 + 1] = r * Math.sin(p.phi) * Math.sin(p.theta);
          posArray[i * 3 + 2] = r * Math.cos(p.phi);
        }
        particlesGeometry.attributes.position.needsUpdate = true;
      }

      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      resizeObserver.disconnect();

      if (container && renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }

      innerGeometry.dispose();
      innerMaterial.dispose();
      solidGeometry.dispose();
      solidMaterial.dispose();
      ring1Geometry.dispose();
      ring1Material.dispose();
      ring2Geometry.dispose();
      ring2Material.dispose();
      particlesGeometry.dispose();
      particlesMaterial.dispose();
      particleTexture.dispose();
      renderer.dispose();
    };
  }, [size, interactive]);

  return (
    <div
      ref={containerRef}
      style={{
        width: sizePixels.width,
        height: sizePixels.height,
      }}
      className={`relative flex items-center justify-center select-none ${className}`}
      aria-label={`AI System Holographic Core (${state})`}
    >
      {/* Background ambient radial glow */}
      <div
        className={`absolute inset-0 rounded-full blur-2xl opacity-40 transition-colors duration-500 pointer-events-none ${
          state === 'processing'
            ? 'bg-purple-500/40'
            : state === 'error'
            ? 'bg-rose-500/40'
            : state === 'response' || state === 'success'
            ? 'bg-emerald-500/40'
            : 'bg-cyan-500/30'
        }`}
      />
    </div>
  );
};
