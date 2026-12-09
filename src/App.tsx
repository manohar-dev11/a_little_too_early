import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, Heart, Volume2, VolumeX } from "lucide-react";
import { birthday } from "./config/birthday";
import { DeliveryScene, EarlyScene, MemoriesScene, GiftScene, BirthdayScene, LetterScene, NightScene } from "./scenes/Scenes";

const sceneNames = ["Delivery", "The early bird", "Scrapbook", "A little gift", "Birthday wishes", "A letter", "The real day"];
const sceneCount = sceneNames.length;
const clamp = (value: number) => Math.max(0, Math.min(sceneCount - 1, value));

export default function App() {
  const [scene, setScene] = useState(() => {
    try {
      const saved = Number(window.localStorage.getItem("little-too-early-scene") ?? "0");
      return Number.isInteger(saved) ? clamp(saved) : 0;
    } catch {
      return 0;
    }
  });
  const [loading, setLoading] = useState(true);
  const [musicEnabled, setMusicEnabled] = useState(false);
  const [musicUnavailable, setMusicUnavailable] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const volumeFadeRef = useRef<number | null>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), reduced ? 0 : 700);
    return () => window.clearTimeout(timer);
  }, [reduced]);

  useEffect(() => {
    try {
      window.localStorage.setItem("little-too-early-scene", String(scene));
    } catch {
      // Storage can be unavailable in private browsing; the story still works in memory.
    }
  }, [scene]);

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") setScene((current) => clamp(current + 1));
      if (event.key === "ArrowLeft") setScene((current) => clamp(current - 1));
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  const goTo = (index: number) => setScene(clamp(index));
  const startMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (volumeFadeRef.current !== null) {
      window.clearInterval(volumeFadeRef.current);
      volumeFadeRef.current = null;
    }
    if (musicEnabled) {
      setMusicEnabled(false);
      volumeFadeRef.current = window.setInterval(() => {
        audio.volume = Math.max(0, audio.volume - 0.05);
        if (audio.volume === 0) {
          audio.pause();
          if (volumeFadeRef.current !== null) window.clearInterval(volumeFadeRef.current);
          volumeFadeRef.current = null;
        }
      }, 120);
      return;
    }
    setMusicUnavailable(false);
    audio.volume = 0;
    audio.play().then(() => {
      setMusicEnabled(true);
      let volume = 0;
      volumeFadeRef.current = window.setInterval(() => {
        volume = Math.min(0.35, volume + 0.05);
        if (audioRef.current) audioRef.current.volume = volume;
        if (volume >= 0.35) {
          if (volumeFadeRef.current !== null) window.clearInterval(volumeFadeRef.current);
          volumeFadeRef.current = null;
        }
      }, 120);
    }).catch(() => {
      audio.pause();
      audio.volume = 0;
      setMusicUnavailable(true);
      setMusicEnabled(false);
    });
  };

  const current = [
    <DeliveryScene key="delivery" onContinue={() => goTo(1)} />,
    <EarlyScene key="early" onContinue={() => goTo(2)} />,
    <MemoriesScene key="memories" />,
    <GiftScene key="gift" onContinue={() => goTo(4)} />,
    <BirthdayScene key="birthday" onContinue={() => goTo(5)} />,
    <LetterScene key="letter" />,
    <NightScene key="night" onReplay={() => {
      goTo(0);
      setMusicEnabled(false);
      if (volumeFadeRef.current !== null) window.clearInterval(volumeFadeRef.current);
      volumeFadeRef.current = null;
      audioRef.current?.pause();
      if (audioRef.current) audioRef.current.volume = 0;
    }} />,
  ][scene];

  return (
    <div className="storybook">
      <div className="paper-grain" aria-hidden="true" />
      <AnimatePresence>
        {loading && (
          <motion.div key="loading" className="loading-screen" initial={{ opacity: 1 }} exit={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <motion.div className="loading-heart" animate={reduced ? {} : { scale: [1, 1.12, 1], rotate: [0, -6, 6, 0] }} transition={{ duration: 1.3, repeat: Infinity }}>♡</motion.div>
            <p>preparing a little something...</p>
            <span className="loading-rule"><i /></span>
          </motion.div>
        )}
      </AnimatePresence>
      <header className="topbar">
        <span className="brand-mark"><Heart size={15} fill="currentColor" /> a little too early</span>
        <div className="top-actions">
          <span className="top-note">made with a little extra love</span>
          <button type="button" className={`icon-button music-toggle ${musicEnabled ? "music-on" : ""}`} onClick={startMusic} aria-label={musicEnabled ? "Turn music off" : "Turn music on"} title={musicUnavailable ? "Add your-song.mp3 to public/audio to play music" : "Toggle music"}>
            {musicEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
          </button>
        </div>
      </header>
      <audio ref={audioRef} src={birthday.musicPath} loop preload="none" onError={() => { if (musicEnabled) setMusicUnavailable(true); }} />
      {musicUnavailable && <span className="music-hint" role="status">Add a song to public/audio/your-song.mp3 to hear music</span>}
      <div className="progress-wrap" aria-label={`Scene ${scene + 1} of ${sceneCount}`}>
        <div className="progress-track" aria-hidden="true"><span style={{ width: `${((scene + 1) / sceneCount) * 100}%` }} /></div>
        <div className="progress-dots">
          {sceneNames.map((name, index) => (
            <button key={name} type="button" className={`progress-dot ${scene === index ? "active" : ""} ${scene > index ? "complete" : ""}`} onClick={() => goTo(index)} aria-label={`Go to scene ${index + 1}: ${name}`} aria-current={scene === index ? "step" : undefined}>
              <span className="dot-heart">{scene > index ? "♥" : "♡"}</span>
            </button>
          ))}
        </div>
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={scene} className="scene-wrap" initial={{ opacity: 0, scale: 0.99 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.99 }} transition={{ duration: reduced ? 0 : 0.3 }}>
          {current}
        </motion.div>
      </AnimatePresence>
      <footer className="story-nav">
        <button className="nav-button" type="button" onClick={() => goTo(scene - 1)} disabled={scene === 0} aria-label="Previous scene"><ArrowLeft size={17} /><span>back</span></button>
        <span className="nav-scene-label">{String(scene + 1).padStart(2, "0")} <i>/</i> {String(sceneCount).padStart(2, "0")}</span>
        <button className="nav-button" type="button" onClick={() => goTo(scene + 1)} disabled={scene === sceneCount - 1} aria-label="Next scene"><span>next</span><ArrowRight size={17} /></button>
      </footer>
      <span className="page-decoration page-decoration-left">✳</span>
      <span className="page-decoration page-decoration-right">♡</span>
    </div>
  );
}
