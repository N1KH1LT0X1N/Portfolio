import { Canvas, useFrame } from "@react-three/fiber";
import { MeshDistortMaterial, Sphere } from "@react-three/drei";
import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";
import { useRef, useState, useEffect, useMemo } from "react";
import * as THREE from "three";

interface AnimatedBlobProps {
  scrollProgress: number;
  mousePosition: { x: number; y: number };
}

const AnimatedBlob = ({ scrollProgress, mousePosition }: AnimatedBlobProps) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<any>(null);
  const [pulseScale, setPulseScale] = useState(1);
  const [isClicked, setIsClicked] = useState(false);

  // Handle click pulse effect
  useEffect(() => {
    const handleClick = () => {
      setIsClicked(true);
      setPulseScale(1.2);
      
      const decay = () => {
        setPulseScale(prev => {
          const next = prev - 0.015;
          if (next <= 1) {
            setIsClicked(false);
            return 1;
          }
          requestAnimationFrame(decay);
          return next;
        });
      };
      requestAnimationFrame(decay);
    };
    
    window.addEventListener("click", handleClick);
    return () => window.removeEventListener("click", handleClick);
  }, []);

  // Dynamic color based on mouse and time
  const getDynamicColor = (time: number) => {
    const mouseInfluence = (mousePosition.x + 1) * 0.5;
    const timeInfluence = Math.sin(time * 0.2) * 0.5 + 0.5;
    const baseHue = 350;
    const hueShift = mouseInfluence * 50 + timeInfluence * 25;
    const finalHue = (baseHue + hueShift) % 360;
    return new THREE.Color().setHSL(finalHue / 360, 0.8, 0.3 + timeInfluence * 0.1);
  };

  const getEmissiveColor = (time: number) => {
    const mouseInfluence = (mousePosition.x + 1) * 0.5;
    const timeInfluence = Math.sin(time * 0.15) * 0.5 + 0.5;
    const baseHue = 350;
    const hueShift = mouseInfluence * 30 + timeInfluence * 15;
    const finalHue = (baseHue + hueShift) % 360;
    return new THREE.Color().setHSL(finalHue / 360, 0.85, 0.15 + timeInfluence * 0.08);
  };

  useFrame((state) => {
    if (!meshRef.current) return;
    
    const time = state.clock.getElapsedTime();
    
    // Scale based on scroll + pulse
    const baseScale = Math.max(0.2, 1 - scrollProgress * 0.8);
    const targetScale = baseScale * pulseScale;
    meshRef.current.scale.setScalar(
      THREE.MathUtils.lerp(meshRef.current.scale.x, targetScale, 0.08)
    );
    
    // Rotation based on mouse
    meshRef.current.rotation.x = THREE.MathUtils.lerp(
      meshRef.current.rotation.x,
      mousePosition.y * 0.2,
      0.04
    );
    meshRef.current.rotation.y = THREE.MathUtils.lerp(
      meshRef.current.rotation.y,
      mousePosition.x * 0.2 + time * 0.08,
      0.04
    );
    
    // Floating animation
    meshRef.current.position.y = Math.sin(time * 0.4) * 0.1;
    meshRef.current.position.x = Math.cos(time * 0.25) * 0.08;
    
    // Update material
    if (materialRef.current) {
      materialRef.current.opacity = THREE.MathUtils.lerp(
        materialRef.current.opacity,
        Math.max(0.15, 0.7 - scrollProgress * 0.6),
        0.08
      );
      materialRef.current.color = getDynamicColor(time);
      materialRef.current.emissive = getEmissiveColor(time);
      materialRef.current.emissiveIntensity = isClicked 
        ? THREE.MathUtils.lerp(materialRef.current.emissiveIntensity, 1.0, 0.25)
        : THREE.MathUtils.lerp(materialRef.current.emissiveIntensity, 0.35, 0.04);
    }
  });

  return (
    <Sphere ref={meshRef} args={[1.2, 96, 96]} position={[0, 0, 0]}>
      <MeshDistortMaterial
        ref={materialRef}
        color="#c0102e"
        attach="material"
        distort={0.35}
        speed={1.5}
        roughness={0.25}
        metalness={0.7}
        emissive="#7a0a1d"
        emissiveIntensity={0.35}
        transparent
        opacity={0.7}
      />
    </Sphere>
  );
};

const Lights = () => (
  <>
    <ambientLight intensity={0.15} />
    <pointLight position={[8, 8, 8]} color="#ff6b6b" intensity={0.8} />
    <pointLight position={[-8, -8, -4]} color="#d4a574" intensity={0.5} />
    <spotLight
      position={[0, 4, 4]}
      angle={0.4}
      penumbra={1}
      intensity={1.2}
      color="#ff4757"
    />
    <directionalLight position={[4, 4, 4]} intensity={0.3} color="#ffeaa7" />
  </>
);

interface ParticlesProps {
  scrollProgress: number;
}

const Particles = ({ scrollProgress }: ParticlesProps) => {
  const particlesRef = useRef<THREE.Points>(null);
  
  const particles = useMemo(() => {
    const count = 80;
    const positions = new Float32Array(count * 3);
    
    for (let i = 0; i < count; i++) {
      const radius = 2 + Math.random() * 1.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);
    }
    
    return positions;
  }, []);

  useFrame((state) => {
    if (!particlesRef.current) return;
    const time = state.clock.getElapsedTime();
    particlesRef.current.rotation.y = time * 0.03;
    particlesRef.current.rotation.x = time * 0.02;
    
    const targetScale = Math.max(0.2, 1 - scrollProgress * 0.7);
    particlesRef.current.scale.setScalar(
      THREE.MathUtils.lerp(particlesRef.current.scale.x, targetScale, 0.08)
    );
  });

  const opacity = Math.max(0.05, 0.4 - scrollProgress * 0.35);

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particles.length / 3}
          array={particles}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.025}
        color="#ff6b6b"
        transparent
        opacity={opacity}
        sizeAttenuation
      />
    </points>
  );
};

const PostProcessing = () => (
  <EffectComposer>
    <Bloom
      intensity={0.8}
      luminanceThreshold={0.25}
      luminanceSmoothing={0.9}
      mipmapBlur
    />
    <Vignette eskil={false} offset={0.1} darkness={0.3} />
  </EffectComposer>
);

export const FluidBlob = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) setIsVisible(false);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const progress = Math.min(1, window.scrollY / window.innerHeight);
      setScrollProgress(progress);
    };
    
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: -(e.clientY / window.innerHeight) * 2 + 1,
      });
    };
    
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  if (!isVisible) return null;

  const containerOpacity = Math.max(0, 1 - scrollProgress * 1.5);

  return (
    <div 
      className="absolute inset-0 z-[1] pointer-events-none"
      style={{ opacity: containerOpacity }}
    >
      <Canvas
        camera={{ position: [0, 0, 4.5], fov: 50 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        <Lights />
        <AnimatedBlob scrollProgress={scrollProgress} mousePosition={mousePosition} />
        <Particles scrollProgress={scrollProgress} />
        <PostProcessing />
      </Canvas>
    </div>
  );
};