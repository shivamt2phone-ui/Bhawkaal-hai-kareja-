/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, SkipForward, SkipBack, Zap, Flame, Radio, Code2, Music2, Scissors, Sparkles, MapPin, Tag } from 'lucide-react';
import dabangBg from './assets/images/dabang_salon_bihar_1786592264091.jpg';

// Define TS definitions for YouTube IFrame API
declare global {
  interface Window {
    YT: any;
    onYouTubeIframeAPIReady: () => void;
  }
}

// Dabang Salon Bihar Quotes (Bilingual: Hindi + English)
const QUOTES = [
  "बाल ऐसा कटेगा कि भाभी भी बोलेंगी: वाह भैया! ✂️\n(Haircut so sharp, everyone will praise!)",
  "दबंग सैलून में आपका स्वागत है! 🔥\n(Welcome to Dabang Salon!)",
  "गर्दा हेयरकट + वीआईपी सरसों तेल हेड मालिश 💈\n(Garda Haircut + VIP Mustard Oil Head Massage)",
  "सिस्टम तो दबंग सैलून से ही सेट होता है 🚀\n(The System gets set right at Dabang Salon)",
  "अपना भौकाल अलग है, लुक एकदम फायर 🕶️\n(Our Bhawkaal is next level, pure fire look)",
  "गमछा टाइट, दाढ़ी शार्प, वाइब पूरा बिहार ✨\n(Gamcha tight, beard sharp, 100% Bihar vibe)",
  "लॉलीपॉप लागेलू लो-फाई लूप पर चालू 🎧\n(Lollipop Lagelu Lofi playing on loop)"
];

// Click Interaction Slangs (Bilingual)
const SLANGS = [
  "दबंग! / Dabang!", 
  "गर्दा कट! / Garda Cut!", 
  "सिस्टम! / Systumm!", 
  "भौकाल! / Bhawkaal!", 
  "जियो बिहार! / Jiya Bihar!", 
  "एक लेवल अप! / Level Up!"
];

// Dabang Salon Rate Card (Bilingual)
const SERVICES = [
  { name: "गर्दा हेयरकट / Garda Haircut", price: "₹50", desc: "जेन-ज़ी और क्लासिक कट / Gen-Z & Classic Cuts" },
  { name: "दबंग दाढ़ी ट्रिम / Dabang Beard Trim", price: "₹30", desc: "शार्प एज़ उस्तरा फिनिश / Sharp Edge Razor Finish" },
  { name: "कच्ची घानी चंपी / Head Massage", price: "₹20", desc: "10 मिनट तनाव मुक्त सिर मालिश / 10-Min Stress Buster Massage" },
  { name: "सिस्टम फेस ग्लो / Systumm Face Glow", price: "₹40", desc: "बिहार स्पेशल चारकोल स्क्रब / Bihar Special Charcoal Scrub" },
];

