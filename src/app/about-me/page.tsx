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
function PixelImage({ emoji, size = 128, className = "" }: { emoji: string; size?: number; className?: string }) {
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
function AnimatedGif({ frames, size = 128 }: { frames: string[]; size?: number }) {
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

export default function AboutMe() {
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
            ☆☆☆ BRYAN CRANSTON FAN SITE☆☆☆ THE GREATEST ACTOR EVAR!!!! ☆☆☆ WALTER WHITE IS MY HERO ☆☆☆ NO I WILL NOT GET TIRED OF THIS JOKE ☆☆☆ 
          </span>
        </div>
      </div>

      {/* HEADER */}
      <div className="text-center py-8 irregular-left" style={{ marginLeft: "-2%" }}>
        <h1 className="text-6xl font-bold rainbow glitch hover:underline cursor-pointer">
          ~*~ BrYaN cRaNsToN FaN PaGe ~*~
        </h1>
        <p className="text-2xl text-pink-500 mt-4 blink">
          &lt;-- ThE bReAkInG bAd GuY --&gt;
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

      {/* LEFT SIDEBAR MENU */}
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
        
        {/* BRYAN INFO SECTION */}
        <div className="bg-gray-950 border-4 border-green-500 p-6 glow-border mb-8">
          <div className="flex flex-wrap gap-2 mb-4">
            <span className="bg-red-600 text-white px-2 py-1 text-sm font-bold blink">NEW!</span>
            <span className="bg-yellow-600 text-black px-2 py-1 text-sm font-bold">UPDATED!</span>
            <span className="bg-blue-600 text-white px-2 py-1 text-sm font-bold">HOT!</span>
          </div>
          
          <h2 className="text-4xl text-yellow-400 font-bold mb-4 flame text-center">
            ★★★ ThE oNe AnD oNlY BrYaN cRaNsToN ★★★
          </h2>
          
          <div className="flex flex-wrap gap-6 mb-6">
            <div className="float-right ml-4">
              <AnimatedGif frames={["🎭", "🎭", "🎭", "🎭"]} size={160} />
            </div>
            
            <div className="text-green-400 leading-relaxed space-y-2 flex-1">
              <p className={randomSizes[0]}>
                Bryan Cranston is the greatest actor of all time. I'm not even joking. This is a scientific fact. I have sources. Well, I have one source and it's me. But still!
              </p>
              
              <p className={randomSizes[1]}>
                Born on March 7, 1956 in California, Bryan has been blessing our screens since the 1980s. But we all know what he's really famous for, right? RIGHT??
              </p>
              
              <p className={randomSizes[2]}>
                OK fine, I'll say it. WALTER. WHITE. The chemistry teacher turned drug kingpin. Who else could pull off that shaved head and goatee look? Nobody, that's who. Bryan made us root for a guy who killed people with ricin. RICIN! That's impressive.
              </p>
              
              <p className={randomSizes[3]}>
                Before Breaking Bad, Bryan was on Seinfeld. You know, that show about nothing? He played the dentist who was engaged to George Costanza's girlfriend. Classic Bryan. Even in small roles, he was destined for greatness.
              </p>
            </div>
          </div>

          <div className="clear-both text-center my-4">
            <PixelImage emoji="🏆" size={128} className="animate-bounce" />
          </div>

          <div className="text-green-400 leading-relaxed space-y-2">
            <p className={randomSizes[4]}>
              After Breaking Bad ended (and we all cried for months), Bryan came back as the wacky neighbor in Malcolm in the Middle. Wait, no, that's wrong. He was already there. HE WAS IN BOTH. The man is a national treasure. An American hero. A legend.
            </p>
            
            <p className={randomSizes[5]}>
              Did you know Bryan wrote a book? "The Life of Rejection"? Or something like that. I didn't read it but I heard it's good. I heard all his rejection stories. Every single one. On my walkman. With headphones. In the 90s.
            </p>
            
            <p className={randomSizes[6]}>
              Bryan has won 4 Emmy Awards. FOUR! That's more than most actors get in a lifetime. Heck, that's more than most actors get in their entire career. And Breaking Bad is widely considered the greatest TV show ever made. Ever. In the history of ever.
            </p>
            
            <p className={randomSizes[7]}>
              I could write about Bryan forever but I have to save some content for the guestbook. So I'll just say this: Bryan Cranston, you're the best. If you're reading this (you won't be), call me. I have so many questions about season 5.
            </p>
            
            <p className={randomSizes[8]}>
              P.S. - If Bryan Cranston is the Heisenberg of the TV world, then I'm just some guy who got lost on the way to becoming a web developer. But unlike Walter White, I don't have a terminal illness. Just massive student loans.
            </p>
          </div>
        </div>

        {/* BRYAN FACTS */}
        <div className="bg-black border-4 border-cyan-500 p-6 mb-8 glow-border">
          <h3 className="text-3xl text-cyan-400 font-bold mb-4 text-center gradient-text">
            ☆☆☆ FaCtS aBoUt BrYaN ☆☆☆
          </h3>
          <div className="text-lime-400 leading-relaxed space-y-3">
            <p className={randomSizes[9]}>
              ★ He was in a band called The Shakes. No, not the McDonald's ones. An actual band. They probably had some hits. In his garage.
            </p>
            <p className={randomSizes[10]}>
              ★ He went to California State University, Fullerton. That's like regular Fullerton but with more Californians. Which is saying something.
            </p>
            <p className={randomSizes[11]}>
              ★ His wife is named Robin. That's not a fun fact but I ran out of ideas. Robin is a nice name. Robin like the bird. Or Batman. But mostly bird.
            </p>
            <p className={randomSizes[12]}>
              ★ Bryan won a Tony for playing President Lyndon B. Johnson in All The Way. That's like being the best actor in theater. In NEW YORK. The big apple. The city that never sleeps. Where they have pizza.
            </p>
            <p className={randomSizes[13]}>
              ★ He directed some episodes of Breaking Bad. The man writes, acts, AND directs. What's next? Producing? Oh wait, he did that too. The man is a machine. A beautiful, acting machine.
            </p>
            <p className={randomSizes[14]}>
              ★ His middle name is "something that starts with C." I forget. Look it up yourself. I'm not your secretary.
            </p>
          </div>
        </div>

        {/* GUESTBOOK */}
        <div className="bg-gradient-to-r from-pink-900 via-purple-900 to-blue-900 border-4 border-yellow-300 p-6 mb-8">
          <h3 className="text-3xl text-yellow-300 font-bold text-center mb-4 blink">
            ★ SiGn BrYaN's GuEsTbOoK ★
          </h3>
          <div className="max-w-md mx-auto">
            <input 
              type="text" 
              placeholder="YoUr NaMe..." 
              className="w-full bg-black text-green-400 border-2 border-purple-400 p-2 mb-2"
            />
            <textarea 
              placeholder="YoUr MeSsAgE fOr BrYaN..." 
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
            <p className="text-xs text-gray-500 mb-1">fAnS vIsItInG</p>
            <p className="text-4xl text-red-500 font-mono">0</p>
            <p className="text-xs text-gray-500">4</p>
            <p className="text-xs text-gray-500">7</p>
            <p className="text-xs text-gray-500">2</p>
            <p className="text-xs text-gray-500">9</p>
            <p className="text-xs text-gray-500">3</p>
            <p className="text-xs text-gray-500">1</p>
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
              © 1999-2025 Bryan Cranston Fan Site. Not officially endorsed by Bryan. Probably. Hopefully. Maybe???
            </p>
            <p className="text-xs text-gray-600 mt-2">
              Best viewed with Netscape Navigator 4.0 at 800x600 resolution.
            </p>
          </div>
        </div>

        {/* UNDER CONSTRUCTION */}
        <div className="text-center mt-4 p-4 bg-yellow-400 border-4 border-red-600 irregular-left">
          <span className="text-red-800 font-bold text-xl blink under-construction">
            🚧 uNdEr CoNsTrUcTiOn 🚧 sIgNiNg OfFsEt AwAy WaSn'T rEaDy YeT 🚧
          </span>
        </div>

      </div>
    </main>
  );
}
