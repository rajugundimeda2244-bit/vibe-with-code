import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, VolumeX } from 'lucide-react';

const TRACKS = [
  {
    id: 1,
    title: "Neon Horizon (AI Generated)",
    artist: "CyberSynth AI",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    duration: "6:12"
  },
  {
    id: 2,
    title: "Digital Dreams",
    artist: "Neural Network Beats",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    duration: "7:05"
  },
  {
    id: 3,
    title: "Quantum Groove",
    artist: "AlgoRhythm",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    duration: "5:44"
  }
];

export function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  useEffect(() => {
    if (isPlaying && audioRef.current) {
      audioRef.current.play().catch(e => console.error("Audio playback failed:", e));
    } else if (!isPlaying && audioRef.current) {
      audioRef.current.pause();
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  const toggleMute = () => setIsMuted(!isMuted);

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setVolume(parseFloat(e.target.value));
    if (isMuted) setIsMuted(false);
  };

  return (
    <div className="w-full max-w-md mx-auto bg-gray-900/80 backdrop-blur-md border border-fuchsia-500/50 rounded-2xl p-6 shadow-[0_0_20px_rgba(217,70,239,0.15)]">
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onEnded={nextTrack}
        loop={false}
      />
      
      <div className="flex flex-col items-center space-y-4">
        {/* Track Info */}
        <div className="text-center space-y-1">
          <h3 className="text-xl font-bold text-fuchsia-400 drop-shadow-[0_0_8px_rgba(217,70,239,0.8)] tracking-wider">
            {currentTrack.title}
          </h3>
          <p className="text-cyan-400/80 text-sm font-mono">{currentTrack.artist}</p>
        </div>

        {/* Visualizer (Fake) */}
        <div className="flex items-end justify-center space-x-1 h-12 w-full">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className={`w-2 bg-cyan-400 rounded-t-sm transition-all duration-150 ease-in-out ${
                isPlaying ? 'animate-pulse' : 'h-1'
              }`}
              style={{
                height: isPlaying ? `${Math.max(10, Math.random() * 100)}%` : '4px',
                animationDelay: `${i * 0.05}s`,
                boxShadow: isPlaying ? '0 0 8px rgba(34,211,238,0.6)' : 'none'
              }}
            />
          ))}
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center space-x-6 w-full pt-2">
          <button 
            onClick={prevTrack}
            className="text-gray-400 hover:text-cyan-400 transition-colors hover:drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]"
          >
            <SkipBack size={28} />
          </button>
          
          <button 
            onClick={togglePlay}
            className="w-14 h-14 flex items-center justify-center bg-fuchsia-600 hover:bg-fuchsia-500 text-white rounded-full transition-all shadow-[0_0_15px_rgba(217,70,239,0.6)] hover:shadow-[0_0_25px_rgba(217,70,239,0.8)] hover:scale-105"
          >
            {isPlaying ? <Pause size={28} className="fill-current" /> : <Play size={28} className="fill-current ml-1" />}
          </button>
          
          <button 
            onClick={nextTrack}
            className="text-gray-400 hover:text-cyan-400 transition-colors hover:drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]"
          >
            <SkipForward size={28} />
          </button>
        </div>

        {/* Volume */}
        <div className="flex items-center space-x-3 w-full max-w-xs pt-4">
          <button onClick={toggleMute} className="text-gray-400 hover:text-fuchsia-400 transition-colors">
            {isMuted || volume === 0 ? <VolumeX size={20} /> : <Volume2 size={20} />}
          </button>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={isMuted ? 0 : volume}
            onChange={handleVolumeChange}
            className="w-full h-1.5 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-fuchsia-500"
          />
        </div>
      </div>
    </div>
  );
}