export default function App() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isPlayerReady, setIsPlayerReady] = useState(false);
  const [quoteIdx, setQuoteIdx] = useState(0);
  const [sparks, setSparks] = useState<{ id: number; x: number; y: number; text: string }[]>([]);
  const [showRateCard, setShowRateCard] = useState(false);
  
  const playerRef = useRef<any>(null);
  const progressIntervalRef = useRef<any>(null);

  // Rotating Quotes
  useEffect(() => {
    const int = setInterval(() => setQuoteIdx((i) => (i + 1) % QUOTES.length), 4000);
    return () => clearInterval(int);
  }, []);

  // YouTube IFrame API Initialization
  useEffect(() => {
    // If already loaded
    if (window.YT && window.YT.Player) {
      initPlayer();
    } else {
      // Load script
      const script = document.createElement('script');
      script.src = 'https://www.youtube.com/iframe_api';
      const firstScriptTag = document.getElementsByTagName('script')[0];
      if (firstScriptTag && firstScriptTag.parentNode) {
        firstScriptTag.parentNode.insertBefore(script, firstScriptTag);
      } else {
        document.body.appendChild(script);
      }
      
      window.onYouTubeIframeAPIReady = initPlayer;
    }

    function initPlayer() {
      if (playerRef.current) return; // Prevent multiple inits

      // Video ID: kcsbuw4Tx9A
      playerRef.current = new window.YT.Player('yt-player-container', {
        height: '0',
        width: '0',
        videoId: 'kcsbuw4Tx9A', 
        playerVars: {
          autoplay: 0,
          controls: 0,
          disablekb: 1,
          modestbranding: 1,
          playsinline: 1,
          rel: 0,
          showinfo: 0
        },
        events: {
          onReady: (e: any) => {
            setDuration(e.target.getDuration());
            setIsPlayerReady(true);
          },
          onStateChange: (e: any) => {
            if (e.data === window.YT.PlayerState.PLAYING) {
              setIsPlaying(true);
            } else {
              setIsPlaying(false);
            }
          },
        },
      });
    }

    return () => {
      if (playerRef.current && playerRef.current.destroy) {
        playerRef.current.destroy();
      }
    };
  }, []);

  // Track Progress
  useEffect(() => {
    if (isPlaying && isPlayerReady) {
      progressIntervalRef.current = setInterval(() => {
        if (playerRef.current && playerRef.current.getCurrentTime) {
          setProgress(playerRef.current.getCurrentTime());
        }
      }, 1000);
    } else {
      if (progressIntervalRef.current) {
        clearInterval(progressIntervalRef.current);
      }
    }
    return () => {
      if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
    };
  }, [isPlaying, isPlayerReady]);

  const togglePlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!isPlayerReady || !playerRef.current) return;
    
    if (isPlaying) {
      playerRef.current.pauseVideo();
    } else {
      playerRef.current.playVideo();
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.stopPropagation();
    const seekTime = Number(e.target.value);
    setProgress(seekTime);
    if (playerRef.current && playerRef.current.seekTo) {
      playerRef.current.seekTo(seekTime, true);
    }
  };

  const formatTime = (time: number) => {
    if (!time || isNaN(time)) return "0:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  // Click Interaction (Sparks/Slangs)
  const handleScreenClick = (e: React.MouseEvent) => {
    const randomSlang = SLANGS[Math.floor(Math.random() * SLANGS.length)];
    const newSpark = {
      id: Date.now(),
      x: e.clientX,
      y: e.clientY,
      text: randomSlang
    };
    
    setSparks((prev) => [...prev, newSpark]);
    
    setTimeout(() => {
      setSparks((prev) => prev.filter((s) => s.id !== newSpark.id));
    }, 1000);
  };

  return (
    <div 
      className="relative w-full h-screen overflow-hidden font-sans cursor-crosshair select-none bg-slate-950"
      onClick={handleScreenClick}
    >
      {/* Edge-to-Edge Bihar Salon Background Photo (At the very back) */}
      <img
        src={dabangBg}
        alt="Dabang Salon Bihar Background"
        className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none z-0"
        referrerPolicy="no-referrer"
      />

      {/* Atmospheric Ambient Tint Overlay for aesthetic readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/90 z-0 pointer-events-none" />

      {/* Invisible YouTube Player */}
      <div id="yt-player-container" className="hidden opacity-0 pointer-events-none absolute" />

      {/* Noise Overlay */}
      <div className="noise-bg" />

      {/* Top Bar Header */}
      <div className="fixed top-4 left-4 right-4 z-20 flex justify-between items-center pointer-events-none">
        <div className="glass-panel rounded-full px-4 py-2 flex items-center gap-2 text-xs text-amber-300 font-mono pointer-events-auto">
          <Scissors className="w-3.5 h-3.5 text-yellow-400" />
          <span className="font-bold tracking-wide">दबंग सैलून • DABANG SALON • BIHAR</span>
        </div>

        <button 
          onClick={(e) => { e.stopPropagation(); setShowRateCard(!showRateCard); }}
          className="glass-panel rounded-full px-4 py-2 flex items-center gap-2 text-xs text-cyan-300 font-mono hover:bg-white/10 transition-all pointer-events-auto cursor-pointer"
        >
          <Tag className="w-3.5 h-3.5 text-cyan-400" />
          <span>{showRateCard ? "बंद करें / Close" : "रेट कार्ड / Rate Card ₹"}</span>
        </button>
      </div>

      {/* Main Content Area */}
      <div className="relative z-10 w-full h-full flex flex-col items-center justify-center p-6 text-center">
        
        {/* Salon Mascot Icon */}
        <motion.div
          animate={{ y: [0, -12, 0], rotate: [0, 3, -3, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="mb-6 relative"
        >
          <div className="absolute inset-0 bg-amber-500/30 blur-2xl rounded-full" />
          <div className="w-24 h-24 md:w-28 md:h-28 rounded-3xl glass-panel border border-amber-400/30 flex items-center justify-center shadow-[0_0_30px_rgba(245,158,11,0.25)] relative z-10">
            <Scissors className="w-12 h-12 text-amber-400 animate-pulse" />
          </div>
        </motion.div>

        {/* Salon Main Branding Title */}
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-4xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-500 tracking-tighter uppercase drop-shadow-2xl mb-2 flex flex-col items-center gap-1"
        >
          <span>दबंग सैलून</span>
          <span className="text-2xl md:text-4xl tracking-widest text-amber-300/80 font-serif">DABANG SALON</span>
        </motion.h1>

        {/* Location & Tagline */}
        <div className="flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel text-xs md:text-sm text-amber-200 font-medium mb-8 tracking-widest uppercase border border-amber-500/20">
          <MapPin className="w-3.5 h-3.5 text-amber-400 animate-bounce" />
          <span>पटना • छपरा • बलिया | Patna • Chapra • Ballia</span>
        </div>

        {/* Rotating Quotes */}
        <div className="h-16 relative w-full max-w-xl mx-auto flex items-center justify-center mb-16">
          <AnimatePresence mode="wait">
            <motion.p
              key={quoteIdx}
              initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -10, filter: "blur(4px)" }}
              transition={{ duration: 0.5 }}
              className="absolute text-sm md:text-lg font-medium text-amber-100/90 italic drop-shadow-md px-4 whitespace-pre-line leading-snug"
            >
              "{QUOTES[quoteIdx]}"
            </motion.p>
          </AnimatePresence>
        </div>
      </div>

      {/* Services Modal / Rate Card Drawer */}
      <AnimatePresence>
        {showRateCard && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            onClick={(e) => e.stopPropagation()}
            className="fixed top-20 left-1/2 -translate-x-1/2 w-[90%] max-w-sm z-30 glass-panel rounded-2xl p-5 border border-amber-400/30 shadow-2xl"
          >
            <div className="flex items-center justify-between mb-4 border-b border-white/10 pb-2">
              <h3 className="font-bold text-amber-300 text-base flex items-center gap-2">
                <Scissors className="w-4 h-4" /> दबंग रेट कार्ड / Dabang Menu
              </h3>
              <span className="text-[11px] text-amber-200/60 font-mono">100% फिक्स्ड / Fixed</span>
            </div>
            <div className="flex flex-col gap-3">
              {SERVICES.map((s, idx) => (
                <div key={idx} className="flex justify-between items-center bg-white/5 rounded-xl p-2.5 border border-white/5">
                  <div>
                    <p className="text-white font-semibold text-xs md:text-sm">{s.name}</p>
                    <p className="text-white/50 text-[11px]">{s.desc}</p>
                  </div>
                  <span className="text-amber-400 font-bold font-mono text-base px-2 py-0.5 rounded bg-amber-400/10 border border-amber-400/20">
                    {s.price}
                  </span>
                </div>
              ))}
            </div>
            <p className="text-center text-[11px] text-amber-200/60 mt-4 italic">
              "सिर्फ नयी दुकान नहीं, सिस्टम बदलने आये हैं / Changing the system, not just a haircut!"
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Glassmorphism Radio / Lofi Music Player (On Top) */}
      <div 
        className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-md z-20"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="glass-panel rounded-3xl p-5 flex flex-col gap-4 border border-amber-500/20 shadow-[0_10px_40px_rgba(0,0,0,0.8)]">
          {/* Player Header */}
          <div className="flex justify-between items-start">
            <div>
              <h3 className="text-white font-bold text-base md:text-lg leading-tight flex items-center gap-2">
                दबंग रेडियो लो-फाई / Dabang Radio Lofi <Zap className="w-4 h-4 text-amber-400" />
              </h3>
              <p className="text-amber-200/60 text-xs md:text-sm mt-0.5">भोजपुरी मूड मिक्स / Bhojpuri Nostalgia Mix</p>
            </div>
            <div className={`w-10 h-10 rounded-full flex items-center justify-center glass-panel ${isPlaying ? 'bg-amber-500/20 text-amber-400 border border-amber-400/30' : 'text-white/50'}`}>
              <Music2 className={`w-5 h-5 ${isPlaying ? 'animate-bounce' : ''}`} />
            </div>
          </div>

          {/* Progress Bar */}
          <div className="flex flex-col gap-1.5">
            <input 
              type="range"
              min="0"
              max={duration || 100}
              value={progress}
              onChange={handleSeek}
              className="w-full h-1.5 bg-white/10 rounded-full appearance-none cursor-pointer accent-amber-400"
              style={{
                background: `linear-gradient(to right, #f59e0b ${(progress / (duration || 1)) * 100}%, rgba(255,255,255,0.1) ${(progress / (duration || 1)) * 100}%)`
              }}
            />
            <div className="flex justify-between text-xs font-mono text-white/50">
              <span>{formatTime(progress)}</span>
              <span>{formatTime(duration)}</span>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-6 mt-1">
            <button className="text-white/70 hover:text-white transition-colors">
              <SkipBack className="w-6 h-6 fill-current" />
            </button>
            <button 
              onClick={togglePlay}
              className="w-14 h-14 rounded-full bg-gradient-to-r from-amber-400 to-yellow-300 text-slate-950 font-bold flex items-center justify-center hover:scale-105 active:scale-95 transition-all shadow-[0_0_20px_rgba(245,158,11,0.5)]"
            >
              {isPlaying ? (
                <Pause className="w-6 h-6 fill-current" />
              ) : (
                <Play className="w-6 h-6 fill-current ml-1" />
              )}
            </button>
            <button className="text-white/70 hover:text-white transition-colors">
              <SkipForward className="w-6 h-6 fill-current" />
            </button>
          </div>
        </div>

        {/* Developer Attribution */}
        <div className="text-center mt-3">
          <span className="text-xs text-white/50 font-mono">
            डेवलपर / Developer: <span className="text-amber-300 font-semibold">Shivam Yadav (शिवम् यादव)</span>
          </span>
        </div>
      </div>

      {/* Click Interaction Sparks */}
      <AnimatePresence>
        {sparks.map((s) => (
          <motion.div
            key={s.id}
            initial={{ opacity: 1, scale: 0.5, y: s.y, x: s.x }}
            animate={{ 
              opacity: 0, 
              scale: 1.5, 
              y: s.y - 80, 
              x: s.x + (Math.random() * 40 - 20) 
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="fixed z-50 pointer-events-none text-2xl md:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-t from-amber-400 to-yellow-200 drop-shadow-[0_0_12px_rgba(245,158,11,0.9)]"
            style={{ left: -50, top: -20, width: 100, textAlign: 'center' }}
          >
            {s.text}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

