import React, { useState, useRef } from 'react';
import { Play, Pause, Volume2, Maximize } from 'lucide-react';
import demoVideo from '../../demo_game.mp4';

export function VideoPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="relative w-full max-w-4xl mx-auto">
      {/* Gaming frame container */}
      <div className="relative bg-gradient-to-br from-gray-900 to-black p-4 rounded-2xl border-2 border-cyan-500/50 shadow-2xl shadow-cyan-500/20">
        {/* Screen bezel */}
        <div className="relative bg-black rounded-xl overflow-hidden border border-gray-700">
          {/* Video container */}
          <div
            className="relative aspect-video bg-gray-900 cursor-pointer group"
            onMouseEnter={() => setShowControls(true)}
            onMouseLeave={() => setShowControls(false)}
            onClick={togglePlay}
          >
            {/* Actual video element */}
            <video
              ref={videoRef}
              src={demoVideo}
              className="w-full h-full object-cover"
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              onEnded={() => setIsPlaying(false)}
              muted
              loop
            />
            
            {/* Gaming HUD overlay */}
            <div className="absolute inset-0 pointer-events-none">
              {/* Top HUD elements */}
              <div className="absolute top-4 left-4 flex items-center space-x-4">
                <div className="bg-black/60 px-3 py-1 rounded border border-green-400/50">
                  <span className="text-green-400 text-sm">LIVE</span>
                </div>
                <div className="bg-black/60 px-3 py-1 rounded border border-cyan-400/50">
                  <span className="text-cyan-400 text-sm">DEMO</span>
                </div>
              </div>
              
              {/* Bottom HUD elements */}
              <div className="absolute bottom-4 right-4">
                <div className="bg-black/60 px-3 py-1 rounded border border-purple-400/50">
                  <span className="text-purple-400 text-sm">4K 60FPS</span>
                </div>
              </div>
            </div>

            {/* Play button overlay */}
            {!isPlaying && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-black/70 hover:bg-black/80 rounded-full p-6 border-2 border-cyan-400/50 hover:border-cyan-400 transition-all duration-300 shadow-lg shadow-cyan-400/20">
                  <Play className="w-12 h-12 text-cyan-400 ml-1" fill="currentColor" />
                </div>
              </div>
            )}

            {/* Controls overlay */}
            {showControls && isPlaying && (
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <button 
                      onClick={(e) => { e.stopPropagation(); togglePlay(); }}
                      className="text-white hover:text-cyan-400 transition-colors"
                    >
                      {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6" />}
                    </button>
                    <div className="flex items-center space-x-2">
                      <Volume2 className="w-5 h-5 text-white" />
                      <div className="w-20 h-1 bg-gray-600 rounded-full overflow-hidden">
                        <div className="w-3/4 h-full bg-cyan-400"></div>
                      </div>
                    </div>
                  </div>
                  <button className="text-white hover:text-cyan-400 transition-colors">
                    <Maximize className="w-5 h-5" />
                  </button>
                </div>
              </div>
            )}

            {/* Progress bar */}
            {isPlaying && (
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gray-700">
                <div className="h-full bg-gradient-to-r from-cyan-400 to-purple-400 w-1/3 transition-all duration-1000"></div>
              </div>
            )}
          </div>
        </div>

        {/* Gaming device details */}
        <div className="flex items-center justify-between mt-4 px-2">
          <div className="flex items-center space-x-4">
            <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
            <span className="text-gray-400 text-sm">GAMING STATION ONLINE</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-cyan-400 rounded-full"></div>
            <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
            <div className="w-2 h-2 bg-pink-400 rounded-full"></div>
          </div>
        </div>
      </div>

      {/* Glow effects */}
      <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 rounded-2xl blur-sm -z-10"></div>
    </div>
  );
}