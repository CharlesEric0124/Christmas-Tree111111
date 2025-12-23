
import React, { useState, useRef, useEffect } from 'react';
import Experience from './components/Experience';
import { TreeState } from './types';
import { useHandTracking } from './hooks/useHandTracking';

const App: React.FC = () => {
  const [treeState, setTreeState] = useState<TreeState>(TreeState.FORMED);
  const videoRef = useRef<HTMLVideoElement>(null);
  const handData = useHandTracking(videoRef.current);

  useEffect(() => {
    if (handData.detected) {
      setTreeState(handData.isOpen ? TreeState.CHAOS : TreeState.FORMED);
    }
  }, [handData.isOpen, handData.detected]);

  return (
    <div className="relative w-screen h-screen bg-black text-white font-serif overflow-hidden">
      {/* 3D Scene */}
      <div className="absolute inset-0 z-0">
        <Experience treeState={treeState} handData={handData} />
      </div>

      {/* UI Overlays */}
      <div className="absolute top-8 left-8 z-10 pointer-events-none">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-blue-300 via-yellow-400 to-blue-200">
          SAPPHIRE & GOLD
        </h1>
        <p className="text-yellow-500 text-lg md:text-xl font-light tracking-[0.3em] ml-1 opacity-90">
          GRAND XMAS LUXURY
        </p>
      </div>

      {/* Webcam Monitor */}
      <div className="absolute bottom-8 right-8 z-10 w-48 h-36 bg-blue-950/30 rounded-xl overflow-hidden border border-yellow-500/50 backdrop-blur-md">
        <video 
          ref={videoRef} 
          className="w-full h-full object-cover grayscale opacity-60 scale-x-[-1]" 
          autoPlay 
          playsInline 
          muted 
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          {!handData.detected ? (
             <span className="text-[10px] text-yellow-500 animate-pulse uppercase tracking-widest">Awaiting Hand...</span>
          ) : (
            <div className={`px-2 py-1 rounded bg-black/60 text-[10px] uppercase tracking-widest border border-blue-500/30`}>
              {handData.isOpen ? "Status: Chaos" : "Status: Formed"}
            </div>
          )}
        </div>
      </div>

      {/* Instructions */}
      <div className="absolute bottom-8 left-8 z-10 max-w-xs p-6 bg-gradient-to-br from-black/80 to-blue-950/40 border-l-4 border-yellow-500 backdrop-blur-sm">
        <h3 className="text-yellow-500 font-bold mb-2 uppercase text-xs tracking-widest">Gestural Command</h3>
        <p className="text-blue-100 text-xs leading-relaxed">
          • <span className="text-yellow-400 font-semibold">Open Palm:</span> Shatter the sapphire geometry.<br/>
          • <span className="text-yellow-400 font-semibold">Closed Fist:</span> Restore the golden order.<br/>
          • <span className="text-yellow-400 font-semibold">Hand Motion:</span> Manipulate the field drift.
        </p>
      </div>

      {/* Decorative Border */}
      <div className="absolute inset-0 pointer-events-none border-[1px] border-yellow-500/10 m-4"></div>
      <div className="absolute inset-0 pointer-events-none border-[1px] border-blue-500/5 m-8"></div>
    </div>
  );
};

export default App;
