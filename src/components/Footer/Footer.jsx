import { Footerlinks1 } from "../data/Product.js";
import { Footerlinks2 } from "../data/Product.js";
import { Footerlinks3 } from "../data/Product.js";
import { Footerlinks4 } from "../data/Product.js";
import { Footerlinks5 } from "../data/Product.js";
import { Link } from "react-router-dom";
import { BsApple } from "react-icons/bs";
// import { HiArrowNarrowDown } from "react-icons/hi";
import visa from "../images/visa.png";
// Google play & apple icon

import { FaGooglePlay } from "react-icons/fa6";
// social icons
import { FaTwitter } from "react-icons/fa";
import { TfiFacebook } from "react-icons/tfi";
import { FaInstagramSquare } from "react-icons/fa";
import { FaTiktok } from "react-icons/fa";
import { GrLinkedinOption } from "react-icons/gr";
// import { MdKeyboardDoubleArrowDown } from "react-icons/md";

function Footer() {
  return (
    <>
      <div className="bg-gray-100 py-3">
        <div className="flex items-center justify-between px-4 sm:px-8 lg:px-12">
          <Link
            to="/"
            className="text-[#AE4343] flex items-center font-semibold transition-all duration-200 gap-0.5"
          >
            <BsApple size={30} />
            <span className="text-black/50 text-[20px] font-bold pt-1">
              Apple
            </span>
          </Link>
          {/* back to top button */}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 p-6 sm:p-8 lg:p-12 border-t border-gray-200 bg-gray-100">
        <div>
          <h1 className="text-lg font-semibold text-gray-700">
            Shop and Learn
          </h1>
          <div className="flex flex-col text-gray-600">
            {Footerlinks1.map((items, i) => (
              <li className="list-none  py-0.5">
                <Link
                  key={i}
                  to={items.link}
                  className="text-base my-1 hover:underline"
                >
                  {items.name}
                </Link>
              </li>
            ))}
          </div>
        </div>
        <div>
          <h1 className="text-lg font-semibold text-gray-700">Apple Store</h1>
          <div className="flex flex-col text-gray-600">
            {Footerlinks2.map((items, i) => (
              <li className="list-none py-0.5">
                <Link
                  key={i}
                  to={items.link}
                  className="text-base my-1 hover:underline"
                >
                  {items.name}
                </Link>
              </li>
            ))}
          </div>
        </div>
        <div>
          <h1 className="text-lg font-semibold text-gray-700">
            Discover & Explore
          </h1>
          <div className="flex flex-col text-gray-600">
            {Footerlinks3.map((items, i) => (
              <li className="list-none  py-0.5">
                <Link
                  key={i}
                  to={items.link}
                  className="text-base my-1 hover:underline"
                >
                  {items.name}
                </Link>
              </li>
            ))}
          </div>
        </div>
        <div>
          <h1 className="text-lg font-semibold text-gray-700">My Account</h1>
          <div className="flex flex-col text-gray-600">
            {Footerlinks4.map((items, i) => (
              <li className="list-none  py-0.5">
                <Link
                  key={i}
                  to={items.link}
                  className="text-base my-1 hover:underline"
                >
                  {items.name}
                </Link>
              </li>
            ))}
          </div>
        </div>

        <div>
          <h1 className="text-lg font-semibold text-gray-700">
            Customer Service
          </h1>
          <div className="flex flex-col text-gray-600">
            {Footerlinks5.map((items, i) => (
              <li className="list-none  py-0.5">
                <Link
                  key={i}
                  to={items.link}
                  className="text-base my-1 hover:underline"
                >
                  {items.name}
                </Link>
              </li>
            ))}
          </div>
        </div>
      </div>
      {/* Download App */}

      <div className="flex px-4 sm:px-6 md:px-8 lg:px-12 flex-col lg:flex-row bg-gray-100">
        <div className="  bg-gray-100 ">
          <h1 className="text-xl font-semibold">Download App</h1>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 py-5">
            <Link
              to="/Apple"
              className="flex items-center gap-2 px-2 sm:px-4 py-1 bg-black text-white rounded-md cursor-pointer w-32 sm:w-auto"
            >
              <BsApple size={20} className="" />
              <div className="flex flex-col text-left">
                <span className="text-[9px] sm:text-[10px]">
                  Download on the
                </span>
                <span className="text-xs sm:text-sm w-auto sm:w-20 font-medium">
                  App Store
                </span>
              </div>
            </Link>

            <Link
              to="/GooglePlay"
              className="flex items-center gap-2 px-2 sm:px-4 py-1 bg-black text-white rounded-md cursor-pointer w-32 sm:w-auto"
            >
              <FaGooglePlay size={20} className="" />
              <div className="flex flex-col text-left">
                <span className="text-[9px] sm:text-[10px]">
                  Available on the
                </span>
                <span className="text-xs sm:text-sm w-auto sm:w-20 font-medium">
                  Google Play
                </span>
              </div>
            </Link>
          </div>
        </div>
        {/* Social Media */}
        <div className="flex flex-col lg:flex-row bg-gray-100">
          <div className="sm:px-1 md:px-1 lg:px-8">
            <h1 className="text-xl font-semibold">Social Media</h1>

            <div className="flex flex-wrap sm:flex-nowrap gap-4 py-5">
              <Link
                to="/Twitter"
                className="flex items-center gap-2 p-2 bg-black text-white rounded-full cursor-pointer"
              >
                <FaTwitter size={20} />
              </Link>

              <Link
                to="/Facebook"
                className="flex items-center gap-2 p-2 bg-black text-white rounded-full cursor-pointer"
              >
                <TfiFacebook size={20} />
              </Link>

              <Link
                to="/Instagram"
                className="flex items-center gap-2 p-2 bg-black text-white rounded-full cursor-pointer"
              >
                <FaInstagramSquare size={20} />
              </Link>

              <Link
                to="/Tiktok"
                className="flex items-center gap-2 p-2 bg-black text-white rounded-full cursor-pointer"
              >
                <FaTiktok size={20} />
              </Link>

              <Link
                to="/Linkedin"
                className="flex items-center gap-2 p-2 bg-black text-white rounded-full cursor-pointer"
              >
                <GrLinkedinOption size={20} />
              </Link>
            </div>
          </div>

          {/* Browse Tags */}
          <div className="  lg:px-8">
            <h1 className="text-lg sm:text-xl  sm:pl-2 font-semibold">
              BrowserTags
            </h1>

            <div className="flex flex-wrap mr-2  items-center gap-1 py-4 sm:gap-1.5 sm:py-5 lg:divide-x divide-gray-300">
              <Link
                to="/"
                className=" px-2 sm:pr-3 text-sm sm:text-base text-gray-700 hover:text-black"
              >
                earbuds
              </Link>
              <Link className="px-2 sm:px-3 text-sm sm:text-base text-gray-700 hover:text-black">
                headphones
              </Link>
              <Link className="px-2 sm:px-3 text-sm sm:text-base text-gray-700 hover:text-black">
                mouse
              </Link>
              <Link className="px-2 sm:px-3 text-sm sm:text-base text-gray-700 hover:text-black">
                laptop
              </Link>
              <Link className="px-2 sm:px-3 text-sm sm:text-base text-gray-700 hover:text-black">
                neckband
              </Link>
              <Link className="px-2 sm:px-3 text-sm sm:text-base text-gray-700 hover:text-black">
                smartwatch
              </Link>
              <Link className="px-2 sm:px-3 text-sm sm:text-base text-gray-700 hover:text-black">
                smartphone
              </Link>
            </div>
          </div>
        </div>
      </div>
      {/* Footer */}
      <div className="flex flex-col md:flex-row bg-black items-center justify-between px-6 md:px-12 py-3">
        <div className="text-base font-normal text-white text-center md:text-left">
          © {new Date().getFullYear()} Apple Store. All Rights Reserved.
        </div>

        <div className="overflow-hidden flex items-center mt-3 md:mt-0">
          <img
            src={visa}
            alt="Visa"
            className="h-16 object-contain scale-125"
          />
        </div>
      </div>
      {/*  */}
    </>
  );
}
export default Footer;
