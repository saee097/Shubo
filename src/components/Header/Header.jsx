import React from "react";
import { Link } from "react-router-dom";
import { Navlinks } from "../data/Product.js";
import Topbar from "./Topbar.jsx";
import Downbar from "./Downbar.jsx";
function Header() {
  return (
    <div className="">
      <Topbar />
      <nav className="px-16 flex  justify-between text-base font-semibold uppercase">
        {Navlinks.map((items) => {
          return (
            <Link
              className="text-gray-600 hover:text-gray-500 transition-all duration-300"
              to={items.link}
              title={items.title}
            >
              {items.link}
            </Link>
          );
        })}
      </nav>
      <Downbar />
    </div>
  );
}

export default Header;
