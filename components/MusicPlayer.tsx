"use client";

import { useEffect, useRef, useState } from "react";
import { MusicIcon, MuteIcon, PauseIcon, PlayIcon, VolumeIcon } from "./icons";

type MusicPlayerProps = {
  songUrl: string;
  songTitle: string;
};

export default function MusicPlayer({ songUrl, songTitle }: MusicPlayerProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const hasSong = Boolean(songUrl);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.play().catch(() => setIsPlaying(false));
    } else {
      audio.pause();
    }
  }, [isPlaying]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = isMuted;
    }
  }, [isMuted]);

  if (!hasSong) {
    return (
      <div className="music-player" aria-label="Music player">
        <span className="music-player__btn btn btn--icon" aria-hidden="true">
          <MusicIcon size={16} />
        </span>
        <span className="music-player__label">No song added yet</span>
      </div>
    );
  }

  return (
    <div className="music-player" aria-label="Background music player">
      <audio ref={audioRef} src={songUrl} loop preload="none" />

      <button
        type="button"
        className="btn btn--icon music-player__btn"
        onClick={() => setIsPlaying((value) => !value)}
        aria-pressed={isPlaying}
        aria-label={isPlaying ? "Pause music" : "Play music"}
        data-tooltip={isPlaying ? "Pause" : "Play"}
      >
        {isPlaying ? <PauseIcon /> : <PlayIcon />}
      </button>

      <button
        type="button"
        className="btn btn--icon music-player__btn"
        onClick={() => setIsMuted((value) => !value)}
        aria-pressed={isMuted}
        aria-label={isMuted ? "Unmute sound" : "Mute sound"}
        data-tooltip={isMuted ? "Unmute" : "Mute"}
      >
        {isMuted ? <MuteIcon /> : <VolumeIcon />}
      </button>

      <span className="music-player__label">{songTitle}</span>
    </div>
  );
}
