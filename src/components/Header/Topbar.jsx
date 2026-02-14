import { useState } from "react";
import { BsApple } from "react-icons/bs";

import { Link } from "react-router-dom";

import { FaRegUserCircle } from "react-icons/fa";
import { FaRegHeart } from "react-icons/fa6";
import { FaRegCircleQuestion } from "react-icons/fa6";
import { FiShoppingCart } from "react-icons/fi";

function Topbar() {
  const [show, setShow] = useState(false);
  return (
    <>
      <div className="mx-16 py-3 ">
        <div className="flex justify-between items-center">
          <Link
            to="/"
            className="text-[#AE4343] flex items-center justify-center  font-semibold    transition-all duration-200 gap-0.5 "
          >
            <BsApple size={30} />
            <span className="text-black/50 text-[20px] font-bold pt-1 ">
              Apple
            </span>
          </Link>
          {/*  */}
          <p className="text-[18px] font-semibold">
            $100+ receives
            <span className="text-[#AE4343] px-1">free shipping </span>
            <span className="text-base font-normal underline cursor-pointer">
              See Details
            </span>
          </p>

          <div className="flex px-5 border-r border-l border-gray-500 gap-6">
            <div className="">
              <Link to="tel:03178964091" className="text-[18px] font-semibold">
                +923178964091
              </Link>
              <p className="items-center px-4">S-A Apple LTD</p>
            </div>
            <Link to="" className=" items-center  py-3 underline">
              Live Chat
            </Link>
          </div>

          {/* icons */}
          {/* User icon */}
          <div className="flex gap-6">
            <div
              className="inline-block relative"
              onMouseEnter={() => setShow(true)}
              onMouseLeave={() => setShow(false)}
            >
              <Link to="/login">
                <FaRegUserCircle size={22} />
              </Link>
              {show && (
                <div className="w-44 absolute items-center rounded-sm -left-16 mt-1 bg-gray-100  border border-gray-400  ">
                  <Link
                    to="/login"
                    className="block p-2.5 text-base text-gray-500 hover:underline  font-semibold"
                  >
                    Login
                  </Link>
                  <hr className="border-gray-300 " />
                  <Link
                    to="/signup"
                    className="block p-2.5 text-base text-gray-500 hover:underline font-semibold"
                  >
                    Signup
                  </Link>
                </div>
              )}
            </div>

            <Link to="">
              <FaRegHeart size={22} />
            </Link>
            <Link to="">
              <FaRegCircleQuestion size={22} />
            </Link>
            <Link to="">
              <FiShoppingCart size={22} />
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
export default Topbar;
