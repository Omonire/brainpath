import { Component, Suspense, useMemo, useRef, type ReactNode } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

type NeuralBrainProps = { boost?: boolean };

type SurfacePoint = { theta: number; phi: number };

const ROUTES: SurfacePoint[][] = [
  [{ theta: .48, phi: -1.12 }, { theta: .72, phi: -.72 }, { theta: 1.04, phi: -.28 }, { theta: .82, phi: .24 }, { theta: .62, phi: .88 }],
  [{ theta: 1.05, phi: -1.28 }, { theta: 1.28, phi: -.82 }, { theta: 1.48, phi: -.34 }, { theta: 1.22, phi: .22 }, { theta: 1.48, phi: .92 }],
  [{ theta: 1.72, phi: -1.18 }, { theta: 1.92, phi: -.72 }, { theta: 1.68, phi: -.2 }, { theta: 1.92, phi: .42 }, { theta: 1.68, phi: 1.08 }],
  [{ theta: .72, phi: -.92 }, { theta: .96, phi: -.48 }, { theta: 1.22, phi: .02 }, { theta: .98, phi: .54 }, { theta: .78, phi: 1.16 }],
  [{ theta: 1.38, phi: -1.1 }, { theta: 1.58, phi: -.62 }, { theta: 1.82, phi: -.12 }, { theta: 1.58, phi: .48 }, { theta: 1.82, phi: 1.12 }],
];

function corticalPoint(side: number, theta: number, phi: number) {
  const foldA = Math.sin(theta * 15 + Math.sin(phi * 3.2) * 2.1);
  const foldB = Math.sin(phi * 13 + theta * 4.1);
  const foldC = Math.sin(theta * 23 - phi * 8.2);
  const radius = 1 + foldA * .019 + foldB * .014 + foldC * .006;
  const sinTheta = Math.sin(theta) * radius;
  return new THREE.Vector3(
    side * sinTheta * Math.cos(phi) * 1.34,
    Math.cos(theta) * radius * .91,
    sinTheta * Math.sin(phi) * .82,
  );
}

