import React from 'react';
import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';
import { Gamepad2, Music } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-gray-100 font-sans selection:bg-cyan-500/30 overflow-x-hidden">
      {/* Background Effects */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-cyan-900/20 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-fuchsia-900/20 blur-[120px]" />
        <div className="absolute top-[40%] left-[50%] translate-x-[-50%] w-[60%] h-[20%] rounded-full bg-blue-900/10 blur-[100px]" />
      </div>

      <div className="relative z-10 container mx-auto px-4 py-8 min-h-screen flex flex-col">
        {/* Header */}
        <header className="flex items-center justify-center space-x-4 mb-10">
          <Gamepad2 className="w-8 h-8 text-cyan-400 drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]" />
          <h1 className="text-5xl md:text-7xl font-glitch tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-500 drop-shadow-[0_0_10px_rgba(217,70,239,0.4)] uppercase text-glitch-anim" data-text="Neon Beats">
            Neon Beats
          </h1>
          <Music className="w-8 h-8 text-fuchsia-400 drop-shadow-[0_0_8px_rgba(217,70,239,0.8)]" />
        </header>

        {/* Main Content */}
        <main className="flex-1 flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-20">
          
          {/* Left/Top: Game */}
          <div className="w-full lg:w-auto flex justify-center">
            <SnakeGame />
          </div>

          {/* Right/Bottom: Music Player */}
          <div className="w-full lg:w-[400px] flex flex-col justify-center">
            <div className="mb-6 text-center lg:text-left">
              <h2 className="text-4xl font-glitch text-gray-200 mb-2 flex items-center justify-center lg:justify-start gap-2 text-glitch-anim" data-text="Now Playing">
                <span className="w-3 h-3 rounded-full bg-fuchsia-500 animate-pulse shadow-[0_0_8px_rgba(217,70,239,0.8)]" />
                Now Playing
              </h2>
              <p className="text-gray-400 text-sm">Vibe to AI-generated synthwave while you play.</p>
            </div>
            <MusicPlayer />
          </div>

        </main>

        {/* Footer */}
        <footer className="mt-12 text-center text-gray-600 text-sm font-mono">
          <p>&copy; {new Date().getFullYear()} Neon Beats. Built with React & Tailwind.</p>
        </footer>
      </div>
    </div>
  );
}
