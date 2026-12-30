import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useTheme } from '../context/ThemeContext';

interface HeroSculpture3DProps {
  className?: string;
}

/**
 * Interactive procedural Three.js sculpture for the hero stage.
 * - Adapts materials and lighting seamlessly to dark Obsidian / light Studio Paper themes
 * - Caps DPR for silky 60fps performance on mobile and Retina displays
 * - Pauses rendering when tab is hidden and respects prefers-reduced-motion
 */
export function HeroSculpture3D({ className }: HeroSculpture3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { theme } = useTheme();
  const themeRef = useRef(theme);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const width = container.clientWidth || 560;
    const height = container.clientHeight || 560;

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(0, 0.1, 9.2);

    // Master sculpture group
    const group = new THREE.Group();
    scene.add(group);

    // Primary sculpted Torus Knot (matte anodized metal + ceramic feel)
    const knotGeometry = new THREE.TorusKnotGeometry(1.32, 0.36, 200, 32, 2, 3);
    const knotMaterial = new THREE.MeshPhysicalMaterial({
      color: themeRef.current === 'dark' ? 0x1d1d22 : 0xe9e4da,
      metalness: themeRef.current === 'dark' ? 0.72 : 0.18,
      roughness: themeRef.current === 'dark' ? 0.24 : 0.42,
      clearcoat: 0.65,
      clearcoatRoughness: 0.22,
      reflectivity: 0.9,
    });
    const knotMesh = new THREE.Mesh(knotGeometry, knotMaterial);
    group.add(knotMesh);

    // Delicate architectural wireframe cage hovering around the knot
    const wireGeometry = new THREE.IcosahedronGeometry(2.35, 1);
    const wireMaterial = new THREE.MeshBasicMaterial({
      color: themeRef.current === 'dark' ? 0xf2efe9 : 0x141413,
      wireframe: true,
      transparent: true,
      opacity: themeRef.current === 'dark' ? 0.065 : 0.075,
    });
    const wireCage = new THREE.Mesh(wireGeometry, wireMaterial);
    group.add(wireCage);

    // Outer precision orbital ring — warm editorial vermilion
    const outerRingGeometry = new THREE.TorusGeometry(2.52, 0.016, 16, 160);
    const outerRingMaterial = new THREE.MeshStandardMaterial({
      color: 0xe04f26,
      metalness: 0.4,
      roughness: 0.35,
      emissive: 0x3b1206,
      emissiveIntensity: themeRef.current === 'dark' ? 0.35 : 0.08,
    });
    const outerRing = new THREE.Mesh(outerRingGeometry, outerRingMaterial);
    outerRing.rotation.x = Math.PI * 0.38;
    outerRing.rotation.y = Math.PI * 0.16;
    group.add(outerRing);

    // Inner counter-rotating brushed metallic ring
    const innerRingGeometry = new THREE.TorusGeometry(2.12, 0.012, 16, 140);
    const innerRingMaterial = new THREE.MeshStandardMaterial({
      color: themeRef.current === 'dark' ? 0xb7b2a9 : 0x5c574f,
      metalness: 0.85,
      roughness: 0.25,
    });
    const innerRing = new THREE.Mesh(innerRingGeometry, innerRingMaterial);
    innerRing.rotation.x = -Math.PI * 0.28;
    innerRing.rotation.z = Math.PI * 0.22;
    group.add(innerRing);

    // Precision orbital satellite sphere
    const satelliteGeometry = new THREE.SphereGeometry(0.11, 24, 24);
    const satelliteMaterial = new THREE.MeshStandardMaterial({
      color: 0xe04f26,
      metalness: 0.3,
      roughness: 0.25,
    });
    const satellite = new THREE.Mesh(satelliteGeometry, satelliteMaterial);
    satellite.position.set(2.52, 0, 0);
    outerRing.add(satellite);

    // Secondary pale counterbalance sphere
    const counterGeometry = new THREE.SphereGeometry(0.065, 20, 20);
    const counterMaterial = new THREE.MeshStandardMaterial({
      color: themeRef.current === 'dark' ? 0xf2efe9 : 0x262522,
      metalness: 0.5,
      roughness: 0.3,
    });
    const counterSphere = new THREE.Mesh(counterGeometry, counterMaterial);
    counterSphere.position.set(-2.12, 0, 0);
    innerRing.add(counterSphere);

    // Studio three-point lighting
    const ambientLight = new THREE.AmbientLight(0xf5f2ec, themeRef.current === 'dark' ? 0.55 : 1.05);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xfff4e6, themeRef.current === 'dark' ? 3.2 : 2.1);
    keyLight.position.set(4.5, 4.2, 5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xe04f26, themeRef.current === 'dark' ? 2.4 : 1.25);
    rimLight.position.set(-5, -2.5, -3.2);
    scene.add(rimLight);

    const fillLight = new THREE.PointLight(0xd9d4ca, themeRef.current === 'dark' ? 1.8 : 0.9, 18);
    fillLight.position.set(-3, 3.5, 3);
    scene.add(fillLight);

    // Pointer interaction target
    const pointer = { x: 0, y: 0 };
    const currentRotation = { x: 0, y: 0 };

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    };

    const onPointerLeave = () => {
      pointer.x = 0;
      pointer.y = 0;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    container.addEventListener('pointerleave', onPointerLeave, { passive: true });

    // Resize observer
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 320;
      const h = container.clientHeight || 320;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    // Sync theme materials smoothly on every frame check
    let appliedTheme = themeRef.current;
    const applyThemePalette = (mode: 'dark' | 'light') => {
      if (mode === 'dark') {
        knotMaterial.color.setHex(0x1d1d22);
        knotMaterial.metalness = 0.72;
        knotMaterial.roughness = 0.24;
        wireMaterial.color.setHex(0xf2efe9);
        wireMaterial.opacity = 0.065;
        innerRingMaterial.color.setHex(0xb7b2a9);
        counterMaterial.color.setHex(0xf2efe9);
        outerRingMaterial.emissiveIntensity = 0.35;
        ambientLight.intensity = 0.55;
        keyLight.intensity = 3.2;
        rimLight.intensity = 2.4;
        fillLight.intensity = 1.8;
      } else {
        knotMaterial.color.setHex(0xe9e4da);
        knotMaterial.metalness = 0.18;
        knotMaterial.roughness = 0.42;
        wireMaterial.color.setHex(0x141413);
        wireMaterial.opacity = 0.075;
        innerRingMaterial.color.setHex(0x5c574f);
        counterMaterial.color.setHex(0x262522);
        outerRingMaterial.emissiveIntensity = 0.08;
        ambientLight.intensity = 1.05;
        keyLight.intensity = 2.1;
        rimLight.intensity = 1.25;
        fillLight.intensity = 0.9;
      }
    };

    // Animation loop
    let rafId = 0;
    let lastTime = performance.now();
    let elapsed = 0;

    const animate = (now: number) => {
      rafId = requestAnimationFrame(animate);

      if (document.hidden) {
        lastTime = now;
        return;
      }

      if (appliedTheme !== themeRef.current) {
        appliedTheme = themeRef.current;
        applyThemePalette(appliedTheme);
      }

      const delta = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      elapsed += prefersReducedMotion ? 0 : delta;

      const scrollFactor = Math.min(window.scrollY / 900, 1);

      // Gentle damped pointer tilt
      currentRotation.x += (pointer.y * 0.28 - currentRotation.x) * 0.055;
      currentRotation.y += (pointer.x * 0.36 - currentRotation.y) * 0.055;

      knotMesh.rotation.x = elapsed * 0.18 + scrollFactor * 0.65;
      knotMesh.rotation.y = elapsed * 0.24 + scrollFactor * 0.9;

      wireCage.rotation.x = -elapsed * 0.06;
      wireCage.rotation.y = elapsed * 0.09;

      outerRing.rotation.z = elapsed * 0.22;
      innerRing.rotation.z = -elapsed * 0.16;
      innerRing.rotation.y = Math.sin(elapsed * 0.35) * 0.25;

      group.rotation.x = currentRotation.x;
      group.rotation.y = currentRotation.y;
      group.position.y = Math.sin(elapsed * 0.85) * 0.1 - scrollFactor * 0.35;

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerleave', onPointerLeave);

      knotGeometry.dispose();
      knotMaterial.dispose();
      wireGeometry.dispose();
      wireMaterial.dispose();
      outerRingGeometry.dispose();
      outerRingMaterial.dispose();
      innerRingGeometry.dispose();
      innerRingMaterial.dispose();
      satelliteGeometry.dispose();
      satelliteMaterial.dispose();
      counterGeometry.dispose();
      counterMaterial.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={className}
      role="img"
      aria-label="Interactive 3D architectural knot sculpture with orbiting brushed metal rings"
    />
  );
}
