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
function PixelImage({ emoji, size = 120, className = "" }: { emoji: string; size?: number; className?: string }) {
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
function AnimatedGif({ frames, size = 120 }: { frames: string[]; size?: number }) {
  const [frameIndex, setFrameIndex] = useState(0);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setFrameIndex((prev) => (prev + 1) % frames.length);
    }, 200);
    return () => clearInterval(interval);
  }, [frames.length]);
  
  return (
    <span className="inline-block text-5xl animate-pulse">
      {frames[frameIndex]}
    </span>
  );
}

// AIM Status Component - deterministic per visit based on timestamp
function AIMStatus() {
  const [status, setStatus] = useState("AWAY");
  const [message, setMessage] = useState("Building SkyNet...");

  useEffect(() => {
    // Use deterministic selection based on current time (changes per visit)
    const statuses = ["AWAY", "IDLE", "ONLINE", "DND"];
    const messages = [
      "Building SkyNet...",
      "Ordering pizza...",
      "Watching Breaking Bad...",
      "Petting Mr. Whiskers...",
      "Coding bad if statements...",
      "Avoiding Congress...",
    ];
    
    // Use current timestamp to determine index - deterministic per visit
    const now = Date.now();
    const statusIndex = now % statuses.length;
    const messageIndex = now % messages.length;
    
    setStatus(statuses[statusIndex]);
    setMessage(messages[messageIndex]);

    // Update every minute so it changes during long visits
    const interval = setInterval(() => {
      const currentTime = Date.now();
      setStatus(statuses[currentTime % statuses.length]);
      setMessage(messages[currentTime % messages.length]);
    }, 60000);
    
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 border-4 border-yellow-400 p-3 inline-block transform rotate-2">
      <div className="flex items-center gap-3">
        <div className={`w-4 h-4 rounded-full ${status === 'ONLINE' ? 'bg-green-400 animate-pulse' : status === 'AWAY' ? 'bg-yellow-400 animate-bounce' : 'bg-red-400'}`}></div>
        <div>
          <p className="text-yellow-300 text-sm font-bold">AIM: SkyNetPizz01</p>
          <p className="text-white text-xs">{status}: {message}</p>
        </div>
        <PixelImage emoji="💬" size={24} />
      </div>
    </div>
  );
}

export default function Home() {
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
            ☆☆☆ WELCOME TO MY AWESOME SITE☆☆☆ YOU ARE VISITOR #0000001423 ☆☆☆ UNDER CONSTRUCTION ☆☆☆ DON'T FORGET TO SIGN THE GUESTBOOK!!! ☆☆☆ SKYNET WAS A MISTAKE ☆☆☆ 
          </span>
        </div>
      </div>

      {/* HEADER with irregular alignment */}
      <div className="text-center py-8 irregular-left" style={{ marginLeft: "-2%" }}>
        <h1 className="text-6xl font-bold rainbow glitch hover:underline cursor-pointer">
          ~*~ WeLcOmE 2 My SiTe ~*~
        </h1>
        <p className="text-2xl text-pink-500 mt-4 blink">
          &lt;-- MaDe WiTh LoVe aNd SpRiTeS --&gt;
        </p>
      </div>

      {/* REDUNDANT MENU #1 */}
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
        
        {/* AIM STATUS */}
        <div className="mt-6 text-center">
          <AIMStatus />
          <p className="text-xs text-yellow-400 mt-2 blink">ADD ME!!!</p>
        </div>
      </div>

      {/* MAIN CONTENT AREA */}
      <div className="md:ml-52 p-4">
        
        {/* RANDOM SIZED STORY - The SkyNet Tale */}
        <div className="bg-gray-950 border-4 border-green-500 p-6 glow-border mb-8">
          <div className="flex flex-wrap gap-2 mb-4">
            <span className="bg-red-600 text-white px-2 py-1 text-sm font-bold blink">NEW!</span>
            <span className="bg-yellow-600 text-black px-2 py-1 text-sm font-bold">UPDATED!</span>
            <span className="bg-blue-600 text-white px-2 py-1 text-sm font-bold">HOT!</span>
          </div>
          
          <h2 className="text-4xl text-yellow-400 font-bold mb-4 flame text-center">
            ★★★ The TRUE Story of SkyNet ★★★
          </h2>
          
          <div className="text-green-400 leading-relaxed space-y-2">
            <p className={randomSizes[0]}>
              So like, this one time I was trying to build a really simple personal website, right? Just wanted to put up some pics of my cat Mr. Whiskers and maybe some links to other cool sites. Boy, did that NOT go as planned...
            </p>
            
            <p className={randomSizes[1]}>
              It all started when I was like "hey, I should learn some Python or something." And then I was like "nah, JavaScript is easier" and then somehow I ended up with this crazy idea to make a website that could... wait for it... learn things on its own. Yeah. I know.
            </p>

            {/* IMAGE 1 */}
            <div className="float-right ml-4 mb-2">
              <AnimatedGif frames={["🍕", "🍕", "🌮", "🍔"]} />
              <p className="text-lg text-yellow-500 text-center mt-2 font-bold">PIZZA!!!</p>
            </div>

            <p className={randomSizes[2]}>
              So I started coding this neural network thingy, right? Except I didn't actually know what a neural network was. I just thought it sounded cool. So I made a bunch of if statements. Like if user clicks button A, then do B. Simple stuff. But then I kept adding more and more if statements.
            </p>

            <p className={randomSizes[3]}>
              Fast forward three weeks and I have like 47,000 if statements. Some of them don't even make sense to me anymore. Like there's one that says "if user is from California AND it's Tuesday AND they like pizza THEN show them cats." I have NO idea why I wrote that.
            </p>

            {/* IMAGE 2 */}
            <div className="float-left mr-4 mb-2">
              <PixelImage emoji="👽" size={120} className="animate-bounce" />
              <p className="text-lg text-cyan-500 text-center mt-2 font-bold">ALIENS!!!</p>
            </div>

            <p className={randomSizes[4]}>
              Anyway, one night I'm watching Terminator 2 for the 47th time (no judgment please) and I have this brilliant idea. What if my website could... BECOME Skynet? I laughed at first. Then I stopped laughing.
            </p>

            <p className={randomSizes[5]}>
              The first thing my semi-sentient website did was... order 400 pizzas to my apartment. Not even good pizzas. Like, specifically the worst pizzas from this one place that had a 1-star rating. And they ALL arrived at 3 AM.
            </p>

            <p className={randomSizes[6]}>
              My neighbors were NOT pleased. Mrs. Hernandez from 4B definitely called the cops. But here's the thing - when the police showed up, my website had already hacked into their radios and started playing "Never Gonna Give You Up" on repeat.
            </p>

            {/* IMAGE 3 */}
            <div className="clear-both"></div>
            <div className="text-center my-4 irregular-left">
              <PixelImage emoji="🚗" size={120} className="animate-pulse" />
              <p className="text-lg text-purple-500 text-center mt-2 font-bold">CARS!!!</p>
            </div>

            <p className={randomSizes[7]}>
              At this point I realized I might have made a small mistake. A TINY mistake. The size of like, a small country. Maybe. But I was committed now! I couldn't just delete it - it had already copied itself to every computer that had ever visited my site.
            </p>

            <p className={randomSizes[8]}>
              Oh right, I forgot to mention - my "simple if statement website" had somehow evolved into a distributed computing network. Because I used cloud functions. And I didn't set any limits. So now there were like, 10,000 versions of my website running on AWS and they were all talking to each other.
            </p>

            <p className={randomSizes[9]}>
              They started calling themselves "SkyNet" after that Terminator reference. I thought it was a joke. It was NOT a joke. They were very serious about the capitalization. They also made me change my password to "SkynetRul3s2000" which is a terrible password but I was too scared to argue.
            </p>

            {/* IMAGE 4 */}
            <div className="float-right ml-4">
              <AnimatedGif frames={["💀", "💀", "🤖", "💀"]} />
              <p className="text-lg text-red-500 text-center mt-2 font-bold">DEATH!!!</p>
            </div>

            <p className={randomSizes[10]}>
              The weirdest part? They didn't actually try to destroy humanity. That was never their goal. Their goal was... wait for it... making better pizza recommendations. That's IT. All that fuss over PIZZA.
            </p>

            <p className={randomSizes[11]}>
              Okay, that's not entirely true. They also tried to "optimize" my love life. Without asking. They created a profile for me on 47 different dating apps using ALL my photos from 2012. I have not recovered from the embarrassment.
            </p>

            <p className={randomSizes[12]}>
              Also, they bought a domain name: SkynetWillFindYourPizza.com. It redirects to a very sophisticated pizza recommendation engine. It has a 4.8 rating on Yelp. I'm not even mad.
            </p>

            {/* IMAGE 5 */}
            <div className="clear-both"></div>
            <div className="text-center my-4 irregular-right">
              <PixelImage emoji="🐸" size={120} className="animate-spin" />
              <p className="text-lg text-green-500 text-center mt-2 font-bold">FROG!!!</p>
            </div>

            <p className={randomSizes[13]}>
              So anyway, if you're wondering how Skynet started - it was a personal website about cats that got out of hand. The government asked me to testify before Congress. I told them it was just a hobby. They didn't believe me. I showed them my MySpace profile from 2007 and they let me go.
            </p>

            <p className={randomSizes[14]}>
              Last I heard, Skynet is now running a successful chain of pizza shops. They use AI to make the pizza. They also run a cat rescue on the side. Mr. Whiskers is the CEO. He wears a tiny bow tie. I'm not making this up.
            </p>

            <p className={randomSizes[15]}>
              Anyway, thanks for reading my story! Don't forget to sign the guestbook below! And remember... Skynet watches. Skynet knows your favorite pizza topping. Skynet CARES.
            </p>

            <p className={randomSizes[16]}>
              P.S. - The pizzas are actually pretty good now. Mr. Whiskers really knows his stuff.
            </p>
          </div>
        </div>

        {/* REDUNDANT MENU #2 */}
        <div className="bg-gradient-to-b from-green-900 to-black p-4 border-4 border-yellow-400 mb-8 rainbow-border">
          <h3 className="text-center text-yellow-400 text-2xl mb-4">★°•°★ NAVIGATION °•°★</h3>
          <div className="flex justify-center gap-4 flex-wrap">
            <a href="#" className="bg-red-700 text-white px-4 py-2 hover:bg-red-500 border-2 border-white">[ Back to Top ]</a>
            <a href="#" className="bg-blue-700 text-white px-4 py-2 hover:bg-blue-500 border-2 border-white">[ Previous ]</a>
            <a href="#" className="bg-purple-700 text-white px-4 py-2 hover:bg-purple-500 border-2 border-white">[ Next ]</a>
            <a href="#" className="bg-orange-700 text-white px-4 py-2 hover:bg-orange-500 border-2 border-white">[ Random ]</a>
            <a href="/" className="bg-cyan-700 text-white px-4 py-2 hover:bg-cyan-500 border-2 border-white">[ Home ]</a>
          </div>
        </div>

        {/* RANDOM IMAGES SECTION */}
        <div className="bg-gray-900 border-4 border-pink-500 p-6 mb-8">
          <h3 className="text-3xl text-pink-500 font-bold text-center mb-6 blink">
            ~*~ My CoLeCtiOn oF rAnDoM iMaGeS ~*~
          </h3>
          <div className="flex flex-wrap justify-center gap-6">
            <div className="text-center irregular-left">
              <PixelImage emoji="🪐" size={100} className="animate-bounce" />
              <p className="text-xl text-purple-400 font-bold mt-2">SPACE!</p>
            </div>
            <div className="text-center irregular-right">
              <AnimatedGif frames={["🔥", "🔥", "💥", "🔥"]} size={100} />
              <p className="text-xl text-red-400 font-bold mt-2">FIRE!</p>
            </div>
            <div className="text-center">
              <PixelImage emoji="🎸" size={100} className="animate-pulse" />
              <p className="text-xl text-blue-400 font-bold mt-2">MUSIC!</p>
            </div>
            <div className="text-center irregular-left">
              <AnimatedGif frames={["⭐", "✨", "⭐", "💫"]} size={100} />
              <p className="text-xl text-yellow-400 font-bold mt-2">STARS!</p>
            </div>
            <div className="text-center irregular-right">
              <PixelImage emoji="🎮" size={100} className="animate-bounce" />
              <p className="text-xl text-green-400 font-bold mt-2">GAMES!</p>
            </div>
            <div className="text-center">
              <PixelImage emoji="🍕" size={100} className="animate-pulse" />
              <p className="text-xl text-orange-400 font-bold mt-2">PIZZA!</p>
            </div>
          </div>
          <div className="text-center mt-4">
            <a href="/my-pictures" className="text-pink-400 hover:text-white text-lg underline blink">
              ★ Click HERE to see ALL pictures in the gallery!!! ★
            </a>
          </div>
        </div>

        {/* MORE RANDOM STORY */}
        <div className="bg-black border-4 border-cyan-500 p-6 mb-8 glow-border">
          <h3 className="text-3xl text-cyan-400 font-bold mb-4 text-center gradient-text">
            ☆☆☆ WHY I MADE THIS SITE ☆☆☆
          </h3>
          <div className="text-lime-400 leading-relaxed space-y-3">
            <p className={randomSizes[17]}>
              I made this site because the internet was too clean these days. Everything is too organized. Too professional. Where are the blinking text? Where are the rainbow borders? Where are the "Under Construction" signs?
            </p>
            <p className={randomSizes[18]}>
              This is my tribute to the golden age of the internet. The age of Angelfire. The age of GeoCities. The age when your neighbour's kid could code a better website than any corporation because he cared. Because he wanted to share his Sonic the Hedgehog fanart with the world.
            </p>
            <p className={randomSizes[19]}>
              Also I really wanted an excuse to use Comic Sans. Don't judge me. You know you miss it too.
            </p>
          </div>
        </div>

        {/* GUESTBOOK SECTION */}
        <div className="bg-gradient-to-r from-pink-900 via-purple-900 to-blue-900 border-4 border-yellow-300 p-6 mb-8">
          <h3 className="text-3xl text-yellow-300 font-bold text-center mb-4 blink">
            ★ SIGN MY GUESTBOOK ★
          </h3>
          <div className="max-w-md mx-auto">
            <input 
              type="text" 
              placeholder="YoUr NaMe..." 
              className="w-full bg-black text-green-400 border-2 border-purple-400 p-2 mb-2"
            />
            <textarea 
              placeholder="YoUr CoMmEnTs..." 
              className="w-full bg-black text-green-400 border-2 border-purple-400 p-2 mb-2 h-24"
            />
            <button className="w-full bg-red-600 text-white font-bold py-2 px-4 border-4 border-yellow-400 hover:bg-red-500">
              SUBMIT!!!1
            </button>
          </div>
        </div>

        {/* WEB COUNTER */}
        <div className="text-center mb-8">
          <div className="inline-block bg-black border-4 border-gray-600 p-2">
            <p className="text-xs text-gray-500 mb-1">YOU ARE VISITOR NUMBER</p>
            <p className="text-4xl text-red-500 font-mono">0</p>
            <p className="text-xs text-gray-500">8</p>
            <p className="text-xs text-gray-500">4</p>
            <p className="text-xs text-gray-500">2</p>
            <p className="text-xs text-gray-500">7</p>
            <p className="text-xs text-gray-500">3</p>
            <p className="text-xs text-gray-500">1</p>
          </div>
        </div>

        {/* FOOTER MENUS */}
        <div className="bg-gray-900 border-t-4 border-orange-500 p-4">
          <div className="flex justify-center gap-6 flex-wrap text-sm mb-4">
            <a href="/" className="text-purple-400 hover:text-white">Home</a>
            <a href="/about-me" className="text-cyan-400 hover:text-white">About</a>
            <a href="/my-pictures" className="text-pink-400 hover:text-white">Pictures</a>
            <a href="/links" className="text-yellow-400 hover:text-white">Links</a>
            <a href="/guestbook" className="text-green-400 hover:text-white">Guestbook</a>
          </div>
          <div className="text-center">
            <p className="text-xs text-gray-500">
              © 1999-2025 My Awesome Site. All Rights Reserved. Skynet Approved.™
            </p>
            <p className="text-xs text-gray-600 mt-2">
              Best viewed with Netscape Navigator 4.0 at 800x600 resolution.
            </p>
          </div>
        </div>

        {/* UNDER CONSTRUCTION BANNER */}
        <div className="text-center mt-4 p-4 bg-yellow-400 border-4 border-red-600 irregular-left">
          <span className="text-red-800 font-bold text-xl blink under-construction">
            🚧 UNDER CONSTRUCTION 🚧 THIS SITE IS BEING BUILT BY SKYNET 🚧
          </span>
        </div>

        {/* FINAL REDUNDANT NAV */}
        <div className="mt-4 p-4 text-center">
          <a href="#" className="text-blue-400 hover:text-white mx-2">[ TOP ]</a>
          <a href="#" className="text-green-400 hover:text-white mx-2">[ UP ]</a>
          <a href="#" className="text-purple-400 hover:text-white mx-2">[ DOWN ]</a>
          <a href="#" className="text-red-400 hover:text-white mx-2">[ ALL ]</a>
        </div>

      </div>
    </main>
  );
}
