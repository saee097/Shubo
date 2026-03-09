import { useState } from "react";
import { Link } from "react-router-dom";
// react icons
import { BsApple } from "react-icons/bs";
import { FaRegUserCircle } from "react-icons/fa";
import { FaRegHeart } from "react-icons/fa6";
import { FaRegCircleQuestion } from "react-icons/fa6";
import { FiShoppingCart } from "react-icons/fi";

function Topbar() {
  const [show, setShow] = useState(false);

  return (
    <>
      <div className="mx-3 sm:mx-6 md:mx-10 lg:mx-16 py-3">
        {/* top text  for small devices */}
        <div className="text-center mb-2 sm:hidden">
          <p className="text-base items-center font-semibold leading-tight">
            $100+ receives
            <span className="text-[#AE4343] px-1">free shipping </span>
            <span className="text-sm text-gray-600 font-normal underline cursor-pointer">
              See Details
            </span>
          </p>
        </div>

        <div className="flex flex-wrap lg:flex-nowrap justify-between items-center gap-y-2">
          <Link
            to="/"
            className="text-[#AE4343] flex items-center justify-center font-semibold transition-all duration-200 gap-0.5"
          >
            <BsApple size={30} />
            <span className="text-black/50 text-[20px] font-bold pt-1 leading-tight">
              Apple
            </span>
          </Link>

          {/* shipping sext for large device */}
          <div className="hidden sm:flex flex-1 justify-center text-center">
            <p className="text-[16px] md:text-[18px] font-semibold leading-tight">
              $100+ receives
              <span className="text-[#AE4343] px-1">free shipping </span>
              <span className="text-base  font-normal underline cursor-pointer">
                See Details
              </span>
            </p>
          </div>

          {/* phone & chat ... hidd- small devices */}
          <div className="hidden sm:flex items-center px-3 sm:px-4 md:px-5 border-r border-l border-gray-500 gap-4">
            <div className="text-left">
              <Link
                to="tel:03178964091"
                className="text-[16px] md:text-[18px] font-semibold leading-tight"
              >
                +923178964091
              </Link>
              <p className="text-base pl-3.5 leading-tight">S-A Apple LTD</p>
            </div>

            <Link
              to=""
              className="items-center py-2 sm:py-3 underline text-base leading-tight"
            >
              Live Chat
            </Link>
          </div>

          {/* icons */}
          <div className="flex pl-3.5 gap-4 sm:gap-5 md:gap-6 text-gray-700">
            <div
              className="inline-block relative"
              onMouseEnter={() => setShow(true)}
              onMouseLeave={() => setShow(false)}
            >
              <Link to="/login">
                <FaRegUserCircle size={22} />
              </Link>

              {show && (
                <div className="w-44 absolute left-1/2 -translate-x-1/2   mt-2 bg-gray-100 border border-gray-400 rounded-sm">
                  <div
                    className="absolute -top-2 left-1/2 -translate-x-1/2 w-0 h-0 
                    border-l-[8px] border-l-transparent
                    border-r-[8px] border-r-transparent
                    border-b-[8px] border-b-gray-400"
                  ></div>

                  <div
                    className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-0 h-0 
                    border-l-[7px] border-l-transparent
                    border-r-[7px] border-r-transparent
                    border-b-[7px] border-b-gray-100"
                  ></div>

                  <Link
                    to="/login"
                    className="block p-2 text-base text-gray-500 hover:underline font-normal"
                  >
                    Login or Register
                  </Link>

                  <hr className="border-gray-300" />

                  <Link
                    to="/account"
                    className="block p-2 text-base text-gray-500 hover:underline font-normal"
                  >
                    My Account
                  </Link>
                </div>
              )}
            </div>

            <Link to="">
              <FaRegHeart size={22} />
            </Link>

            <Link to="" className="hidden sm:inline-block">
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
