import { Link } from "react-router-dom";
import { Navlinks } from "../Header/Navlinks.js";
import Topbar from "./Topbar.jsx";
import Downbar from "./Downbar.jsx";
function Header() {
  return (
    <div className="w-full overflow-x-hidden">
      <Topbar />
      <nav className="hidden lg:flex px-4 sm:px-8 md:px-12 lg:px-16 flex-wrap justify-center sm:justify-between items-center gap-y-2 gap-x-4 text-sm sm:text-base font-semibold uppercase">
        {Navlinks.map((items, index) => {
          return (
            <Link
              key={index}
              className="text-gray-600 hover:text-gray-500 transition-all duration-300 whitespace-nowrap"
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
