'use client';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, RoundedBox } from '@react-three/drei';
import { useRef, useState, useEffect, useMemo, MutableRefObject } from 'react';
import * as THREE from 'three';
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX, Play } from 'lucide-react';

// --- DATA ---
const engines = [
  {
    title: "Cinema Studio",
    subtitle: "GEAR 1: PRODUCTION",
    desc: "Hollywood-grade video production. We don't shoot content; we shoot films.",
    video: "/videos/production.mp4", 
    color: "#fde68a"
  },
  {
    title: "Trust Fortress",
    subtitle: "GEAR 2: AUTHORITY",
    desc: "Verified Press & Editorial control. We force the market to see you as the #1 leader.",
    video: "/videos/authority.mp4",
    color: "#f59e0b"
  },
  {
    title: "Distribution Machine",
    subtitle: "GEAR 3: GROWTH",
    desc: "Military-grade Ad Funnel. We own the pixel data, you own the results.",
    video: "/videos/growth.mp4",
    color: "#d97706"
  }
];

// --- PHYSICS CALIBRATION ---
const G1_POS: [number, number, number] = [-2.8, -1.2, 0];
const G2_POS: [number, number, number] = [0.85, 1.45, 0]; 
const G3_POS: [number, number, number] = [3.63, -0.02, 0]; 

// --- INTERFACES ---
interface GearProps {
  position: [number, number, number];
  radius: number;
  teethCount: number;
  speedRatio: number;
  color: string;
  scrollRef: MutableRefObject<number>;
  thickness?: number;
  initialRotation?: number;
}

