
import React, { useState, useEffect, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, PerspectiveCamera, Loader } from '@react-three/drei';
import { EffectComposer, Bloom, Noise, Vignette } from '@react-three/postprocessing';
import { TreeEngine } from './components/TreeEngine';
import { GestureManager } from './components/GestureManager';
import { TreeState, GestureData } from './types';
import { COLORS } from './constants';

const App: React.FC = () => {
  const [gesture, setGesture] = useState<GestureData>({
    state: TreeState.FORMED,
    handX: 0,
    handY: 0,
    isActive: false
  });

  const [uiVisible, setUiVisible] = useState(true);

  return (
    <div className="relative w-full h-screen bg-[#011612] overflow-hidden">
      {/* 3D Scene */}
      <Canvas shadows dpr={[1, 2]}>
        <color attach="background" args={['#011612']} />
        
        <PerspectiveCamera makeDefault position={[0, 4, 22]} fov={45} />
        
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 20, 10]} angle={0.15} penumbra={1} intensity={2} color={COLORS.GOLD} castShadow />
        <pointLight position={[-10, -10, -10]} intensity={1} color={COLORS.SAPPHIRE} />

        <TreeEngine gesture={gesture} />

        <Environment preset="lobby" />

        <EffectComposer multisampling={4}>
          <Bloom 
            luminanceThreshold={0.8} 
            mipmapBlur 
            intensity={1.2} 
            radius={0.4}
          />
          <Noise opacity={0.05} />
          <Vignette eskil={false} offset={0.1} darkness={1.1} />
        </EffectComposer>
      </Canvas>

      {/* MediaPipe Gesture Processor (Hidden Video Feed) */}
      <GestureManager onGestureUpdate={setGesture} />

      {/* Luxury HUD Overlay */}
      <div className={`absolute inset-0 pointer-events-none flex flex-col justify-between p-8 transition-opacity duration-1000 ${uiVisible ? 'opacity-100' : 'opacity-0'}`}>
        <header className="flex justify-between items-start">
          <div>
            <h1 className="text-5xl md:text-7xl font-bold text-[#D4AF37] tracking-tighter uppercase drop-shadow-2xl">
              Grand Luxury
            </h1>
            <p className="text-xl md:text-2xl text-[#D4AF37]/70 italic mt-2">
              The Finest Christmas Interactive Experience
            </p>
          </div>
          <div className="text-right hidden md:block">
            <p className="text-xs uppercase tracking-widest text-[#D4AF37]/50">Edition</p>
            <p className="text-xl font-semibold">GOLD CLASS</p>
          </div>
        </header>

        <footer className="flex flex-col md:flex-row justify-between items-end gap-4">
          <div className="max-w-md bg-black/40 backdrop-blur-md p-6 border-l-4 border-[#D4AF37] pointer-events-auto">
            <h2 className="text-xl font-bold text-[#D4AF37] mb-2 uppercase">Interactive Protocol</h2>
            <ul className="text-sm space-y-1 text-white/80">
              <li>• <span className="text-[#D4AF37] font-bold">Fist (Closed Hand):</span> Rebuild the Imperial Tree</li>
              <li>• <span className="text-[#D4AF37] font-bold">Open Palm:</span> Unleash Golden Chaos</li>
              <li>• <span className="text-[#D4AF37] font-bold">Movement:</span> Manipulate the Royal Perspective</li>
            </ul>
          </div>
          
          <div className="flex flex-col items-end">
            <div className="mb-4 flex items-center gap-3">
              <div className={`w-3 h-3 rounded-full animate-pulse ${gesture.isActive ? 'bg-green-500' : 'bg-red-500'}`} />
              <span className="text-xs tracking-widest uppercase">{gesture.isActive ? 'Vision Online' : 'Connecting Camera...'}</span>
            </div>
            <button 
              onClick={() => setUiVisible(!uiVisible)} 
              className="pointer-events-auto border border-[#D4AF37] px-6 py-2 text-xs uppercase tracking-[0.2em] hover:bg-[#D4AF37] hover:text-[#011612] transition-colors duration-300"
            >
              Toggle HUD
            </button>
          </div>
        </footer>
      </div>

      <Loader />
    </div>
  );
};

export default App;
