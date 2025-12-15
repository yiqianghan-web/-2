import React, { useState, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Loader } from '@react-three/drei';
import { Scene } from './components/Scene';
import { Overlay } from './components/Overlay';
import { TreeConfig, OrnamentTheme } from './types';

const App: React.FC = () => {
  const [config, setConfig] = useState<TreeConfig>({
    rotationSpeed: 0.2,
    lightIntensity: 1,
    ornamentColor: OrnamentTheme.CLASSIC_GOLD,
    isLightsOn: true,
    bloomIntensity: 1.5,
    isScattered: false,
  });

  return (
    <div className="w-full h-screen bg-[#000502] relative">
      <Suspense fallback={null}>
        <Canvas 
          shadows
          dpr={[1, 2]} // Handle pixel ratio for sharp rendering on high DPI
          gl={{ 
            antialias: false, // Post-processing chain handles AA usually, or we want crispness for bloom
            toneMapping: 3, // CineonToneMapping
            toneMappingExposure: 1.1
          }}
        >
          <color attach="background" args={['#000502']} />
          <Scene config={config} />
        </Canvas>
      </Suspense>
      
      {/* Loading Screen */}
      <Loader 
        containerStyles={{ background: '#000502' }}
        innerStyles={{ background: '#022D19', border: '1px solid #FFD700', width: '200px' }}
        barStyles={{ background: '#FFD700', height: '4px' }}
        dataInterpolation={(p) => `Loading Luxury ${p.toFixed(0)}%`} 
        dataStyles={{ fontFamily: 'Playfair Display', color: '#FFD700', fontSize: '14px' }}
      />
      
      <Overlay config={config} setConfig={setConfig} />
    </div>
  );
};

export default App;