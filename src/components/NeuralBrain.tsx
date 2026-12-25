import { Component, Suspense, useMemo, useRef, type ReactNode } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, useGLTF } from '@react-three/drei';
import * as THREE from 'three';

const MODEL_URL = 'https://raw.githubusercontent.com/StarKnightt/brain-explorer/master/public/models/brain-atlas.glb';

type NeuralBrainProps = { boost?: boolean };

const PATHS: [number, number, number][][] = [
  [[-1.08, 0.05, 0.58], [-0.92, 0.36, 0.67], [-0.58, 0.52, 0.72], [-0.2, 0.34, 0.78], [0.12, 0.48, 0.72]],
  [[-1.12, -0.18, 0.55], [-0.86, -0.42, 0.64], [-0.52, -0.55, 0.7], [-0.2, -0.36, 0.8], [0.18, -0.18, 0.78]],
  [[-0.76, 0.62, 0.5], [-0.48, 0.72, 0.54], [-0.12, 0.62, 0.68], [0.22, 0.72, 0.56], [0.58, 0.55, 0.58]],
  [[0.12, 0.48, 0.72], [0.42, 0.58, 0.68], [0.78, 0.42, 0.62], [1.08, 0.12, 0.5]],
  [[0.12, -0.18, 0.78], [0.42, -0.42, 0.7], [0.78, -0.38, 0.64], [1.08, -0.12, 0.5]],
  [[-0.62, 0.12, 0.82], [-0.34, 0.28, 0.86], [0.02, 0.16, 0.88], [0.38, 0.3, 0.82], [0.68, 0.12, 0.74]],
  [[-0.68, -0.32, 0.78], [-0.36, -0.18, 0.86], [0.02, -0.34, 0.88], [0.36, -0.2, 0.84], [0.68, -0.32, 0.74]],
];

function BrainSpecimen() {
  const { scene } = useGLTF(MODEL_URL);
  const specimen = useMemo(() => {
    const root = scene.clone(true);
    const bounds = new THREE.Box3().setFromObject(root);
    const center = bounds.getCenter(new THREE.Vector3());
    const size = bounds.getSize(new THREE.Vector3());
    const longestSide = Math.max(size.x, size.y, size.z, 0.001);
    const scale = 2.55 / longestSide;

    root.scale.setScalar(scale);
    root.position.set(-center.x * scale, -center.y * scale, -center.z * scale);
    root.traverse((object) => {
      if (!(object instanceof THREE.Mesh)) return;
      if (object.name.toLowerCase().startsWith('hit-proxy--')) {
        object.visible = false;
        return;
      }
      const tintMaterial = (material: THREE.Material) => {
        if (!(material instanceof THREE.MeshStandardMaterial)) return material.clone();
        const clone = material.clone();
        clone.color.multiply(new THREE.Color('#f4c0c7'));
        clone.emissive.set('#3c0818');
        clone.emissiveIntensity = 0.13;
        clone.roughness = Math.max(clone.roughness, 0.68);
        clone.metalness = Math.min(clone.metalness, 0.08);
        return clone;
      };
      object.material = Array.isArray(object.material)
        ? object.material.map(tintMaterial)
        : tintMaterial(object.material);
      object.castShadow = true;
      object.receiveShadow = true;
    });
    return root;
  }, [scene]);

  return <primitive object={specimen} />;
}

function SignalParticle({ curve, offset, boost }: {
  curve: THREE.CatmullRomCurve3;
  offset: number;
  boost: boolean;
}) {
  const particle = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (!particle.current) return;
    const speed = boost ? 0.48 : 0.2;
    const progress = (clock.elapsedTime * speed + offset) % 1;
    particle.current.position.copy(curve.getPointAt(progress));
    const glow = 0.8 + Math.sin(clock.elapsedTime * 12 + offset * 8) * 0.2;
    particle.current.scale.setScalar(boost ? 1.18 * glow : glow);
  });

  return (
    <mesh ref={particle}>
      <sphereGeometry args={[0.026, 12, 12]} />
      <meshBasicMaterial color="#ff3158" toneMapped={false} />
    </mesh>
  );
}

function NeuralPathways({ boost = false }: NeuralBrainProps) {
  const curves = useMemo(
    () => PATHS.map((points) => new THREE.CatmullRomCurve3(
      points.map(([x, y, z]) => new THREE.Vector3(x, y, z)),
      false,
      'catmullrom',
      0.42,
    )),
    [],
  );
  const geometries = useMemo(
    () => curves.map((curve) => new THREE.TubeGeometry(curve, 72, 0.008, 6, false)),
    [curves],
  );

  return (
    <group>
      {geometries.map((geometry, index) => (
        <mesh key={index} geometry={geometry}>
          <meshBasicMaterial color="#8f142e" transparent opacity={0.82} />
        </mesh>
      ))}
      {curves.flatMap((curve, pathIndex) => [0, 0.48].map((offset, particleIndex) => (
        <SignalParticle
          key={String(pathIndex) + '-' + String(particleIndex)}
          curve={curve}
          offset={offset}
          boost={boost}
        />
      )))}
    </group>
  );
}

class BrainSceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (this.state.failed) {
      return (
        <div className="brain-model-fallback" role="img" aria-label="Neural brain model unavailable">
          <span>🧠</span>
          <strong>NEURAL SIGNALS ACTIVE</strong>
          <small>The 3D specimen could not load in this browser.</small>
        </div>
      );
    }
    return this.props.children;
  }
}

export function NeuralBrain({ boost = false }: NeuralBrainProps) {
  return (
    <div className="brain-3d-canvas" aria-label="Interactive 3D human brain with animated red neural signals">
      <BrainSceneBoundary>
        <Canvas
          camera={{ position: [0, 0, 4.25], fov: 38 }}
          dpr={[1, 1.25]}
          gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
        >
          <ambientLight intensity={1.2} />
          <hemisphereLight args={['#dce8ff', '#1b1020', 1.2]} />
          <directionalLight position={[3, 4, 5]} intensity={2.2} color="#fff0ef" />
          <pointLight position={[-2, 0, 2]} intensity={2.1} color="#ff3158" distance={5} />
          <Suspense fallback={
            <mesh>
              <icosahedronGeometry args={[0.9, 2]} />
              <meshStandardMaterial color="#d98a9c" roughness={0.7} wireframe />
            </mesh>
          }>
            <group>
              <BrainSpecimen />
              <NeuralPathways boost={boost} />
            </group>
          </Suspense>
          <OrbitControls
            enablePan={false}
            enableDamping
            dampingFactor={0.06}
            minDistance={3.1}
            maxDistance={6.2}
            autoRotate
            autoRotateSpeed={0.42}
            rotateSpeed={0.55}
          />
        </Canvas>
      </BrainSceneBoundary>
    </div>
  );
}

useGLTF.preload(MODEL_URL);
