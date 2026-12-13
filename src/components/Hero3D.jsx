import { Canvas } from '@react-three/fiber'
import { Float } from '@react-three/drei'

function Forme({ position, scale, couleur, type }) {
  return (
    <Float speed={1.4} rotationIntensity={1.2} floatIntensity={1.6}>
      <mesh position={position} scale={scale}>
        {type === 'cube' && <boxGeometry args={[1, 1, 1]} />}
        {type === 'sphere' && <sphereGeometry args={[0.7, 32, 32]} />}
        {type === 'anneau' && <torusGeometry args={[0.7, 0.25, 24, 48]} />}
        {type === 'cone' && <coneGeometry args={[0.6, 1.2, 4]} />}
        <meshStandardMaterial color={couleur} metalness={0.6} roughness={0.3} />
      </mesh>
    </Float>
  )
}

function Hero3D() {
  return (
    <div className="hero-3d">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 50 }}
        dpr={[1, 1.5]}
        gl={{ antialias: false, powerPreference: 'low-power' }}
      >
        <ambientLight intensity={0.6} />
        <directionalLight position={[4, 4, 5]} intensity={2} />
        <pointLight position={[-4, -2, 3]} intensity={30} color="#6b7a2e" />

        <Forme type="anneau" position={[2.6, 0.8, 0]} scale={1.2} couleur="#6b7a2e" />
        <Forme type="cube" position={[3.6, -1.4, -1]} scale={0.8} couleur="#e8e8e0" />
        <Forme type="sphere" position={[1.4, -1.8, 0.5]} scale={0.7} couleur="#4f5b20" />
        <Forme type="cone" position={[4.2, 1.8, -1.5]} scale={0.8} couleur="#8a9a3b" />
      </Canvas>
    </div>
  )
}

export default Hero3D