// --- PRO GEAR COMPONENT (FIXED COLORS) ---
function ProGear({ 
  position, radius, teethCount, speedRatio, color, scrollRef, thickness = 0.4, initialRotation = 0 
}: GearProps) {
  const meshRef = useRef<THREE.Group>(null);
  
  const toothShape = useMemo(() => {
    const shape = new THREE.Shape();
    const w = 0.22;   
    const tipW = 0.10; 
    const h = 0.35;    
    
    shape.moveTo(-w, 0);
    shape.lineTo(-tipW, h);
    shape.lineTo(tipW, h);
    shape.lineTo(w, 0);
    shape.lineTo(-w, 0);
    return shape;
  }, []);

  const teethPositions = useMemo(() => {
    return new Array(teethCount).fill(0).map((_, i) => {
      const angle = (i / teethCount) * Math.PI * 2;
      return { angle };
    });
  }, [teethCount]);

  const bodyShape = useMemo(() => {
    const shape = new THREE.Shape();
    shape.absarc(0, 0, radius - 0.05, 0, Math.PI * 2, false);
    const hole = new THREE.Path();
    hole.absarc(0, 0, radius * 0.4, 0, Math.PI * 2, true);
    shape.holes.push(hole);
    return shape;
  }, [radius]);

  const goldFaceShape = useMemo(() => {
    const shape = new THREE.Shape();
    shape.absarc(0, 0, radius * 0.65, 0, Math.PI * 2, false);
    
    const centerHole = new THREE.Path();
    centerHole.absarc(0, 0, radius * 0.4, 0, Math.PI * 2, true);
    shape.holes.push(centerHole);

    const holeCount = 6;
    for (let i = 0; i < holeCount; i++) {
        const angle = (i / holeCount) * Math.PI * 2;
        const offsetDistance = radius * 0.52;
        const holePath = new THREE.Path();

        const ovalWidth = radius * 0.06;
        const ovalLength = radius * 0.12;
        const ellipse = new THREE.EllipseCurve(0, 0, ovalLength, ovalWidth, 0, 2 * Math.PI, false, 0);
        const points = ellipse.getPoints(16);

        const matrix = new THREE.Matrix4();
        matrix.makeRotationZ(angle); 
        matrix.setPosition(Math.cos(angle) * offsetDistance, Math.sin(angle) * offsetDistance, 0);
        
        const transformedPoints = points.map(p => {
            const vec3 = new THREE.Vector3(p.x, p.y, 0);
            vec3.applyMatrix4(matrix);
            return new THREE.Vector2(vec3.x, vec3.y);
        });

        holePath.setFromPoints(transformedPoints);
        shape.holes.push(holePath);
    }
    return shape;
  }, [radius]);

  const bodyExtrudeSettings = useMemo(() => ({
    depth: thickness * 0.8, 
    bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 2
  }), [thickness]);

  const faceExtrudeSettings = useMemo(() => ({
    depth: thickness * 0.25, 
    bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.03, bevelSegments: 3
  }), [thickness]);

  const toothExtrudeSettings = useMemo(() => ({
    depth: thickness, 
    bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 1
  }), [thickness]);

  // --- PHYSICS ---
  useFrame(() => {
    if (!meshRef.current) return;
    const currentScroll = scrollRef?.current || 0; 
    const rotation = initialRotation + (currentScroll * Math.PI * 2 * speedRatio);
    meshRef.current.rotation.z = THREE.MathUtils.lerp(meshRef.current.rotation.z, -rotation, 0.12);
  });

  // FIXED: Materials now properly use the color prop
  const bodyMat = new THREE.MeshStandardMaterial({ 
    color: "#111", metalness: 0.6, roughness: 0.7 
  });
  
  const goldMat = new THREE.MeshStandardMaterial({ 
    color: color, 
    metalness: 1, 
    roughness: 0.15, 
    emissive: color, 
    emissiveIntensity: 0.15 
  });

  return (
    <group ref={meshRef} position={position}>
      {/* A. HOLLOW DARK BODY */}
      <mesh position={[0, 0, -0.1]}> 
        <extrudeGeometry args={[bodyShape, bodyExtrudeSettings]} />
        <primitive object={bodyMat} />
      </mesh>
      
      {/* B. MACHINED GOLD FACE */}
      <group position={[0, 0, thickness * 0.3]}>
        <mesh>
            <extrudeGeometry args={[goldFaceShape, faceExtrudeSettings]} />
            <primitive object={goldMat} />
        </mesh>
      </group>

      {/* C. TEETH */}
      {teethPositions.map((t, i) => (
        <mesh key={i} rotation={[0, 0, t.angle - (Math.PI/2)]} position={[Math.cos(t.angle) * (radius - 0.05), Math.sin(t.angle) * (radius - 0.05), -thickness/2 + 0.1]}>
          <extrudeGeometry args={[toothShape, toothExtrudeSettings]} />
          <primitive object={goldMat} />
        </mesh>
      ))}
    </group>
  );
}

// --- HOUSING ---
function TransmissionHousing() {
  const castIron = new THREE.MeshStandardMaterial({ 
    color: "#050505", metalness: 0.4, roughness: 0.9 
  });
  
  const bolt = new THREE.MeshStandardMaterial({ 
    color: "#333", metalness: 0.9, roughness: 0.3 
  });

  return (
    <group position={[0, 0, -0.6]}>
      <RoundedBox args={[13, 8, 0.8]} radius={0.5} smoothness={4} position={[0, 0, -0.5]}>
        <primitive object={castIron} />
      </RoundedBox>
      
      <group position={G1_POS}>
        <mesh><ringGeometry args={[1.0, 2.6, 32]} /><meshStandardMaterial color="#000" /></mesh>
        <mesh position={[0,0,-0.1]} rotation={[1.57,0,0]}><cylinderGeometry args={[2.6, 2.7, 0.5, 32]} /><primitive object={castIron} /></mesh>
      </group>
      <group position={G2_POS}>
        <mesh><ringGeometry args={[0.7, 1.8, 32]} /><meshStandardMaterial color="#000" /></mesh>
        <mesh position={[0,0,-0.1]} rotation={[1.57,0,0]}><cylinderGeometry args={[1.8, 1.9, 0.5, 32]} /><primitive object={castIron} /></mesh>
      </group>
      <group position={G3_POS}>
        <mesh><ringGeometry args={[0.4, 1.2, 32]} /><meshStandardMaterial color="#000" /></mesh>
        <mesh position={[0,0,-0.1]} rotation={[1.57,0,0]}><cylinderGeometry args={[1.2, 1.3, 0.5, 32]} /><primitive object={castIron} /></mesh>
      </group>

      {[[-6, 3.5], [6, 3.5], [-6, -3.5], [6, -3.5]].map((pos, i) => (
        <mesh key={i} position={[pos[0], pos[1], 0]} rotation={[1.57, 0, 0]}>
            <cylinderGeometry args={[0.3, 0.3, 0.3, 6]} /><primitive object={bolt} />
        </mesh>
      ))}
    </group>
  );
}

