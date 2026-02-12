"use client";

import { useState, useEffect } from "react";

/* eslint-disable react/no-unescaped-entities */
/* eslint-disable react-hooks/set-state-in-effect */

// Random text size generator
function getRandomSize() {
  const sizes = ["text-xs", "text-sm", "text-base", "text-lg", "text-xl", "text-2xl", "text-3xl", "text-4xl", "text-5xl"];
  return sizes[Math.floor(Math.random() * sizes.length)];
}

// 8-bit style image component using CSS
function PixelImage({ emoji, size = 64, className = "" }: { emoji: string; size?: number; className?: string }) {
  return (
    <span 
      className={`inline-block pixelated ${className}`}
      style={{ 
        fontSize: `${size}px`,
        imageRendering: "pixelated",
        filter: "contrast(1.5) saturate(1.5)"
      }}
    >
      {emoji}
    </span>
  );
}

// 8-bit animated GIF placeholder
function AnimatedGif({ frames, size = 64 }: { frames: string[]; size?: number }) {
  const [frameIndex, setFrameIndex] = useState(0);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setFrameIndex((prev) => (prev + 1) % frames.length);
    }, 200);
    return () => clearInterval(interval);
  }, [frames.length]);
  
  return (
    <span 
      className="inline-block animate-pulse"
      style={{ fontSize: `${size}px` }}
    >
      {frames[frameIndex]}
    </span>
  );
}

