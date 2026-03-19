import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, VolumeX } from 'lucide-react';

const TRACKS = [
  { id: 1, title: 'Neon Nights (AI Mix)', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3' },
  { id: 2, title: 'Cybernetic Dreams', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3' },
  { id: 3, title: 'Synthwave Odyssey', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3' },
];

export function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.error("Audio play error:", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = isMuted;
    }
  }, [isMuted]);

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  const handleEnded = () => {
    handleNext();
  };

  const track = TRACKS[currentTrackIndex];

  return (
    <div className="bg-gray-900/80 backdrop-blur-md border border-fuchsia-500/30 rounded-2xl p-6 shadow-[0_0_15px_rgba(217,70,239,0.2)] w-full max-w-md mx-auto">
      <audio
        ref={audioRef}
        src={track.url}
        onEnded={handleEnded}
      />
      <div className="flex flex-col items-center gap-4">
        <div className="text-center">
          <h3 className="text-fuchsia-400 font-bold text-xl tracking-wider drop-shadow-[0_0_8px_rgba(217,70,239,0.8)]">
            {track.title}
          </h3>
          <p className="text-gray-400 text-sm mt-1">AI Generated Track {currentTrackIndex + 1}</p>
        </div>

        <div className="flex items-center gap-6 mt-2">
          <button
            onClick={handlePrev}
            className="text-cyan-400 hover:text-cyan-300 transition-colors hover:drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]"
          >
            <SkipBack size={28} />
          </button>
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="bg-fuchsia-500 hover:bg-fuchsia-400 text-white rounded-full p-4 shadow-[0_0_15px_rgba(217,70,239,0.5)] transition-all hover:scale-105"
          >
            {isPlaying ? <Pause size={32} /> : <Play size={32} className="ml-1" />}
          </button>
          <button
            onClick={handleNext}
            className="text-cyan-400 hover:text-cyan-300 transition-colors hover:drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]"
          >
            <SkipForward size={28} />
          </button>
        </div>

        <div className="w-full flex justify-end mt-2">
          <button
            onClick={() => setIsMuted(!isMuted)}
            className="text-gray-400 hover:text-white transition-colors"
          >
            {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
          </button>
        </div>
      </div>
    </div>
  );
}