function TransmissionSystem({ scrollRef }: { scrollRef: MutableRefObject<number> }) {
  return (
    <group scale={1} rotation={[0, 0, 0.1]}> 
      <TransmissionHousing />
      <ProGear position={G1_POS} radius={2.4} teethCount={24} speedRatio={0.5} color="#fbbf24" scrollRef={scrollRef} initialRotation={0} />
      <ProGear position={G2_POS} radius={1.6} teethCount={16} speedRatio={-0.75} color="#f59e0b" scrollRef={scrollRef} initialRotation={0.2} />
      <ProGear position={G3_POS} radius={1.0} teethCount={10} speedRatio={1.2} color="#d97706" scrollRef={scrollRef} initialRotation={0.0} />
    </group>
  );
}

// --- MAIN COMPONENT ---
export default function ThreeEngines() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [stage, setStage] = useState(0);
  const scrollRef = useRef(0);
  
  const [isMuted, setIsMuted] = useState(true); 
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end end"] });
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    audioRef.current = new Audio('/gear-shift.mp3'); 
    audioRef.current.volume = 0.5;
  }, []);

  const toggleSound = () => {
    setIsMuted(!isMuted);
    if (audioRef.current && isMuted) { audioRef.current.play().catch(() => {}); }
  };

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    scrollRef.current = latest;

    const newStage = latest < 0.33 ? 0 : latest < 0.66 ? 1 : 2;
    if (newStage !== stage) {
      setStage(newStage);
      if (audioRef.current && !isMuted) { audioRef.current.currentTime = 0; audioRef.current.play().catch(() => {}); }
    }
  });

  const startY = 72.65 + (stage * 9); 
  const endY = 32; 
  const midY = (startY + endY) / 2;
  const pathData = `M 97 ${startY} C 50 ${startY}, 50 ${midY}, 65 ${midY} S 80 ${endY}, 80 ${endY}`;

  return (
    <section ref={containerRef} className="relative h-[300vh] bg-luxury-black">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        
        <button onClick={toggleSound} className="absolute bottom-10 left-6 z-50 flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full hover:bg-white/10 transition-colors group" style={{ backdropFilter: 'blur(4px)' }}>
            <span className="text-amber-500">{isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}</span>
            <span className="text-xs font-mono text-white/60 uppercase tracking-widest group-hover:text-white transition-colors">{isMuted ? "Sound Off" : "Sound On"}</span>
        </button>

        <div className="absolute inset-0 z-10">
          <Canvas shadows dpr={[1, 1.2]} camera={{ position: [0, 0, 11], fov: 45 }}>
            <ambientLight intensity={0.2} />
            <spotLight position={[10, 10, 10]} angle={0.5} penumbra={1} intensity={400} color="#fff" castShadow />
            <spotLight position={[-10, 5, 5]} angle={0.5} penumbra={1} intensity={200} color="#fbbf24" castShadow />
            <Environment preset="city" background={false} blur={0.8} />
            <Float floatIntensity={0.2} rotationIntensity={0.1} speed={1.5}>
              <TransmissionSystem scrollRef={scrollRef} /> 
            </Float>
          </Canvas>
        </div>

        <div className="absolute inset-0 z-20 pointer-events-none grid grid-cols-1 md:grid-cols-2 px-6 md:px-20 py-20">
          <div className="flex flex-col justify-center">
              <motion.div
                key={stage} 
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 30 }}
                transition={{ duration: 0.35, ease: "backOut" }}
                className="space-y-6"
              >
                <div className="flex items-center gap-4">
                  <span className="text-6xl md:text-8xl font-serif text-white/10 font-bold">0{stage + 1}</span>
                  <div className="h-px w-24 bg-amber-500/50"></div>
                  <motion.span key={`sub-${stage}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-amber-500 font-mono tracking-[0.4em] text-sm">
                      {engines[stage].subtitle}
                  </motion.span>
                </div>
                <h2 className="text-5xl md:text-7xl font-serif text-white leading-[1.1]">{engines[stage].title}</h2>
                <p className="text-lg md:text-xl text-neutral-400 font-sans max-w-md leading-relaxed border-l-2 border-amber-500/20 pl-6 bg-black/60 p-6 rounded-r-xl border-y border-white/5" style={{ backdropFilter: 'blur(4px)' }}>
                  {engines[stage].desc}
                </p>
              </motion.div>
          </div>
          
          <div className="relative flex flex-col justify-between h-full pointer-events-none">
            <div className="relative self-end w-64 md:w-80 aspect-video bg-black/80 border border-amber-500/20 rounded-xl overflow-hidden shadow-[0_0_40px_rgba(245,158,11,0.1)] mt-10 z-30" style={{ backdropFilter: 'blur(4px)' }}>
                <div className="absolute top-2 left-3 flex gap-1 z-20">
                  <div className="w-1 h-1 rounded-full bg-red-500 animate-pulse" />
                  <span className="text-[8px] font-mono text-white/50 tracking-widest">LIVE FEED</span>
                </div>
                <AnimatePresence mode="wait">
                  <motion.div 
                    key={stage}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    className="absolute inset-0 flex items-center justify-center bg-neutral-900"
                  >
                    <div className="flex flex-col items-center gap-2">
                        <Play className="text-white/20" size={24} />
                        <span className="text-[10px] font-mono text-amber-500">{engines[stage].subtitle}</span>
                    </div>
                  </motion.div>
                </AnimatePresence>
                <div className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.5)_50%)] bg-[size:100%_4px] opacity-20 pointer-events-none z-10" />
            </div>

            <div className="absolute inset-0 z-20 pointer-events-none">
              <svg className="w-full h-full overflow-visible" viewBox="0 0 100 100" preserveAspectRatio="none">
                  <path d={pathData} fill="none" stroke="#333" strokeWidth="0.5" strokeOpacity="0.5" vectorEffect="non-scaling-stroke" />
                  <motion.path 
                    key={stage} 
                    d={pathData}
                    fill="none"
                    stroke="#f59e0b"
                    strokeWidth="1.5"
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                    vectorEffect="non-scaling-stroke"
                    initial={{ pathLength: 0, opacity: 0.5 }} 
                    animate={{ pathLength: 1, opacity: 1 }} 
                    transition={{ duration: 0.8, ease: "easeInOut" }} 
                  />
              </svg>
            </div>

            <div className="flex flex-col items-end gap-6 pr-2 mb-10 z-30">
                {[0, 1, 2].map((i) => (
                  <div key={i} className={`flex items-center gap-4 transition-all duration-500 ${stage === i ? 'opacity-100' : 'opacity-30'}`}>
                      <span className="font-mono text-[18px] text-white tracking-widest">GEAR 0{i + 1}</span>
                      <div className={`w-3 h-3 rounded-full transition-colors duration-500 ${stage === i ? 'bg-amber-500 shadow-[0_0_15px_#f59e0b]' : 'bg-neutral-800'}`} />
                  </div>
                ))}
            </div>
          </div>
        </div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#000_120%)] z-0 pointer-events-none" />
      </div>
    </section>
  );
}