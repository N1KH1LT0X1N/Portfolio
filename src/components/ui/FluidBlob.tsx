import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { MeshDistortMaterial, Sphere } from "@react-three/drei";
import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";
import { useRef, useState, useEffect, useMemo } from "react";
import * as THREE from "three";

interface AnimatedBlobProps {
  scrollProgress: number;
}

const AnimatedBlob = ({ scrollProgress }: AnimatedBlobProps) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<any>(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [pulseScale, setPulseScale] = useState(1);
  const [isClicked, setIsClicked] = useState(false);
  const startTime = useRef(Date.now());
  
  // Track mouse position
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMouse({
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: -(e.clientY / window.innerHeight) * 2 + 1,
      });
    };
    
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Handle click pulse effect
  useEffect(() => {
    const handleClick = () => {
      setIsClicked(true);
      setPulseScale(1.3);
      
      // Ripple decay
      const decay = () => {
        setPulseScale(prev => {
          const next = prev - 0.02;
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

  // Calculate dynamic color based on mouse position and time
  const getDynamicColor = (time: number) => {
    // Base hue shifts based on mouse position (0-360)
    const mouseInfluence = (mouse.x + 1) * 0.5; // 0 to 1
    const timeInfluence = Math.sin(time * 0.2) * 0.5 + 0.5; // 0 to 1
    
    // Hue range: crimson (0) to magenta (320) to amber (45)
    const baseHue = 350; // Crimson base
    const hueShift = mouseInfluence * 60 + timeInfluence * 30; // Shift up to 90 degrees
    const finalHue = (baseHue + hueShift) % 360;
    
    // Convert HSL to RGB for Three.js
    const h = finalHue / 360;
    const s = 0.85;
    const l = 0.35 + timeInfluence * 0.1;
    
    return new THREE.Color().setHSL(h, s, l);
  };

  const getEmissiveColor = (time: number) => {
    const mouseInfluence = (mouse.x + 1) * 0.5;
    const timeInfluence = Math.sin(time * 0.15) * 0.5 + 0.5;
    
    const baseHue = 350;
    const hueShift = mouseInfluence * 40 + timeInfluence * 20;
    const finalHue = (baseHue + hueShift) % 360;
    
    const h = finalHue / 360;
    const s = 0.9;
    const l = 0.2 + timeInfluence * 0.1;
    
    return new THREE.Color().setHSL(h, s, l);
  };

  useFrame((state) => {
    if (!meshRef.current) return;
    
    const time = state.clock.getElapsedTime();
    
    // Scale based on scroll (shrinks as you scroll down) + pulse effect
    const baseScale = Math.max(0.3, 1 - scrollProgress * 0.7);
    const targetScale = baseScale * pulseScale;
    meshRef.current.scale.setScalar(
      THREE.MathUtils.lerp(meshRef.current.scale.x, targetScale, 0.1)
    );
    
    // Smooth blob rotation based on mouse
    meshRef.current.rotation.x = THREE.MathUtils.lerp(
      meshRef.current.rotation.x,
      mouse.y * 0.3,
      0.05
    );
    meshRef.current.rotation.y = THREE.MathUtils.lerp(
      meshRef.current.rotation.y,
      mouse.x * 0.3 + time * 0.1,
      0.05
    );
    
    // Subtle floating animation
    meshRef.current.position.y = Math.sin(time * 0.5) * 0.15;
    meshRef.current.position.x = Math.cos(time * 0.3) * 0.1;
    
    // Update material color and opacity based on scroll
    if (materialRef.current) {
      materialRef.current.opacity = THREE.MathUtils.lerp(
        materialRef.current.opacity,
        Math.max(0.2, 1 - scrollProgress * 0.8),
        0.1
      );
      
      // Dynamic color shifting
      materialRef.current.color = getDynamicColor(time);
      materialRef.current.emissive = getEmissiveColor(time);
      
      // Boost emissive on click
      if (isClicked) {
        materialRef.current.emissiveIntensity = THREE.MathUtils.lerp(
          materialRef.current.emissiveIntensity,
          1.2,
          0.3
        );
      } else {
        materialRef.current.emissiveIntensity = THREE.MathUtils.lerp(
          materialRef.current.emissiveIntensity,
          0.4,
          0.05
        );
      }
    }
  });

  return (
    <Sphere ref={meshRef} args={[1.8, 128, 128]} position={[0, 0, 0]}>
      <MeshDistortMaterial
        ref={materialRef}
        color="#c0102e"
        attach="material"
        distort={0.4}
        speed={2}
        roughness={0.2}
        metalness={0.8}
        emissive="#7a0a1d"
        emissiveIntensity={0.4}
        transparent
        opacity={1}
      />
    </Sphere>
  );
};

const Lights = () => {
  return (
    <>
      <ambientLight intensity={0.2} />
      <pointLight position={[10, 10, 10]} color="#ff6b6b" intensity={1.2} />
      <pointLight position={[-10, -10, -5]} color="#d4a574" intensity={0.8} />
      <spotLight
        position={[0, 5, 5]}
        angle={0.3}
        penumbra={1}
        intensity={2}
        color="#ff4757"
        castShadow
      />
      <directionalLight position={[5, 5, 5]} intensity={0.5} color="#ffeaa7" />
    </>
  );
};

interface ParticlesProps {
  scrollProgress: number;
}

const Particles = ({ scrollProgress }: ParticlesProps) => {
  const particlesRef = useRef<THREE.Points>(null);
  
  const particles = useMemo(() => {
    const count = 150;
    const positions = new Float32Array(count * 3);
    
    for (let i = 0; i < count; i++) {
      const radius = 2.5 + Math.random() * 2;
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
    particlesRef.current.rotation.y = time * 0.05;
    particlesRef.current.rotation.x = time * 0.03;
    
    // Scale particles with scroll
    const targetScale = Math.max(0.3, 1 - scrollProgress * 0.6);
    particlesRef.current.scale.setScalar(
      THREE.MathUtils.lerp(particlesRef.current.scale.x, targetScale, 0.1)
    );
  });

  const opacity = Math.max(0.1, 0.6 - scrollProgress * 0.5);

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
        size={0.03}
        color="#ff6b6b"
        transparent
        opacity={opacity}
        sizeAttenuation
      />
    </points>
  );
};

const PostProcessing = () => {
  return (
    <EffectComposer>
      <Bloom
        intensity={1.2}
        luminanceThreshold={0.2}
        luminanceSmoothing={0.9}
        mipmapBlur
      />
      <Vignette eskil={false} offset={0.1} darkness={0.4} />
    </EffectComposer>
  );
};

export const FluidBlob = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);
  
  // Check for reduced motion preference
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) {
      setIsVisible(false);
    }
  }, []);

  // Track scroll progress (0 to 1 over first viewport height)
  useEffect(() => {
    const handleScroll = () => {
      const progress = Math.min(1, window.scrollY / window.innerHeight);
      setScrollProgress(progress);
    };
    
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!isVisible) return null;

  // Fade out the entire canvas container based on scroll
  const containerOpacity = Math.max(0, 1 - scrollProgress * 1.2);

  return (
    <div 
      className="absolute inset-0 z-[1] pointer-events-none transition-opacity duration-300"
      style={{ opacity: containerOpacity }}
    >
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        <Lights />
        <AnimatedBlob scrollProgress={scrollProgress} />
        <Particles scrollProgress={scrollProgress} />
        <PostProcessing />
      </Canvas>
    </div>
  );
};
