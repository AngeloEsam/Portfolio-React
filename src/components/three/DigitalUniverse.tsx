import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface DigitalUniverseProps {
  isMobile: boolean;
  reducedMotion: boolean;
  isDark: boolean;
}

export default function DigitalUniverse({ isMobile, reducedMotion, isDark }: DigitalUniverseProps) {
  const universeGroup = useRef<THREE.Group>(null);
  const coreMesh = useRef<THREE.Mesh>(null);
  const cageMesh = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);
  const nodesGroup = useRef<THREE.Group>(null);
  const keyLightRef = useRef<THREE.PointLight>(null);

  // Mouse coordinates normalized to [-1, 1]
  const pointer = useRef({ x: 0, y: 0 });
  const scrollState = useRef({
    progress: 0,
    heroExit: 0,
    aboutProgress: 0,
  });

  // Track pointer across window so DOM interactions remain unobstructed
  useEffect(() => {
    if (isMobile || reducedMotion) return;
    const onPointerMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, [isMobile, reducedMotion]);

  // GSAP ScrollTrigger driving camera & sculpture transitions across the page
  useEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: document.documentElement,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1.2,
        onUpdate: (self) => {
          scrollState.current.progress = self.progress;
        },
      });

      const heroEl = document.getElementById('hero');
      if (heroEl) {
        ScrollTrigger.create({
          trigger: heroEl,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
          onUpdate: (self) => {
            scrollState.current.heroExit = self.progress;
          },
        });
      }

      const aboutEl = document.getElementById('about');
      if (aboutEl) {
        ScrollTrigger.create({
          trigger: aboutEl,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.2,
          onUpdate: (self) => {
            scrollState.current.aboutProgress = self.progress;
          },
        });
      }
    });

    return () => ctx.revert();
  }, [reducedMotion]);

  // Orbital satellite node positions
  const satelliteNodes = useMemo(() => {
    const count = isMobile ? 6 : 12;
    return Array.from({ length: count }, (_, i) => {
      const phi = Math.acos(-1 + (2 * i) / count);
      const theta = Math.sqrt(count * Math.PI) * phi;
      const radius = 2.85 + (i % 3) * 0.45;
      return {
        position: [
          radius * Math.cos(theta) * Math.sin(phi),
          radius * Math.sin(theta) * Math.sin(phi),
          radius * Math.cos(phi),
        ] as [number, number, number],
        scale: 0.06 + (i % 3) * 0.03,
      };
    });
  }, [isMobile]);

  // Deterministic particle field geometry (pure for React 19 compiler/linter)
  const particleGeometry = useMemo(() => {
    const count = isMobile ? 220 : 550;
    const positions = new Float32Array(count * 3);
    const pseudoRandom = (seed: number) => {
      const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
      return x - Math.floor(x);
    };
    for (let i = 0; i < count; i++) {
      const r = 4.5 + pseudoRandom(i * 3 + 1) * 14;
      const theta = pseudoRandom(i * 3 + 2) * Math.PI * 2;
      const phi = Math.acos(2 * pseudoRandom(i * 3 + 3) - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geo;
  }, [isMobile]);

  useEffect(() => {
    return () => {
      particleGeometry.dispose();
    };
  }, [particleGeometry]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const { progress, heroExit, aboutProgress } = scrollState.current;
    // Smooth bell curve peaking in the middle of the About section
    const aboutActive = Math.sin(aboutProgress * Math.PI);

    // Camera movement: starts at hero framing, glides forward & shifts laterally on scroll
    const targetCamX = (isMobile ? 0 : 0.6) + pointer.current.x * 0.45 - heroExit * 1.1 + aboutActive * 0.7;
    const targetCamY = pointer.current.y * 0.3 + Math.sin(progress * Math.PI) * 0.6 - aboutActive * 0.3;
    const targetCamZ = 6.2 - heroExit * 2.1 + progress * 1.4 - aboutActive * 0.65;

    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, targetCamX, dt * 3.5);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, targetCamY, dt * 3.5);
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, targetCamZ, dt * 3.5);
    state.camera.lookAt(
      THREE.MathUtils.lerp(0, -0.4, heroExit),
      0,
      0
    );

    if (universeGroup.current) {
      // Shift dominant sculpture right on hero, then glide left during About, then center
      const baseDesktopX = isMobile ? 0 : 1.35;
      const aboutShiftX = isMobile ? 0 : -1.5 * aboutActive;
      const targetX = THREE.MathUtils.lerp(baseDesktopX, -0.3, Math.min(heroExit * 1.2, 1)) + aboutShiftX;
      universeGroup.current.position.x = THREE.MathUtils.lerp(
        universeGroup.current.position.x,
        targetX,
        dt * 3
      );

      // Subtle scroll-driven scale transformation
      const targetScale = 1 + heroExit * 0.25 - progress * 0.15 + aboutActive * 0.12;
      universeGroup.current.scale.setScalar(
        THREE.MathUtils.lerp(universeGroup.current.scale.x, targetScale, dt * 3)
      );

      // Mouse parallax rotation + scroll-driven architectural twist
      if (!reducedMotion) {
        universeGroup.current.rotation.y = THREE.MathUtils.lerp(
          universeGroup.current.rotation.y,
          pointer.current.x * 0.35 + progress * Math.PI * 1.2 + aboutActive * 0.8,
          dt * 2.5
        );
        universeGroup.current.rotation.x = THREE.MathUtils.lerp(
          universeGroup.current.rotation.x,
          -pointer.current.y * 0.25 + heroExit * 0.4 - aboutActive * 0.25,
          dt * 2.5
        );
      }
    }

    if (!reducedMotion) {
      if (coreMesh.current) {
        coreMesh.current.rotation.y += dt * 0.22;
        coreMesh.current.rotation.x += dt * 0.12;
        const coreScale = 1 - aboutActive * 0.18;
        coreMesh.current.scale.setScalar(
          THREE.MathUtils.lerp(coreMesh.current.scale.x, coreScale, dt * 4)
        );
      }
      if (cageMesh.current) {
        cageMesh.current.rotation.y -= dt * 0.15;
        cageMesh.current.rotation.z += dt * 0.1;
        // Architectural lattice expands during About section
        const cageExpand = 1 + heroExit * 0.18 + aboutActive * 0.42;
        cageMesh.current.scale.setScalar(
          THREE.MathUtils.lerp(cageMesh.current.scale.x, cageExpand, dt * 4)
        );
      }
      if (ring1Ref.current) {
        ring1Ref.current.rotation.z += dt * 0.18;
        ring1Ref.current.rotation.x = THREE.MathUtils.lerp(
          ring1Ref.current.rotation.x,
          Math.PI / 3 + aboutActive * 0.5,
          dt * 3
        );
      }
      if (ring2Ref.current) {
        ring2Ref.current.rotation.z -= dt * 0.14;
        ring2Ref.current.rotation.y = THREE.MathUtils.lerp(
          ring2Ref.current.rotation.y,
          -0.5 + aboutActive * 0.7,
          dt * 3
        );
      }
      if (ring3Ref.current) ring3Ref.current.rotation.x += dt * 0.12;
      if (nodesGroup.current) nodesGroup.current.rotation.y += dt * 0.08;
    }

    // Interactive light following pointer slightly
    if (keyLightRef.current && !reducedMotion) {
      keyLightRef.current.position.x = THREE.MathUtils.lerp(
        keyLightRef.current.position.x,
        3 + pointer.current.x * 3,
        dt * 4
      );
      keyLightRef.current.position.y = THREE.MathUtils.lerp(
        keyLightRef.current.position.y,
        2 + pointer.current.y * 2.5,
        dt * 4
      );
    }

    // Subtle color shift on scroll
    if (keyLightRef.current) {
      const hue = THREE.MathUtils.lerp(0.6, 0.72, progress); // Blue -> Violet
      keyLightRef.current.color.setHSL(hue, 0.85, 0.62);
    }
    void t;
  });

  return (
    <>
      <fog attach="fog" args={[isDark ? '#05070c' : '#f8fafc', 6, 22]} />

      {/* Atmospheric & Interactive Lighting */}
      <ambientLight intensity={isDark ? 0.35 : 0.75} />
      <pointLight
        ref={keyLightRef}
        position={[3, 2, 4]}
        intensity={isDark ? 28 : 20}
        distance={18}
        color="#3b82f6"
      />
      <pointLight position={[-4, -3, -2]} intensity={isDark ? 16 : 12} distance={16} color="#8b5cf6" />
      <directionalLight position={[0, 5, 3]} intensity={isDark ? 0.9 : 1.2} color="#e2e8f0" />

      {/* Dominant Central Abstract Digital Sculpture */}
      <group ref={universeGroup} position={[isMobile ? 0 : 1.35, 0, 0]}>
        <Float
          speed={reducedMotion ? 0 : 1.6}
          rotationIntensity={reducedMotion ? 0 : 0.2}
          floatIntensity={reducedMotion ? 0 : 0.4}
        >
          {/* Inner Metallic Faceted Core */}
          <mesh ref={coreMesh}>
            <icosahedronGeometry args={[1.05, 1]} />
            <meshStandardMaterial
              color={isDark ? '#0f172a' : '#1e293b'}
              metalness={0.92}
              roughness={0.18}
              emissive="#1d4ed8"
              emissiveIntensity={isDark ? 0.35 : 0.25}
              flatShading
            />
          </mesh>

          {/* Outer Geodesic Wireframe Lattice */}
          <mesh ref={cageMesh}>
            <icosahedronGeometry args={[1.55, 1]} />
            <meshBasicMaterial
              color={isDark ? '#60a5fa' : '#2563eb'}
              wireframe
              transparent
              opacity={isDark ? 0.32 : 0.28}
            />
          </mesh>

          {/* Orbital Metallic Torus Rings */}
          <mesh ref={ring1Ref} rotation={[Math.PI / 3, 0.3, 0]}>
            <torusGeometry args={[2.05, 0.018, 16, 100]} />
            <meshStandardMaterial
              color="#3b82f6"
              metalness={0.9}
              roughness={0.2}
              emissive="#3b82f6"
              emissiveIntensity={0.6}
            />
          </mesh>

          <mesh ref={ring2Ref} rotation={[-Math.PI / 3.5, -0.5, 0.4]}>
            <torusGeometry args={[2.4, 0.014, 16, 100]} />
            <meshStandardMaterial
              color="#8b5cf6"
              metalness={0.9}
              roughness={0.2}
              emissive="#8b5cf6"
              emissiveIntensity={0.5}
            />
          </mesh>

          <mesh ref={ring3Ref} rotation={[Math.PI / 2.1, 0.8, -0.2]}>
            <torusGeometry args={[2.75, 0.01, 16, 100]} />
            <meshBasicMaterial color="#22d3ee" transparent opacity={0.35} />
          </mesh>

          {/* Floating Geometric Nodes */}
          <group ref={nodesGroup}>
            {satelliteNodes.map((node, idx) => (
              <mesh key={idx} position={node.position} scale={node.scale}>
                <octahedronGeometry args={[1, 0]} />
                <meshStandardMaterial
                  color={idx % 2 === 0 ? '#60a5fa' : '#a78bfa'}
                  emissive={idx % 2 === 0 ? '#3b82f6' : '#8b5cf6'}
                  emissiveIntensity={0.9}
                  metalness={0.8}
                  roughness={0.2}
                />
              </mesh>
            ))}
          </group>
        </Float>
      </group>

      {/* Depth Particle Field */}
      <points geometry={particleGeometry}>
        <pointsMaterial
          size={isMobile ? 0.045 : 0.035}
          color="#93c5fd"
          transparent
          opacity={0.55}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Subtle Ambient Sparkles */}
      {!reducedMotion && (
        <Sparkles
          count={isMobile ? 35 : 70}
          scale={[12, 8, 10]}
          size={1.6}
          speed={0.25}
          opacity={0.4}
          color="#60a5fa"
        />
      )}
    </>
  );
}
