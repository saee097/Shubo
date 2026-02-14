import React from "react";
import { Link } from "react-router-dom";
import { GrSearch } from "react-icons/gr";

function Downbar() {
  return (
    <div className="w-full border-b border-t border-gray-300  flex-1 bg-gray-100 mt-3 justify-between items-center shadow-sm">
      <div className=" mx-16 px-1 flex justify-between items-center">
        <div className="">
          <div className="relative  flex-1 ">
            <input
              type="text"
              placeholder="Search Apple.com"
              className="w-96 border-2  border-gray-400  focus:border-[#AE4343] px-4 py-1.5 rounded-full outline-none transition-all duration-200"
            />
            <button className="py-1.5 px-3 absolute   items-center bg-gray-300 rounded-r-full top-1/2 right-0.5 -translate-y-1/2 cursor-pointer">
              <GrSearch size={24} className="text-gray-500" />
            </button>
          </div>
        </div>
        <hr className="bg-gray-300 w-px h-16" />
        <p className="text-[18px] font-semibold ">
          Apple Deals <span className="text-[#AE4343]">$50 & Under</span>
          <Link>
            <span className="text-base px-1.5 font-normal underline cursor-pointer">
              Shop Now
            </span>
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Downbar;
