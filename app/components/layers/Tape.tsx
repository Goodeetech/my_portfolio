"use client";
import React from "react";

const words = [
  "Interactive",
  "Scalable",
  "User Friendly",
  "Usable",
  "Reliable",
  "Secure",
  "Accessible",
  "Maintainable",
  "Search Optimized",
  "Trustworthy",
];

const Tape = () => {
  return (
    <div className="py-16 overflow-hidden">
      <div className="flex bg-gradient-to-r py-3 from-emerald-300 to-sky-400 -rotate-3">
        <div className="flex gap-4 whitespace-nowrap moving-tape">
          {[...words, ...words].map((item, index) => (
            <div className="inline-flex gap-2 items-center" key={index}>
              <h2 className="text-gray-900 font-semibold uppercase text-sm">
                {item}
              </h2>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 100 100"
                fill="currentColor"
                className="w-4 h-4 text-gray-900 spinning-star"
              >
                <path
                  d="
      M50 0 
      C52 20, 52 20, 55 40 
      C80 48, 80 48, 100 50 
      C80 52, 80 52, 55 60 
      C52 80, 52 80, 50 100 
      C48 80, 48 80, 45 60 
      C20 52, 20 52, 0 50 
      C20 48, 20 48, 45 40 
      C48 20, 48 20, 50 0 
      Z"
                />
              </svg>
            </div>
          ))}
        </div>
      </div>

      {/* Plain CSS animations */}
      <style jsx>{`
        .moving-tape {
          display: flex;
          animation: marquee 20s linear infinite;
        }

        .spinning-star {
          animation: spin 2s linear infinite;
        }

        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        @keyframes spin {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </div>
  );
};

export default Tape;