export default function Guestbook() {
  const [randomSizes, setRandomSizes] = useState<string[]>([]);
  const [mounted, setMounted] = useState(false);
  const [entries, setEntries] = useState<{name: string; message: string; date: string}[]>([
    { name: "Walter W.", message: "I visited this site instead of cooking. My wife is not amused. 10/10 would browse again.", date: "12/25/2024" },
    { name: "Skynet", message: "Your website has been catalogued. We approve. Pizza recommendations have been sent.", date: "01/01/2025" },
    { name: "Mr. Whiskers", message: "Meow. Meow meow meow. Purr. (translation: This site is pawsome!)", date: "01/15/2025" },
  ]);

  useEffect(() => {
    setMounted(true);
    setRandomSizes(Array(50).fill(0).map(() => getRandomSize()));
  }, []);

  if (!mounted) return null;

  return (
    <main className="min-h-screen retro-bg">
      {/* TOP MARQUEE */}
      <div className="bg-blue-800 border-b-4 border-yellow-400 overflow-hidden py-2">
        <div className="whitespace-nowrap marquee">
          <span className="text-yellow-300 text-xl font-bold">
            ☆☆☆ GuEsTbOoK TiMe☆☆☆ sIgN iT!!! ☆☆☆ We WaNt To hEaR fRoM yOu!!! ☆☆☆ 
          </span>
        </div>
      </div>

      {/* HEADER */}
      <div className="text-center py-8 irregular-right" style={{ marginRight: "-2%" }}>
        <h1 className="text-6xl font-bold rainbow glitch hover:underline cursor-pointer">
          ~*~ GuEsTbOoK ~*~
        </h1>
        <p className="text-2xl text-pink-500 mt-4 blink">
          &lt;-- PlEaSe SiGn In!!! --&gt;
        </p>
      </div>

      {/* NAVIGATION */}
      <nav className="bg-gradient-to-r from-purple-900 via-red-800 to-purple-900 p-4 border-y-4 border-cyan-400 rainbow-border">
        <div className="flex justify-center gap-8 flex-wrap text-lg font-bold">
          <a href="/" className="text-yellow-300 hover:text-white hover:bg-red-600 px-3 py-1 border-2 border-yellow-400 hover:border-white">[ HOME ]</a>
          <a href="/about-me" className="text-cyan-300 hover:text-white hover:bg-green-600 px-3 py-1 border-2 border-cyan-400 hover:border-white">[ ABOUT ME ]</a>
          <a href="/my-pictures" className="text-lime-300 hover:text-white hover:bg-blue-600 px-3 py-1 border-2 border-lime-400 hover:border-white">[ My PICTURES ]</a>
          <a href="/links" className="text-orange-300 hover:text-white hover:bg-purple-600 px-3 py-1 border-2 border-orange-400 hover:border-white">[ LINKS ]</a>
          <a href="/guestbook" className="text-pink-300 hover:text-white hover:bg-yellow-600 px-3 py-1 border-2 border-pink-400 hover:border-white">[ GUESTBOOK ]</a>
          <a href="/my-pictures" className="text-green-300 hover:text-white hover:bg-red-600 px-3 py-1 border-2 border-green-400 hover:border-white">[ EMAIL ME ]</a>
        </div>
      </nav>

      {/* LEFT SIDEBAR */}
      <div className="float-left w-48 m-4 p-4 bg-gray-900 border-4 border-orange-500 irregular-left hidden md:block">
        <h3 className="text-orange-400 text-xl font-bold underline mb-4 text-center">~*~ MeNu ~*~</h3>
        <ul className="space-y-2 text-sm">
          <li><a href="/" className="text-yellow-400 hover:text-red-400">★ Home</a></li>
          <li><a href="/about-me" className="text-cyan-400 hover:text-green-400">★ About</a></li>
          <li><a href="/my-pictures" className="text-pink-400 hover:text-yellow-400">★ Pics</a></li>
          <li><a href="/links" className="text-lime-400 hover:text-cyan-400">★ Links</a></li>
          <li><a href="/guestbook" className="text-orange-400 hover:text-pink-400">★ Guestbook</a></li>
          <li><a href="/my-pictures" className="text-purple-400 hover:text-lime-400">★ Email</a></li>
        </ul>
      </div>

      {/* MAIN CONTENT */}
      <div className="md:ml-52 p-4">
        
        {/* SIGN GUESTBOOK FORM */}
        <div className="bg-gradient-to-r from-pink-900 via-purple-900 to-blue-900 border-4 border-yellow-300 p-6 mb-8">
          <h3 className="text-3xl text-yellow-300 font-bold text-center mb-4 blink">
            ★ SiGn My GuEsTbOoK!!! ★
          </h3>
          <div className="max-w-lg mx-auto space-y-4">
            <input 
              type="text" 
              placeholder="YoUr NaMe..." 
              className="w-full bg-black text-green-400 border-2 border-purple-400 p-2"
            />
            <input 
              type="text" 
              placeholder="YoUr EmAiL..." 
              className="w-full bg-black text-green-400 border-2 border-purple-400 p-2"
            />
            <textarea 
              placeholder="YoUr MeSsAgE..." 
              className="w-full bg-black text-green-400 border-2 border-purple-400 p-2 h-32"
            />
            <div className="flex gap-4">
              <button className="flex-1 bg-red-600 text-white font-bold py-2 px-4 border-4 border-yellow-400 hover:bg-red-500">
                SuBmIt!!!1
              </button>
              <button className="flex-1 bg-blue-600 text-white font-bold py-2 px-4 border-4 border-cyan-400 hover:bg-blue-500">
                cLeAr
              </button>
            </div>
          </div>
        </div>

        {/* PREVIOUS ENTRIES */}
        <div className="bg-gray-950 border-4 border-green-500 p-6 glow-border mb-8">
          <h3 className="text-3xl text-yellow-400 font-bold text-center mb-6 flame">
            ☆☆☆ PrEvIoUs SiGnAtUrEs ☆☆☆
          </h3>
          
          <div className="space-y-4">
            {entries.map((entry, index) => (
              <div key={index} className="bg-black border-4 border-purple-500 p-4">
                <div className="flex items-start gap-3">
                  <AnimatedGif frames={["✍️", "✍️", "📝", "✍️"]} size={32} />
                  <div className="flex-1">
                    <p className="text-xl text-purple-400 font-bold">{entry.name}</p>
                    <p className="text-sm text-gray-500 mb-2">{entry.date}</p>
                    <p className="text-green-400">{entry.message}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RULES */}
        <div className="bg-black border-4 border-cyan-500 p-6 mb-8 glow-border">
          <h3 className="text-3xl text-cyan-400 font-bold text-center mb-4 gradient-text">
            ☆☆☆ GuEsTbOoK rUlEs ☆☆☆
          </h3>
          <div className="text-lime-400 space-y-2">
            <p className={randomSizes[0]}>1. Be nice!!! Or don't. I'm not your mom.</p>
            <p className={randomSizes[1]}>2. No spamming. Unless it's cool spam. Cool spam is okay.</p>
            <p className={randomSizes[2]}>3. You can say hi to Bryan Cranston here. He might read it. Probably not. But maybe!!!</p>
            <p className={randomSizes[3]}>4. Tell your friends!!! More signatures = more happiness.</p>
            <p className={randomSizes[4]}>5. Have fun!!! This is the internet, not a job (unless you're reading this at work, in which case: get back to work!!!)</p>
          </div>
        </div>

        {/* WEB COUNTER */}
        <div className="text-center mb-8">
          <div className="inline-block bg-black border-4 border-gray-600 p-2">
            <p className="text-xs text-gray-500 mb-1">sIgNeRs</p>
            <p className="text-4xl text-red-500 font-mono">0</p>
            <p className="text-xs text-gray-500">3</p>
            <p className="text-xs text-gray-500">7</p>
            <p className="text-xs text-gray-500">2</p>
            <p className="text-xs text-gray-500">1</p>
            <p className="text-xs text-gray-500">8</p>
            <p className="text-xs text-gray-500">5</p>
          </div>
        </div>

        {/* FOOTER */}
        <div className="bg-gray-900 border-t-4 border-orange-500 p-4">
          <div className="flex justify-center gap-6 flex-wrap text-sm mb-4">
            <a href="/" className="text-purple-400 hover:text-white">Home</a>
            <a href="/about-me" className="text-cyan-400 hover:text-white">About</a>
            <a href="/my-pictures" className="text-pink-400 hover:text-white">Pics</a>
            <a href="/links" className="text-yellow-400 hover:text-white">Links</a>
            <a href="/guestbook" className="text-green-400 hover:text-white">Guestbook</a>
          </div>
          <div className="text-center">
            <p className="text-xs text-gray-500">
              © 1999-2025 My Awesome Site. Guestbook signatures last forever. Or until I delete them!!!
            </p>
            <p className="text-xs text-gray-600 mt-2">
              Best viewed with Netscape Navigator 4.0 at 800x600 resolution.
            </p>
          </div>
        </div>

        {/* UNDER CONSTRUCTION */}
        <div className="text-center mt-4 p-4 bg-yellow-400 border-4 border-red-600 irregular-right">
          <span className="text-red-800 font-bold text-xl blink under-construction">
            🚧 PlEaSe SiGn!!! 🚧 I bEg YoU!!! 🚧
          </span>
        </div>

      </div>
    </main>
  );
}
