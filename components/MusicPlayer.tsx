
import React, { useEffect, useRef } from 'react';

interface MusicPlayerProps {
  isPlaying: boolean;
}

const MusicPlayer: React.FC<MusicPlayerProps> = ({ isPlaying }) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const isInitialized = useRef(false);

  // "Line Without a Hook" stable audio source
  const songUrl = "/music.mp3";
  const START_TIME = 150; // 2 minutes and 30 seconds

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      // First time starting: jump to 2:30
      if (!isInitialized.current) {
        audio.currentTime = START_TIME;
        isInitialized.current = true;
      }

      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise.catch(error => {
          console.log("Playback failed. User must interact with the page first.", error);
        });
      }
    } else {
      audio.pause();
    }
  }, [isPlaying]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleMetadata = () => {
      // Only jump to start time if the song is long enough
      if (!isInitialized.current && START_TIME > 0 && audio.duration > START_TIME) {
        audio.currentTime = START_TIME;
      }
    };

    // Custom loop logic: When song ends, restart from 2:30 mark
    const handleEnded = () => {
      audio.currentTime = START_TIME;
      audio.play().catch(e => console.log("Loop play failed", e));
    };

    audio.addEventListener('loadedmetadata', handleMetadata);
    audio.addEventListener('ended', handleEnded);
    return () => {
      audio.removeEventListener('loadedmetadata', handleMetadata);
      audio.removeEventListener('ended', handleEnded);
    };
  }, []);

  return (
    <audio
      ref={audioRef}
      src="/music.mp3"
      preload="auto"
      className="hidden"
    />
  );
};

export default MusicPlayer;
