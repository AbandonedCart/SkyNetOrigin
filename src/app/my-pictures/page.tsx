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
function PixelImage({ emoji, size = 150, className = "" }: { emoji: string; size?: number; className?: string }) {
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
function AnimatedGif({ frames, size = 150 }: { frames: string[]; size?: number }) {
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

export default function MyPictures() {
  const [randomSizes, setRandomSizes] = useState<string[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setRandomSizes(Array(50).fill(0).map(() => getRandomSize()));
  }, []);

  if (!mounted) return null;

  const imageItems = [
    { component: <PixelImage emoji="🍕" size={150} className="animate-bounce" />, label: "PIZZA", color: "text-orange-400" },
    { component: <AnimatedGif frames={["🌮", "🌮", "🌯", "🌮"]} size={150} />, label: "TACOS", color: "text-yellow-400" },
    { component: <PixelImage emoji="👽" size={150} className="animate-pulse" />, label: "ALIENS", color: "text-green-400" },
    { component: <AnimatedGif frames={["💀", "💀", "☠️", "💀"]} size={150} />, label: "DEATH", color: "text-red-400" },
    { component: <PixelImage emoji="🚗" size={150} className="animate-spin" />, label: "CARS", color: "text-blue-400" },
    { component: <AnimatedGif frames={["🔥", "🔥", "💥", "🔥"]} size={150} />, label: "FIRE", color: "text-orange-500" },
    { component: <PixelImage emoji="🐸" size={150} className="animate-bounce" />, label: "FROG", color: "text-lime-400" },
    { component: <AnimatedGif frames={["🍔", "🍔", "🍟", "🍔"]} size={150} />, label: "BURGER", color: "text-yellow-500" },
    { component: <PixelImage emoji="🎮" size={150} className="animate-pulse" />, label: "GAMES", color: "text-purple-400" },
    { component: <AnimatedGif frames={["⭐", "✨", "💫", "⭐"]} size={150} />, label: "STARS", color: "text-yellow-300" },
    { component: <PixelImage emoji="🪐" size={150} className="animate-spin" />, label: "SPACE", color: "text-cyan-400" },
    { component: <AnimatedGif frames={["🎸", "🎸", "🎵", "🎸"]} size={150} />, label: "MUSIC", color: "text-pink-400" },
    { component: <PixelImage emoji="🤖" size={150} className="animate-bounce" />, label: "ROBOTS", color: "text-gray-400" },
    { component: <AnimatedGif frames={["🎯", "🎯", "🎯", "🎯"]} size={150} />, label: "TARGET", color: "text-red-500" },
    { component: <PixelImage emoji="💎" size={150} className="animate-pulse" />, label: "DIAMOND", color: "text-cyan-300" },
    { component: <AnimatedGif frames={["🌈", "🌈", "✨", "🌈"]} size={150} />, label: "RAINBOW", color: "text-pink-300" },
    { component: <PixelImage emoji="🎃" size={150} className="animate-spin" />, label: "PUMPKIN", color: "text-orange-600" },
    { component: <AnimatedGif frames={["🎄", "🎄", "⭐", "🎄"]} size={150} />, label: "TREE", color: "text-green-500" },
    { component: <PixelImage emoji="🍀" size={150} className="animate-bounce" />, label: "SHAMROCK", color: "text-green-400" },
    { component: <AnimatedGif frames={["❤️", "❤️", "💕", "❤️"]} size={150} />, label: "LOVE", color: "text-red-400" },
    { component: <PixelImage emoji="⚡" size={150} className="animate-pulse" />, label: "POWER", color: "text-yellow-400" },
    { component: <AnimatedGif frames={["❄️", "❄️", "💠", "❄️"]} size={150} />, label: "ICE", color: "text-cyan-300" },
    { component: <PixelImage emoji="👑" size={150} className="animate-bounce" />, label: "CROWN", color: "text-yellow-500" },
    { component: <AnimatedGif frames={["🎪", "🎪", "🎫", "🎪"]} size={150} />, label: "CIRCUS", color: "text-purple-500" },
  ];

  return (
    <main className="min-h-screen retro-bg">
      {/* TOP MARQUEE */}
      <div className="bg-blue-800 border-b-4 border-yellow-400 overflow-hidden py-2">
        <div className="whitespace-nowrap marquee">
          <span className="text-yellow-300 text-xl font-bold">
            ☆☆☆ My PiCtUrEs GaLlErY☆☆☆ So MuCh AwEsOmEnEsS ☆☆☆ dOn'T fOrGeT tO sIgN tHe GuEsTbOoK!!! ☆☆☆ 
          </span>
        </div>
      </div>

      {/* HEADER */}
      <div className="text-center py-8 irregular-right" style={{ marginRight: "-2%" }}>
        <h1 className="text-6xl font-bold rainbow glitch hover:underline cursor-pointer">
          ~*~ My PiCtUrEs GaLlErY ~*~
        </h1>
        <p className="text-2xl text-pink-500 mt-4 blink">
          &lt;-- AlL tHe PiCtUrEs FrOm ThIs SiTe --&gt;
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
          <a href="mailto:fake@email.com" className="text-green-300 hover:text-white hover:bg-red-600 px-3 py-1 border-2 border-green-400 hover:border-white">[ EMAIL ME ]</a>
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
          <li><a href="mailto:fake@email.com" className="text-purple-400 hover:text-lime-400">★ Email</a></li>
        </ul>
      </div>

      {/* MAIN CONTENT */}
      <div className="md:ml-52 p-4">
        
        {/* INTRO */}
        <div className="bg-gray-950 border-4 border-pink-500 p-6 glow-border mb-8">
          <h2 className="text-4xl text-pink-500 font-bold mb-4 flame text-center">
            ★★★ AlL mY aWeSoMe PiCtUrEs ★★★
          </h2>
          <div className="text-green-400 leading-relaxed space-y-2">
            <p className={randomSizes[0]}>
              Welcome to my picture gallery! Here are ALL the random images from this website, collected in one glorious place. Scroll through and enjoy the randomness!
            </p>
            <p className={randomSizes[1]}>
              Each image has been carefully selected for its complete lack of relevance to anything. That's what makes them so special!
            </p>
          </div>
        </div>

        {/* IMAGE GALLERY */}
        <div className="bg-black border-4 border-yellow-400 p-6 mb-8">
          <h3 className="text-3xl text-yellow-400 font-bold text-center mb-6 blink">
            ☆☆☆ tHe GaLlErY ☆☆☆
          </h3>
          <div className="flex flex-wrap justify-center gap-6">
            {imageItems.map((item, index) => (
              <div 
                key={index}
                className="text-center bg-gray-900 border-4 border-purple-500 p-4 hover:border-yellow-400 transition-colors"
              >
                <div className="irregular-left">
                  {item.component}
                </div>
                <p className={`text-xl font-bold mt-2 ${item.color}`}>
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* MORE IMAGES */}
        <div className="bg-gray-950 border-4 border-cyan-500 p-6 mb-8 glow-border">
          <h3 className="text-3xl text-cyan-400 font-bold text-center mb-6 gradient-text">
            ☆☆☆ eVeN mOrE iMaGeS ☆☆☆
          </h3>
          <div className="flex flex-wrap justify-center gap-8">
            <div className="text-center irregular-right">
              <PixelImage emoji="🎲" size={100} className="animate-spin" />
              <p className="text-sm text-gray-400 mt-2">DICE</p>
            </div>
            <div className="text-center irregular-left">
              <AnimatedGif frames={["🎁", "🎁", "🎀", "🎁"]} size={100} />
              <p className="text-sm text-gray-400 mt-2">GIFT</p>
            </div>
            <div className="text-center">
              <PixelImage emoji="🔮" size={100} className="animate-pulse" />
              <p className="text-sm text-gray-400 mt-2">CRYSTAL</p>
            </div>
            <div className="text-center irregular-right">
              <AnimatedGif frames={["🎭", "🎭", "🎪", "🎭"]} size={100} />
              <p className="text-sm text-gray-400 mt-2">MASKS</p>
            </div>
            <div className="text-center irregular-left">
              <PixelImage emoji="🌙" size={100} className="animate-bounce" />
              <p className="text-sm text-gray-400 mt-2">MOON</p>
            </div>
          </div>
        </div>

        {/* GUESTBOOK */}
        <div className="bg-gradient-to-r from-pink-900 via-purple-900 to-blue-900 border-4 border-yellow-300 p-6 mb-8">
          <h3 className="text-3xl text-yellow-300 font-bold text-center mb-4 blink">
            ★ sIgN mY gUeStBoOk ★
          </h3>
          <div className="max-w-md mx-auto">
            <input 
              type="text" 
              placeholder="YoUr NaMe..." 
              className="w-full bg-black text-green-400 border-2 border-purple-400 p-2 mb-2"
            />
            <textarea 
              placeholder="cOoL pIcTuReS!!!" 
              className="w-full bg-black text-green-400 border-2 border-purple-400 p-2 mb-2 h-24"
            />
            <button className="w-full bg-red-600 text-white font-bold py-2 px-4 border-4 border-yellow-400 hover:bg-red-500">
              SuBmIt!!!1
            </button>
          </div>
        </div>

        {/* WEB COUNTER */}
        <div className="text-center mb-8">
          <div className="inline-block bg-black border-4 border-gray-600 p-2">
            <p className="text-xs text-gray-500 mb-1">pIcTuRe vIeWeRs</p>
            <p className="text-4xl text-red-500 font-mono">0</p>
            <p className="text-xs text-gray-500">2</p>
            <p className="text-xs text-gray-500">8</p>
            <p className="text-xs text-gray-500">5</p>
            <p className="text-xs text-gray-500">3</p>
            <p className="text-xs text-gray-500">7</p>
            <p className="text-xs text-gray-500">4</p>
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
              © 1999-2025 My Awesome Site. All rights reserved. Pictures are fake but the love is real!!!
            </p>
            <p className="text-xs text-gray-600 mt-2">
              Best viewed with Netscape Navigator 4.0 at 800x600 resolution.
            </p>
          </div>
        </div>

        {/* UNDER CONSTRUCTION */}
        <div className="text-center mt-4 p-4 bg-yellow-400 border-4 border-red-600 irregular-right">
          <span className="text-red-800 font-bold text-xl blink under-construction">
            🚧 mOrE pIcTuReS cOmInG sOoN 🚧 mAyBe 🚧
          </span>
        </div>

      </div>
    </main>
  );
}
