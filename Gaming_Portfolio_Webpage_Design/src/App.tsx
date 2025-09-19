import React from 'react';
import { ImageSlider } from './components/image-slider';
import { VideoPlayer } from './components/video-player';
import { Gamepad2, Trophy, Star, Zap, Play } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Animated background */}
      <div className="fixed inset-0 bg-gradient-to-br from-purple-900/20 via-blue-900/20 to-cyan-900/20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(6,182,212,0.1),transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(147,51,234,0.1),transparent_50%)]"></div>
      </div>

      <div className="relative z-10">
        {/* Hero Section - Image Slider */}
        <section className="px-4 py-8 md:px-8 lg:px-16">
          <div className="max-w-7xl mx-auto">
            {/* Header */}
            <div className="text-center mb-8">
              <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-4">
                GAMING PORTFOLIO
              </h1>
              <div className="h-1 w-32 bg-gradient-to-r from-cyan-400 to-purple-400 mx-auto rounded-full"></div>
            </div>
            
            <ImageSlider />
          </div>
        </section>

        {/* Content Section */}
        <section className="px-4 py-16 md:px-8 lg:px-16">
          <div className="max-w-4xl mx-auto text-center">
            {/* VR Table Tennis Game Section */}
            <div className="mb-16">
              <div className="inline-flex items-center space-x-3 mb-6">
                <Gamepad2 className="w-8 h-8 text-cyan-400" />
                <h2 className="text-3xl md:text-4xl font-bold">
                  <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                    VR Table Tennis Game
                  </span>
                </h2>
                <Gamepad2 className="w-8 h-8 text-purple-400" />
              </div>

              <p className="text-lg md:text-xl text-gray-300 leading-relaxed max-w-3xl mx-auto mb-8">
                Developed and published a VR Table Tennis game for Meta Quest using Unreal Engine 5, featuring realistic physics,
                smooth controls, and multiplayer support.
              </p>

              <div className="grid md:grid-cols-2 gap-8 mb-12">
                <div className="bg-gradient-to-br from-gray-900/50 to-black/50 p-8 rounded-xl border border-gray-700/50 hover:border-cyan-500/50 transition-all duration-300">
                  <h4 className="text-xl font-bold text-cyan-400 mb-4">Dynamic AI Opponents</h4>
                  <p className="text-gray-300 leading-relaxed">
                    Designed dynamic AI opponents with adjustable difficulty, enhancing single-player engagement.
                  </p>
                </div>

                <div className="bg-gradient-to-br from-gray-900/50 to-black/50 p-8 rounded-xl border border-gray-700/50 hover:border-purple-500/50 transition-all duration-300">
                  <h4 className="text-xl font-bold text-purple-400 mb-4">Immersive Features</h4>
                  <p className="text-gray-300 leading-relaxed">
                    Integrated haptic feedback and 3D audio for immersive gameplay experience.
                  </p>
                </div>
              </div>

              {/* Play Button */}
              <div className="mt-12">
                <a
                  href="https://www.meta.com/experiences/9250693884966271/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative inline-flex items-center px-10 py-5 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600 hover:from-cyan-400 hover:via-blue-400 hover:to-purple-500 text-white font-bold text-lg rounded-full transition-all duration-500 shadow-2xl shadow-cyan-500/30 hover:shadow-3xl hover:shadow-cyan-400/50 transform hover:scale-110 hover:-translate-y-1 overflow-hidden"
                >
                  {/* Animated background glow */}
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-purple-500 opacity-0 group-hover:opacity-20 transition-opacity duration-500 rounded-full blur-xl"></div>

                  {/* Pulsing ring effect */}
                  <div className="absolute inset-0 rounded-full border-2 border-cyan-300/50 group-hover:border-cyan-200/80 group-hover:scale-110 transition-all duration-700 animate-pulse"></div>

                  {/* Icon with glow effect */}
                  <div className="relative z-10 flex items-center">
                    <div className="relative">
                      <Play className="w-7 h-7 mr-4 text-cyan-100 group-hover:text-white transition-colors duration-300 drop-shadow-lg" fill="currentColor" />
                      {/* Icon glow */}
                      <div className="absolute inset-0 w-7 h-7 mr-4 bg-cyan-400/30 rounded-full blur-md group-hover:bg-cyan-300/50 transition-all duration-300"></div>
                    </div>
                    <span className="relative z-10 tracking-wide">Play on Meta Quest</span>
                  </div>

                  {/* Sparkle effects */}
                  <div className="absolute top-2 right-4 w-2 h-2 bg-yellow-300 rounded-full opacity-0 group-hover:opacity-100 animate-ping transition-opacity duration-300"></div>
                  <div className="absolute bottom-3 left-6 w-1.5 h-1.5 bg-pink-300 rounded-full opacity-0 group-hover:opacity-100 animate-ping transition-opacity duration-500 delay-100"></div>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Video Section */}
        <section className="px-4 py-16 md:px-8 lg:px-16">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                  Game Demo Showcase
                </span>
              </h2>
              <p className="text-gray-400 text-lg">
                Watch my latest gaming project in action - featuring advanced AI, stunning visuals, and innovative gameplay mechanics.
              </p>
            </div>
            
            <VideoPlayer />
            
            <div className="text-center mt-8">
              <p className="text-gray-400 text-sm">
                * Demo showcasing real-time ray tracing, dynamic weather systems, and procedural world generation
              </p>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="px-4 py-12 md:px-8 lg:px-16 border-t border-gray-800/50">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex justify-center space-x-8 mb-8">
              <div className="w-12 h-1 bg-gradient-to-r from-cyan-400 to-transparent rounded-full"></div>
              <div className="w-12 h-1 bg-gradient-to-r from-purple-400 to-transparent rounded-full"></div>
              <div className="w-12 h-1 bg-gradient-to-r from-pink-400 to-transparent rounded-full"></div>
            </div>
            <p className="text-gray-500">
              © 2024 Gaming Portfolio. Ready to level up your gaming experience.
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}