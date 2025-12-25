import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { MeshDistortMaterial, Sphere } from "@react-three/drei";
import { useRef, useState, useEffect, useMemo } from "react";
import * as THREE from "three";

const AnimatedBlob = () => {
  const meshRef = useRef<THREE.Mesh>(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const { viewport } = useThree();
  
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

  useFrame((state) => {
    if (!meshRef.current) return;
    
    const time = state.clock.getElapsedTime();
    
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
  });

  return (
    <Sphere ref={meshRef} args={[1.8, 128, 128]} position={[0, 0, 0]}>
      <MeshDistortMaterial
        color="#c0102e"
        attach="material"
        distort={0.4}
        speed={2}
        roughness={0.2}
        metalness={0.8}
        emissive="#7a0a1d"
        emissiveIntensity={0.3}
      />
    </Sphere>
  );
};

// Visible light beam cone
const LightBeam = ({ position, color, rotationZ = 0 }: { position: [number, number, number]; color: string; rotationZ?: number }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (!meshRef.current) return;
    const time = state.clock.getElapsedTime();
    // Subtle flickering opacity
    (meshRef.current.material as THREE.MeshBasicMaterial).opacity = 0.15 + Math.sin(time * 2 + position[0]) * 0.05;
  });

  return (
    <mesh ref={meshRef} position={position} rotation={[0, 0, rotationZ]}>
      <coneGeometry args={[3, 12, 32, 1, true]} />
      <meshBasicMaterial
        color={color}
        transparent
        opacity={0.18}
        side={THREE.DoubleSide}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  );
};

// Stage spotlights - dramatic lighting from above with visible beams
const StageSpotlights = () => {
  return (
    <>
      {/* Visible light beam cones */}
      <LightBeam position={[-5, 2, -2]} color="#d4a574" rotationZ={0.3} />
      <LightBeam position={[-2, 2.5, -1]} color="#f4d03f" rotationZ={0.15} />
      <LightBeam position={[2, 2.5, -1]} color="#f39c12" rotationZ={-0.15} />
      <LightBeam position={[5, 2, -2]} color="#e67e22" rotationZ={-0.3} />
      
      {/* Actual spotlight lights for illumination */}
      <spotLight
        position={[-5, 8, 0]}
        angle={0.4}
        penumbra={1}
        intensity={50}
        color="#d4a574"
        distance={20}
      />
      <spotLight
        position={[-2, 9, 0]}
        angle={0.45}
        penumbra={1}
        intensity={60}
        color="#f4d03f"
        distance={25}
      />
      <spotLight
        position={[2, 9, 0]}
        angle={0.45}
        penumbra={1}
        intensity={60}
        color="#f39c12"
        distance={25}
      />
      <spotLight
        position={[5, 8, 0]}
        angle={0.4}
        penumbra={1}
        intensity={50}
        color="#e67e22"
        distance={20}
      />
    </>
  );
};

const Lights = () => {
  return (
    <>
      <ambientLight intensity={0.03} />
      <StageSpotlights />
      {/* Accent lights for the blob */}
      <pointLight position={[3, -2, 3]} color="#ff4757" intensity={2} />
      <pointLight position={[-3, -2, 3]} color="#c0102e" intensity={2} />
    </>
  );
};

// Floating particles around the blob
const Particles = () => {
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
    particlesRef.current.rotation.y = state.clock.getElapsedTime() * 0.05;
    particlesRef.current.rotation.x = state.clock.getElapsedTime() * 0.03;
  });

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
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  );
};

export const FluidBlob = () => {
  const [isVisible, setIsVisible] = useState(true);
  
  // Check for reduced motion preference
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) {
      setIsVisible(false);
    }
  }, []);

  if (!isVisible) return null;

  return (
    <div className="absolute inset-0 z-[1] pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        <Lights />
        <AnimatedBlob />
        <Particles />
      </Canvas>
    </div>
  );
};
