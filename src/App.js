import React from "react";
export default function MothersDayCard() {
  const playMusic = () => {
    const audio = document.getElementById('mothers-day-audio');
    if (audio) {
      audio.volume = 0.5;
      audio.play().catch(() => {});
    }
  };
  return (
    <div 
      className="min-h-screen bg-gradient-to-br from-rose-100 via-pink-50 to-white flex items-center justify-center overflow-hidden p-6"
      onClick={playMusic}
    >
      {/* 
        To use “Because You Loved Me” by Celine Dion:
        1. Purchase/download the song legally.
        2. Save it as: because_you_loved_me.mp3
        3. Place it in your React public folder.
      */}
      <audio
        id="mothers-day-audio"
        loop
        preload="auto"
      >
        <source src="/because_you_loved_me.mp3" type="audio/mpeg" />
      </audio>
      <style>{`
        .scene {
          perspective: 2200px;
        }

        @keyframes openCard {
          0% {
            transform: rotateY(0deg);
          }
          100% {
            transform: rotateY(-145deg);
          }
        }

        @keyframes stemGrow {
          0% {
            height: 0px;
            opacity: 0;
          }
          100% {
            height: 260px;
            opacity: 1;
          }
        }

        @keyframes bloom {
          0% {
            opacity: 0;
            transform: scale(0) translateY(-10px);
          }
          100% {
            opacity: 1;
            transform: scale(1) translateY(0px);
          }
        }

        @keyframes sway {
          0%,100% { transform: rotate(-2deg); }
          50% { transform: rotate(2deg); }
        }

        .card-front {
          transform-origin: left center;
          animation: openCard 4s ease-in-out forwards;
          backface-visibility: hidden;
          z-index: 5;
        }

        .stem {
          animation: stemGrow 3s ease-out forwards, sway 5s ease-in-out infinite;
          animation-delay: 3.5s, 7s;
          transform-origin: bottom center;
        }

        .flower {
          opacity: 0;
          animation: bloom 1.2s ease-out forwards;
        }

        .f1 { animation-delay: 5.5s; }
        .f2 { animation-delay: 5.9s; }
        .f3 { animation-delay: 6.3s; }
        .f4 { animation-delay: 6.7s; }
        .f5 { animation-delay: 7.1s; }
      `}</style>

      <div className="scene relative w-[900px] h-[560px]">

        {/* Music hint */}
        <div className="absolute -top-14 left-1/2 -translate-x-1/2 text-rose-500 text-lg italic tracking-wide z-20">
          ♫ Because You Loved Me — Celine Dion ♫
        </div>

        {/* Inside of Card */}
        <div className="absolute inset-0 rounded-[32px] bg-[#fffaf7] shadow-2xl border border-rose-200 overflow-hidden flex">

          {/* Left inside panel */}
          <div className="w-1/2 p-8 xl:p-10 flex flex-col justify-center overflow-y-auto">
            <h1 className="text-4xl xl:text-5xl font-serif text-rose-500 mb-4 leading-tight">
              Happy Mother’s Day
            </h1>

            <p className="text-xl xl:text-2xl leading-relaxed text-gray-700 mb-5">
              To my incredible wife and the amazing mother of our family —
              thank you for your endless love, strength, kindness,
              and the beautiful heart you pour into everything you do.
            </p>

            <p className="text-2xl xl:text-3xl italic text-rose-400 mb-6 leading-relaxed">
              “You make our world brighter every single day.”
            </p>

            <div className="mt-6">
              <p className="text-xl xl:text-2xl text-gray-700 mb-1">
                Your Loving Husband,
              </p>
              <p className="text-4xl xl:text-5xl font-serif text-rose-500 leading-tight">
                Shawn
              </p>
              <p className="text-base xl:text-lg text-gray-500 mt-1 italic leading-relaxed">
                (a.k.a. Gizmo, Dr. Strother)
              </p>
            </div>
          </div>

          {/* Right inside panel with elegant Lily of the Valley artwork */}
          <div className="w-1/2 relative bg-gradient-to-b from-[#fffefd] to-[#f7fbf7] overflow-hidden flex items-center justify-center">

            {/* Soft botanical background */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.95),transparent_70%)]"></div>

            {/* Elegant framed botanical illustration */}
            <div className="relative z-10 bg-white/80 backdrop-blur-sm shadow-2xl rounded-[28px] p-8 border border-rose-100">
              <img
                src="https://images.unsplash.com/photo-1526397751294-331021109fbd?q=80&w=1200&auto=format&fit=crop"
                alt="Lily of the Valley"
                className="w-[320px] h-[420px] object-cover rounded-[22px] shadow-lg"
              />

              <div className="mt-6 text-center">
                <p className="text-3xl font-serif text-rose-400 italic">
                  Lily of the Valley
                </p>
                <p className="mt-3 text-gray-500 text-lg italic">
                  A symbol of love, devotion, and sweetness.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Front Cover using previous card aesthetic */}
        <div className="card-front absolute inset-0 rounded-[32px] overflow-hidden shadow-2xl border border-rose-300 bg-[linear-gradient(135deg,#fff7f5,#f9d9df)] flex">

          <div className="w-1/2 p-12 flex flex-col justify-center">
            <div className="text-7xl font-serif text-rose-500 leading-none mb-4">
              Happy
            </div>
            <div className="text-8xl italic text-rose-400 leading-none mb-8">
              Mother’s
              <br />
              Day!
            </div>

            <p className="text-2xl text-gray-700 leading-relaxed mt-6">
              To my incredible wife,
              and the amazing mother of our family.
            </p>

            <p className="mt-10 text-3xl italic text-rose-400">
              “I love you more than words can say.”
            </p>
          </div>

          <div className="w-1/2 relative overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1518895949257-7621c3c786d7?q=80&w=1200&auto=format&fit=crop"
              alt="Pink flowers"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-rose-200/20"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