function makeCerebellum() {
  const rows = 44;
  const columns = 88;
  const positions: number[] = [];
  const indices: number[] = [];
  for (let row = 0; row <= rows; row++) {
    const theta = .025 + (Math.PI - .05) * row / rows;
    for (let column = 0; column <= columns; column++) {
      const phi = Math.PI * 2 * column / columns;
      const folia = Math.sin(theta * 29 + Math.sin(phi * 3) * 1.8) * .018
        + Math.sin(phi * 19 + theta * 2) * .009;
      const radius = 1 + folia;
      positions.push(
        Math.sin(theta) * Math.cos(phi) * .58 * radius,
        Math.cos(theta) * .34 * radius,
        Math.sin(theta) * Math.sin(phi) * .39 * radius,
      );
    }
  }
  for (let row = 0; row < rows; row++) {
    for (let column = 0; column < columns; column++) {
      const a = row * (columns + 1) + column;
      const b = a + columns + 1;
      indices.push(a, b, a + 1, b, b + 1, a + 1);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

function makeCortex(side: number) {
  const rows = 84;
  const columns = 76;
  const positions: number[] = [];
  const indices: number[] = [];
  for (let row = 0; row <= rows; row++) {
    const theta = .035 + (Math.PI - .07) * row / rows;
    for (let column = 0; column <= columns; column++) {
      const phi = -Math.PI / 2 + Math.PI * column / columns;
      const point = corticalPoint(side, theta, phi);
      positions.push(point.x, point.y, point.z);
    }
  }
  for (let row = 0; row < rows; row++) {
    for (let column = 0; column < columns; column++) {
      const a = row * (columns + 1) + column;
      const b = a + columns + 1;
      if (side > 0) indices.push(a, b, a + 1, b, b + 1, a + 1);
      else indices.push(a, a + 1, b, b, a + 1, b + 1);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

function NeuralPulse({ curve, offset, boost }: {
  curve: THREE.CatmullRomCurve3;
  offset: number;
  boost: boolean;
}) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (!ref.current) return;
    const speed = boost ? .68 : .27;
    const progress = (clock.elapsedTime * speed + offset) % 1;
    ref.current.position.copy(curve.getPointAt(progress));
    const flicker = .78 + Math.sin(clock.elapsedTime * 15 + offset * 9) * .22;
    ref.current.scale.setScalar((boost ? 1.28 : 1) * flicker);
  });
  return (
    <mesh ref={ref}>
      <sphereGeometry args={[.027, 12, 12]} />
      <meshBasicMaterial color="#ff3157" toneMapped={false} />
    </mesh>
  );
}

function CorticalWiring({ boost }: NeuralBrainProps) {
  const networks = useMemo(() => [-1, 1].flatMap((side) =>
    ROUTES.map((route) => {
      const points = route.map(({ theta, phi }) => corticalPoint(side, theta, phi).multiplyScalar(1.012));
      const curve = new THREE.CatmullRomCurve3(points, false, 'catmullrom', .42);
      return {
        curve,
        geometry: new THREE.TubeGeometry(curve, 64, .0075, 6, false),
      };
    }),
  ), []);

  return (
    <group>
      {networks.map(({ geometry }, index) => (
        <mesh key={index} geometry={geometry}>
          <meshBasicMaterial color="#a20f32" transparent opacity={.9} toneMapped={false} />
        </mesh>
      ))}
      {networks.flatMap(({ curve }, index) => [0, .48].map((offset) => (
        <NeuralPulse key={index + '-' + offset} curve={curve} offset={offset} boost={boost} />
      )))}
    </group>
  );
}

function BrainAnatomy({ boost }: NeuralBrainProps) {
  const cortex = useMemo(() => [makeCortex(-1), makeCortex(1)], []);
  const cerebellum = useMemo(() => makeCerebellum(), []);
  return (
    <group>
      {cortex.map((geometry, index) => (
        <mesh key={index} geometry={geometry} castShadow receiveShadow>
          <meshPhysicalMaterial
            color={index === 0 ? '#d990a1' : '#e3a0ad'}
            roughness={.72}
            metalness={.015}
            clearcoat={.12}
            clearcoatRoughness={.8}
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}

      <mesh geometry={cerebellum} position={[0, -.66, -.52]} rotation={[-.12, 0, 0]} castShadow receiveShadow>
        <meshPhysicalMaterial color="#bd7189" roughness={.78} clearcoat={.08} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, -1.12, -.13]} rotation={[.08, 0, -.04]} castShadow receiveShadow>
        <cylinderGeometry args={[.105, .19, .78, 32, 1]} />
        <meshPhysicalMaterial color="#bd7189" roughness={.76} />
      </mesh>
      <mesh position={[0, -.83, -.1]} scale={[.2, .23, .2]} castShadow>
        <sphereGeometry args={[1, 24, 20]} />
        <meshPhysicalMaterial color="#c77e91" roughness={.75} />
      </mesh>
      <CorticalWiring boost={boost} />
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
        <div className="brain-model-fallback" role="img" aria-label="Custom 3D brain unavailable">
          <span>🧠</span>
          <strong>NEURAL SIGNALS ACTIVE</strong>
          <small>The 3D brain could not start in this browser.</small>
        </div>
      );
    }
    return this.props.children;
  }
}

export function NeuralBrain({ boost = false }: NeuralBrainProps) {
  return (
    <div className="brain-3d-canvas" aria-label="Custom procedural 3D brain with animated neural signals">
      <BrainSceneBoundary>
        <Canvas
          camera={{ position: [0, .05, 4.15], fov: 38 }}
          dpr={[1, 1.2]}
          gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
        >
          <ambientLight intensity={1.05} />
          <hemisphereLight args={['#ffe5ec', '#29101c', 1.1]} />
          <directionalLight position={[3, 4, 5]} intensity={2.1} color="#fff0ed" />
          <pointLight position={[-2, .2, 2]} intensity={1.8} color="#ff3158" distance={5} />
          <Suspense fallback={
            <mesh>
              <icosahedronGeometry args={[.9, 2]} />
              <meshStandardMaterial color="#d98a9c" roughness={.7} wireframe />
            </mesh>
          }>
            <BrainAnatomy boost={boost} />
          </Suspense>
          <OrbitControls
            enablePan={false}
            enableDamping
            dampingFactor={.07}
            minDistance={3.1}
            maxDistance={6.1}
            autoRotate
            autoRotateSpeed={.34}
            rotateSpeed={.55}
          />
        </Canvas>
      </BrainSceneBoundary>
    </div>
  );
}
