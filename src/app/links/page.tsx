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
function PixelImage({ emoji, size = 80, className = "" }: { emoji: string; size?: number; className?: string }) {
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

export default function Links() {
  const [randomSizes, setRandomSizes] = useState<string[]>([]);
  const [mounted, setMounted] = useState(false);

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
            ☆☆☆ CoOl LiNkS PaGe☆☆☆ ChEcK oUt ThEsE sItEs ☆☆☆ sEnD mE yOuR lInKs!!! ☆☆☆ 
          </span>
        </div>
      </div>

      {/* HEADER */}
      <div className="text-center py-8 irregular-left" style={{ marginLeft: "-2%" }}>
        <h1 className="text-6xl font-bold rainbow glitch hover:underline cursor-pointer">
          ~*~ CoOl LiNkS ~*~
        </h1>
        <p className="text-2xl text-pink-500 mt-4 blink">
          &lt;-- StUfF I lIkE --&gt;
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
      <div className="float-left w-48 m-4 p-4 bg-gray-900 border-4 border-orange-500 irregular-right hidden md:block">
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
        
        {/* INTRO */}
        <div className="bg-gray-950 border-4 border-orange-500 p-6 glow-border mb-8">
          <h2 className="text-4xl text-orange-500 font-bold mb-4 flame text-center">
            ★★★ My FaVoRiTe LiNkS ★★★
          </h2>
          <div className="text-green-400 leading-relaxed space-y-2">
            <p className={randomSizes[0]}>
              Here are some cool links! Click on them and prepare to have your mind blown! Or at least mildly entertained. That's pretty good too!
            </p>
          </div>
        </div>

        {/* KILO LINKS */}
        <div className="bg-black border-4 border-cyan-500 p-6 mb-8 glow-border">
          <h3 className="text-3xl text-cyan-400 font-bold text-center mb-6 gradient-text">
            ☆☆☆ kIlO rElAtEd LiNkS ☆☆☆
          </h3>
          
          <div className="space-y-4">
            <a href="https://kiloapps.com" target="_blank" rel="noopener noreferrer" className="block">
              <div className="bg-gray-900 border-4 border-yellow-400 p-4 hover:bg-gray-800 transition-colors irregular-left">
                <div className="flex items-center gap-4">
                  <PixelImage emoji="🔗" size={48} />
                  <div>
                    <p className="text-2xl text-yellow-400 font-bold hover:underline">Kilo Apps Official Site</p>
                    <p className="text-sm text-gray-400">The place where all this magic started!!!</p>
                  </div>
                </div>
              </div>
            </a>

            <a href="https://kiloapps.com/builder" target="_blank" rel="noopener noreferrer" className="block">
              <div className="bg-gray-900 border-4 border-purple-400 p-4 hover:bg-gray-800 transition-colors irregular-right">
                <div className="flex items-center gap-4">
                  <PixelImage emoji="🏗️" size={48} />
                  <div>
                    <p className="text-2xl text-purple-400 font-bold hover:underline">Kilo Builder</p>
                    <p className="text-sm text-gray-400">Build cool stuff with Kilo!!!</p>
                  </div>
                </div>
              </div>
            </a>

            <a href="#" className="block">
              <div className="bg-gray-900 border-4 border-pink-400 p-4 hover:bg-gray-800 transition-colors">
                <div className="flex items-center gap-4">
                  <PixelImage emoji="📱" size={48} />
                  <div>
                    <p className="text-2xl text-pink-400 font-bold hover:underline">Kilo on Social Media</p>
                    <p className="text-sm text-gray-400">Follow Kilo everywhere!!! (Probably)</p>
                  </div>
                </div>
              </div>
            </a>
          </div>
        </div>

        {/* THIS SITE LINKS */}
        <div className="bg-gray-950 border-4 border-green-500 p-6 mb-8 glow-border">
          <h3 className="text-3xl text-green-400 font-bold text-center mb-6 flame">
            ☆☆☆ ThIs AwEsOmE sItE ☆☆☆
          </h3>
          
          <div className="space-y-4">
            <a href="/" className="block">
              <div className="bg-black border-4 border-red-500 p-4 hover:bg-gray-900 transition-colors irregular-right">
                <div className="flex items-center gap-4">
                  <PixelImage emoji="🏠" size={48} />
                  <div>
                    <p className="text-2xl text-red-400 font-bold hover:underline">Home Page</p>
                    <p className="text-sm text-gray-400">The beginning of your journey!!!</p>
                  </div>
                </div>
              </div>
            </a>

            <a href="/about-me" className="block">
              <div className="bg-black border-4 border-blue-500 p-4 hover:bg-gray-900 transition-colors irregular-left">
                <div className="flex items-center gap-4">
                  <PixelImage emoji="👤" size={48} />
                  <div>
                    <p className="text-2xl text-blue-400 font-bold hover:underline">About Me</p>
                    <p className="text-sm text-gray-400">Who am I? Why am I here? Find out!!!</p>
                  </div>
                </div>
              </div>
            </a>

            <a href="/my-pictures" className="block">
              <div className="bg-black border-4 border-orange-500 p-4 hover:bg-gray-900 transition-colors">
                <div className="flex items-center gap-4">
                  <PixelImage emoji="🖼️" size={48} />
                  <div>
                    <p className="text-2xl text-orange-400 font-bold hover:underline">My Pictures</p>
                    <p className="text-sm text-gray-400">All the random images from this site!!!</p>
                  </div>
                </div>
              </div>
            </a>

            <a href="/guestbook" className="block">
              <div className="bg-black border-4 border-purple-500 p-4 hover:bg-gray-900 transition-colors irregular-left">
                <div className="flex items-center gap-4">
                  <PixelImage emoji="📖" size={48} />
                  <div>
                    <p className="text-2xl text-purple-400 font-bold hover:underline">Guestbook</p>
                    <p className="text-sm text-gray-400">Sign it! Please! I need validation!!!</p>
                  </div>
                </div>
              </div>
            </a>
          </div>
        </div>

        {/* ADD YOUR LINK */}
        <div className="bg-gradient-to-r from-pink-900 via-purple-900 to-blue-900 border-4 border-yellow-300 p-6 mb-8">
          <h3 className="text-3xl text-yellow-300 font-bold text-center mb-4 blink">
            ★ AdD yOuR lInK!!! ★
          </h3>
          <div className="max-w-md mx-auto">
            <input 
              type="text" 
              placeholder="YoUr SiTe NaMe..." 
              className="w-full bg-black text-green-400 border-2 border-purple-400 p-2 mb-2"
            />
            <input 
              type="text" 
              placeholder="YoUr uRl..." 
              className="w-full bg-black text-green-400 border-2 border-purple-400 p-2 mb-2"
            />
            <button className="w-full bg-red-600 text-white font-bold py-2 px-4 border-4 border-yellow-400 hover:bg-red-500">
              SuBmIt!!!1
            </button>
          </div>
        </div>

        {/* WEB COUNTER */}
        <div className="text-center mb-8">
          <div className="inline-block bg-black border-4 border-gray-600 p-2">
            <p className="text-xs text-gray-500 mb-1">lInK cLiCkErS</p>
            <p className="text-4xl text-red-500 font-mono">0</p>
            <p className="text-xs text-gray-500">1</p>
            <p className="text-xs text-gray-500">5</p>
            <p className="text-xs text-gray-500">9</p>
            <p className="text-xs text-gray-500">2</p>
            <p className="text-xs text-gray-500">7</p>
            <p className="text-xs text-gray-500">8</p>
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
              © 1999-2025 My Awesome Site. Links are cool. Have you clicked them all???
            </p>
            <p className="text-xs text-gray-600 mt-2">
              Best viewed with Netscape Navigator 4.0 at 800x600 resolution.
            </p>
          </div>
        </div>

        {/* UNDER CONSTRUCTION */}
        <div className="text-center mt-4 p-4 bg-yellow-400 border-4 border-red-600 irregular-left">
          <span className="text-red-800 font-bold text-xl blink under-construction">
            🚧 MoRe LiNkS cOmInG sOoN 🚧 MaYbE nEvEr 🚧
          </span>
        </div>

      </div>
    </main>
  );
}
