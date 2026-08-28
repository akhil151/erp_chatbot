import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface ThreeBackgroundProps {
  intensity?: 'subtle' | 'medium' | 'immersive';
  className?: string;
}

export const ThreeBackground: React.FC<ThreeBackgroundProps> = ({
  intensity = 'medium',
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Check prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // 1. Scene & Camera Setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      60,
      container.clientWidth / container.clientHeight,
      0.1,
      1000
    );
    camera.position.z = 80;

    // 2. Renderer
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // Particle Count based on intensity
    const particleCount = intensity === 'subtle' ? 70 : intensity === 'medium' ? 120 : 180;
    const maxDistance = intensity === 'subtle' ? 18 : 24;

    // 3. Particles Geometry
    const positions = new Float32Array(particleCount * 3);
    const velocities: { x: number; y: number; z: number }[] = [];
    const colors = new Float32Array(particleCount * 3);

    const baseColor1 = new THREE.Color(0x0284c7); // Sky blue
    const baseColor2 = new THREE.Color(0x06b6d4); // Cyan
    const baseColor3 = new THREE.Color(0x6366f1); // Indigo

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      positions[i3] = (Math.random() - 0.5) * 140;
      positions[i3 + 1] = (Math.random() - 0.5) * 100;
      positions[i3 + 2] = (Math.random() - 0.5) * 60;

      velocities.push({
        x: (Math.random() - 0.5) * 0.08,
        y: (Math.random() - 0.5) * 0.08,
        z: (Math.random() - 0.5) * 0.04,
      });

      // Color variation
      const mix = Math.random();
      const pColor = mix < 0.45 ? baseColor1 : mix < 0.85 ? baseColor2 : baseColor3;
      colors[i3] = pColor.r;
      colors[i3 + 1] = pColor.g;
      colors[i3 + 2] = pColor.b;
    }

    const particlesGeometry = new THREE.BufferGeometry();
    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particlesGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    // Particle Material with subtle point texture glow
    const canvas = document.createElement('canvas');
    canvas.width = 16;
    canvas.height = 16;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      const gradient = ctx.createRadialGradient(8, 8, 0, 8, 8, 8);
      gradient.addColorStop(0, 'rgba(255,255,255,1)');
      gradient.addColorStop(0.3, 'rgba(56,189,248,0.8)');
      gradient.addColorStop(1, 'rgba(2,132,199,0)');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, 16, 16);
    }
    const texture = new THREE.CanvasTexture(canvas);

    const particlesMaterial = new THREE.PointsMaterial({
      size: 2.2,
      vertexColors: true,
      map: texture,
      transparent: true,
      opacity: intensity === 'subtle' ? 0.4 : 0.7,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particlesMesh);

    // 4. Line Connections Mesh (Constellation Network)
    const linePositions = new Float32Array(particleCount * particleCount * 6);
    const lineColors = new Float32Array(particleCount * particleCount * 6);

    const linesGeometry = new THREE.BufferGeometry();
    linesGeometry.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
    linesGeometry.setAttribute('color', new THREE.BufferAttribute(lineColors, 3));

    const linesMaterial = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.35,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const linesMesh = new THREE.LineSegments(linesGeometry, linesMaterial);
    scene.add(linesMesh);

    // Mouse Parallax Interaction
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (event: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      mouseX = (event.clientX / innerWidth - 0.5) * 15;
      mouseY = (event.clientY / innerHeight - 0.5) * 15;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    // Handle Window Resizing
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

    const animate = () => {
      if (!prefersReducedMotion) {
        // Smooth camera lag
        targetX += (mouseX - targetX) * 0.04;
        targetY += (mouseY - targetY) * 0.04;
        camera.position.x = targetX;
        camera.position.y = -targetY;
        camera.lookAt(scene.position);

        const currentPositions = particlesGeometry.attributes.position.array as Float32Array;

        let lineVertexIndex = 0;
        let lineCount = 0;

        for (let i = 0; i < particleCount; i++) {
          const i3 = i * 3;

          // Update position
          currentPositions[i3] += velocities[i].x;
          currentPositions[i3 + 1] += velocities[i].y;
          currentPositions[i3 + 2] += velocities[i].z;

          // Boundary bounce
          if (currentPositions[i3] < -70 || currentPositions[i3] > 70) velocities[i].x *= -1;
          if (currentPositions[i3 + 1] < -50 || currentPositions[i3 + 1] > 50) velocities[i].y *= -1;
          if (currentPositions[i3 + 2] < -30 || currentPositions[i3 + 2] > 30) velocities[i].z *= -1;

          // Check line connections with other particles
          for (let j = i + 1; j < particleCount; j++) {
            const j3 = j * 3;
            const dx = currentPositions[i3] - currentPositions[j3];
            const dy = currentPositions[i3 + 1] - currentPositions[j3 + 1];
            const dz = currentPositions[i3 + 2] - currentPositions[j3 + 2];
            const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

            if (dist < maxDistance) {
              const alpha = 1 - dist / maxDistance;

              linePositions[lineVertexIndex] = currentPositions[i3];
              linePositions[lineVertexIndex + 1] = currentPositions[i3 + 1];
              linePositions[lineVertexIndex + 2] = currentPositions[i3 + 2];

              linePositions[lineVertexIndex + 3] = currentPositions[j3];
              linePositions[lineVertexIndex + 4] = currentPositions[j3 + 1];
              linePositions[lineVertexIndex + 5] = currentPositions[j3 + 2];

              // Colors
              lineColors[lineVertexIndex] = 0.02 * alpha;
              lineColors[lineVertexIndex + 1] = 0.52 * alpha;
              lineColors[lineVertexIndex + 2] = 0.78 * alpha;

              lineColors[lineVertexIndex + 3] = 0.02 * alpha;
              lineColors[lineVertexIndex + 4] = 0.52 * alpha;
              lineColors[lineVertexIndex + 5] = 0.78 * alpha;

              lineVertexIndex += 6;
              lineCount++;
            }
          }
        }

        particlesGeometry.attributes.position.needsUpdate = true;
        linesGeometry.attributes.position.needsUpdate = true;
        linesGeometry.attributes.color.needsUpdate = true;
        linesGeometry.setDrawRange(0, lineCount * 2);

        particlesMesh.rotation.y += 0.0006;
        linesMesh.rotation.y += 0.0006;
      }

      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    // Clean up WebGL resources
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      resizeObserver.disconnect();

      if (container && renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }

      particlesGeometry.dispose();
      particlesMaterial.dispose();
      texture.dispose();
      linesGeometry.dispose();
      linesMaterial.dispose();
      renderer.dispose();
    };
  }, [intensity]);

  return (
    <div
      ref={containerRef}
      className={`absolute inset-0 pointer-events-none overflow-hidden z-0 ${className}`}
      aria-hidden="true"
    />
  );
};
