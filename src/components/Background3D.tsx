'use client';

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

export default function Background3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [webglSupported, setWebglSupported] = useState(true);

  useEffect(() => {
    // 1. Detect WebGL support
    const checkWebGL = () => {
      try {
        const canvas = document.createElement('canvas');
        return !!(
          window.WebGLRenderingContext &&
          (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
        );
      } catch {
        return false;
      }
    };

    if (!checkWebGL()) {
      setWebglSupported(false);
      init2DCanvasFallback();
      return;
    }

    // 2. Initialize Three.js 3D Particles
    let renderer: THREE.WebGLRenderer;
    let scene: THREE.Scene;
    let camera: THREE.PerspectiveCamera;
    let particleSystem: THREE.Points;
    let animationFrameId: number;

    const particleCount = 600;
    const positions = new Float32Array(particleCount * 3);
    const originalPositions = new Float32Array(particleCount * 3);
    const velocities: { x: number; y: number; z: number }[] = [];

    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };

    const initThree = () => {
      if (!containerRef.current || !canvasRef.current) return;

      const width = window.innerWidth;
      const height = window.innerHeight;

      // Scene & Camera
      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
      camera.position.z = 250;

      // Renderer
      renderer = new THREE.WebGLRenderer({
        canvas: canvasRef.current,
        alpha: true,
        antialias: true,
      });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

      // Particle Geometry setup
      const geometry = new THREE.BufferGeometry();
      for (let i = 0; i < particleCount; i++) {
        const x = (Math.random() - 0.5) * 500;
        const y = (Math.random() - 0.5) * 500;
        const z = (Math.random() - 0.5) * 500;

        positions[i * 3] = x;
        positions[i * 3 + 1] = y;
        positions[i * 3 + 2] = z;

        originalPositions[i * 3] = x;
        originalPositions[i * 3 + 1] = y;
        originalPositions[i * 3 + 2] = z;

        velocities.push({
          x: (Math.random() - 0.5) * 0.15,
          y: (Math.random() - 0.5) * 0.15,
          z: (Math.random() - 0.5) * 0.15,
        });
      }

      geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

      // Circular texture generator using Canvas
      const createCircleTexture = () => {
        const canvas = document.createElement('canvas');
        canvas.width = 16;
        canvas.height = 16;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          const grad = ctx.createRadialGradient(8, 8, 0, 8, 8, 8);
          grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
          grad.addColorStop(0.5, 'rgba(255, 255, 255, 0.4)');
          grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
          ctx.fillStyle = grad;
          ctx.fillRect(0, 0, 16, 16);
        }
        return new THREE.CanvasTexture(canvas);
      };

      // Material
      const material = new THREE.PointsMaterial({
        size: 3.5,
        map: createCircleTexture(),
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });

      particleSystem = new THREE.Points(geometry, material);
      scene.add(particleSystem);

      // Event Listeners
      window.addEventListener('resize', handleResize);
      window.addEventListener('mousemove', handleMouseMove);

      animate();
    };

    const handleResize = () => {
      if (!camera || !renderer) return;
      const width = window.innerWidth;
      const height = window.innerHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    const handleMouseMove = (e: MouseEvent) => {
      // Normalize mouse coordinates (-1 to 1)
      mouse.targetX = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.targetY = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      // Smooth mouse interpolation (easing)
      mouse.x += (mouse.targetX - mouse.x) * 0.08;
      mouse.y += (mouse.targetY - mouse.y) * 0.08;

      // Subtle rotation of the entire particle system
      particleSystem.rotation.y += 0.0006;
      particleSystem.rotation.x += 0.0002;

      const posAttribute = particleSystem.geometry.getAttribute('position') as THREE.BufferAttribute;

      // Update individual particles
      for (let i = 0; i < particleCount; i++) {
        let x = posAttribute.getX(i);
        let y = posAttribute.getY(i);
        let z = posAttribute.getZ(i);

        // Standard drift movement
        x += velocities[i].x;
        y += velocities[i].y;
        z += velocities[i].z;

        // Interaction with mouse: push particles slightly
        // Project mouse coordinates to 3D space roughly
        const mouse3D = new THREE.Vector3(
          mouse.x * 200,
          mouse.y * 200,
          0
        );
        const particlePos = new THREE.Vector3(x, y, z);
        const distance = particlePos.distanceTo(mouse3D);

        if (distance < 120) {
          const dir = particlePos.clone().sub(mouse3D).normalize();
          const force = (120 - distance) * 0.05;
          x += dir.x * force;
          y += dir.y * force;
        }

        // Boundary checks and return to original bounds
        if (Math.abs(x) > 300) x = originalPositions[i * 3];
        if (Math.abs(y) > 300) y = originalPositions[i * 3 + 1];
        if (Math.abs(z) > 300) z = originalPositions[i * 3 + 2];

        posAttribute.setXYZ(i, x, y, z);
      }

      posAttribute.needsUpdate = true;
      renderer.render(scene, camera);
    };

    initThree();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      if (renderer) renderer.dispose();
    };

    // 3. Fallback Canvas 2D System
    function init2DCanvasFallback() {
      if (!canvasRef.current) return;
      const ctx = canvasRef.current.getContext('2d');
      if (!ctx) return;

      let width = (canvasRef.current.width = window.innerWidth);
      let height = (canvasRef.current.height = window.innerHeight);

      const particles: {
        x: number;
        y: number;
        radius: number;
        vx: number;
        vy: number;
        alpha: number;
      }[] = [];

      for (let i = 0; i < 150; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          radius: Math.random() * 2 + 1,
          vx: (Math.random() - 0.5) * 0.4,
          vy: (Math.random() - 0.5) * 0.4,
          alpha: Math.random() * 0.5 + 0.2,
        });
      }

      const mousePos = { x: width / 2, y: height / 2 };
      const handleMouseMove2D = (e: MouseEvent) => {
        mousePos.x = e.clientX;
        mousePos.y = e.clientY;
      };

      const handleResize2D = () => {
        if (!canvasRef.current) return;
        width = canvasRef.current.width = window.innerWidth;
        height = canvasRef.current.height = window.innerHeight;
      };

      window.addEventListener('mousemove', handleMouseMove2D);
      window.addEventListener('resize', handleResize2D);

      let animId: number;

      const draw = () => {
        ctx.clearRect(0, 0, width, height);

        particles.forEach((p) => {
          p.x += p.vx;
          p.y += p.vy;

          // Mouse interaction (push away)
          const dx = p.x - mousePos.x;
          const dy = p.y - mousePos.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 100) {
            const force = (100 - dist) * 0.02;
            p.x += (dx / dist) * force;
            p.y += (dy / dist) * force;
          }

          // Screen edge loops
          if (p.x < 0) p.x = width;
          if (p.x > width) p.x = 0;
          if (p.y < 0) p.y = height;
          if (p.y > height) p.y = 0;

          // Draw particle
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(59, 130, 246, ${p.alpha})`; // electric-blue base color
          ctx.fill();
        });

        animId = requestAnimationFrame(draw);
      };

      draw();

      return () => {
        cancelAnimationFrame(animId);
        window.removeEventListener('mousemove', handleMouseMove2D);
        window.removeEventListener('resize', handleResize2D);
      };
    }
  }, [webglSupported]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-[1] overflow-hidden"
    >
      {/* Background dark gradients */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_var(--bg-secondary)_0%,_var(--bg-primary)_100%)] opacity-90" />
      {/* Dynamic ambient color glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-accent-primary/10 blur-[150px] animate-pulse-slow" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-accent-secondary/8 blur-[150px] animate-pulse-slow [animation-delay:2s]" />

      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full opacity-65" />
    </div>
  );
}
