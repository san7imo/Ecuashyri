"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";

interface RadioContextType {
  isPlaying: boolean;
  isLoading: boolean;
  error: string | null;
  togglePlay: () => Promise<void>;
}

const STREAM_URL = "https://securestream.radioshd.info:7018/stream";

const RadioContext = createContext<RadioContextType | undefined>(undefined);

export const RadioProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (typeof window === "undefined" || audioRef.current) {
      return;
    }

    const audio = new Audio(STREAM_URL);
    audio.preload = "none";
    audio.crossOrigin = "anonymous";

    const onPlaying = () => {
      setIsPlaying(true);
      setIsLoading(false);
      setError(null);
    };

    const onPause = () => {
      setIsPlaying(false);
      setIsLoading(false);
    };

    const onWaiting = () => {
      setIsLoading(true);
    };

    const onError = () => {
      setIsPlaying(false);
      setIsLoading(false);
      setError("No se pudo cargar la señal en vivo.");

      const mediaError = audio.error;
      console.error("Error de audio:", {
        code: mediaError?.code,
        message: mediaError?.message,
        networkState: audio.networkState,
      });
    };

    audio.addEventListener("playing", onPlaying);
    audio.addEventListener("pause", onPause);
    audio.addEventListener("waiting", onWaiting);
    audio.addEventListener("error", onError);

    audioRef.current = audio;

    return () => {
      audio.removeEventListener("playing", onPlaying);
      audio.removeEventListener("pause", onPause);
      audio.removeEventListener("waiting", onWaiting);
      audio.removeEventListener("error", onError);
      audio.pause();
      audio.src = "";
      audioRef.current = null;
    };
  }, []);

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!audio.paused) {
      audio.pause();
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      await audio.play();
    } catch (playError) {
      setIsLoading(false);
      setIsPlaying(false);
      setError(
        "El navegador bloqueó la reproducción automática. Presiona play otra vez.",
      );
      console.error("Error al reproducir:", playError);
    }
  };

  return (
    <RadioContext.Provider value={{ isPlaying, isLoading, error, togglePlay }}>
      {children}
    </RadioContext.Provider>
  );
};

export const useRadio = (): RadioContextType => {
  const context = useContext(RadioContext);
  if (!context) {
    throw new Error("useRadio debe usarse dentro de RadioProvider");
  }
  return context;
};
