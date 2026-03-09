import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { GrSearch } from "react-icons/gr";

function Downbar() {
  const texts = [
    "Search Apple.com",
    "Search for iPad",
    "Search for Mac",
    "Search for Watches",
    "Search for Home & Tv",
    "Search for Entertainment",
    "Search for Accessories",
    "Search Apple.com",
  ];

  const [index, setIndex] = useState(0);
  const [fade, setFade] = useState(true);
  const [inputValue, setInputValue] = useState("");

  // animated placeholder animation
  useEffect(() => {
    if (inputValue) return;

    const interval = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setIndex((prev) => (prev + 1) % texts.length);
        setFade(true);
      }, 500);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full border-b border-t border-gray-300 bg-gray-100 mt-3 shadow-sm">
      <div className="mx-3 sm:mx-6 md:mx-10 lg:mx-16 px-1 flex justify-center sm:justify-between items-center flex-col sm:flex-row gap-4 sm:gap-0">
        <div className="relative flex-1 w-full sm:w-auto">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            className="w-full sm:w-96 border-1 border-gray-400 focus:border-[#AE4343] px-4 pr-12 sm:pr-14 py-2 justify-center md:mt-6  rounded-full my-3  lg:mt-3 outline-none   relative text-base sm:text-base"
          />

          {/* animated placeholder */}
          {!inputValue && (
            <span
              className={`
                absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none
                transition-all duration-300
                ${fade ? "opacity-100" : "opacity-0"}
                text-sm sm:text-base
              `}
            >
              {texts[index]}
            </span>
          )}

          <button className="absolute top-1/2 right-0.5  sm:left-[335px] w-12  -translate-y-1/2  bg-gray-300 py-2 px-3 rounded-r-full cursor-pointer flex items-center justify-center">
            <GrSearch size={24} className="text-gray-500" />
          </button>
        </div>

        {/*  */}
        <div className="flex justify-between pl-8 items-center">
          <p className="text-[16px] pl-12   font-semibold text-left hidden sm:block">
            Apple Deals <span className="text-[#AE4343]">$50 & Under</span>
            <Link>
              <span className="text-base px-1.5 font-normal underline cursor-pointer">
                Shop Now
              </span>
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Downbar;
