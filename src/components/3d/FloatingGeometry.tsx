import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Mesh, Group } from 'three';
import { Float, MeshDistortMaterial } from '@react-three/drei';

export const FloatingGeometry = () => {
  const groupRef = useRef<Group>(null);
  const torusRef = useRef<Mesh>(null);
  const icosahedronRef = useRef<Mesh>(null);
  const octahedronRef = useRef<Mesh>(null);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    
    if (groupRef.current) {
      groupRef.current.rotation.y = time * 0.05;
    }
    
    if (torusRef.current) {
      torusRef.current.rotation.x = time * 0.3;
      torusRef.current.rotation.z = time * 0.2;
    }
    
    if (icosahedronRef.current) {
      icosahedronRef.current.rotation.y = time * 0.4;
      icosahedronRef.current.position.y = Math.sin(time * 0.5) * 0.3;
    }
    
    if (octahedronRef.current) {
      octahedronRef.current.rotation.x = time * 0.3;
      octahedronRef.current.rotation.z = time * 0.2;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Main floating torus */}
      <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
        <mesh ref={torusRef} position={[-3, 1, -2]}>
          <torusGeometry args={[1, 0.3, 16, 100]} />
          <MeshDistortMaterial
            color="#00d4ff"
            transparent
            opacity={0.6}
            distort={0.3}
            speed={2}
            roughness={0.1}
            metalness={0.8}
          />
        </mesh>
      </Float>

      {/* Icosahedron */}
      <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.8}>
        <mesh ref={icosahedronRef} position={[3, -0.5, -1]}>
          <icosahedronGeometry args={[0.8, 0]} />
          <meshStandardMaterial
            color="#ffd700"
            transparent
            opacity={0.7}
            roughness={0.2}
            metalness={0.9}
            wireframe
          />
        </mesh>
      </Float>

      {/* Octahedron */}
      <Float speed={1.8} rotationIntensity={0.4} floatIntensity={0.6}>
        <mesh ref={octahedronRef} position={[0, 2, -3]}>
          <octahedronGeometry args={[0.6, 0]} />
          <MeshDistortMaterial
            color="#00d4ff"
            transparent
            opacity={0.5}
            distort={0.2}
            speed={3}
            roughness={0.3}
            metalness={0.7}
          />
        </mesh>
      </Float>

      {/* Small spheres */}
      {[...Array(5)].map((_, i) => (
        <Float key={i} speed={1 + i * 0.2} floatIntensity={0.5}>
          <mesh
            position={[
              Math.cos((i / 5) * Math.PI * 2) * 4,
              Math.sin((i / 5) * Math.PI * 2) * 2,
              -4 + i * 0.5,
            ]}
          >
            <sphereGeometry args={[0.15, 16, 16]} />
            <meshStandardMaterial
              color={i % 2 === 0 ? "#00d4ff" : "#ffd700"}
              emissive={i % 2 === 0 ? "#00d4ff" : "#ffd700"}
              emissiveIntensity={0.5}
            />
          </mesh>
        </Float>
      ))}
    </group>
  );
};
