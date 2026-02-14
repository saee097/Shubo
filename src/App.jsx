import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
// header & footer
import Header from "./components/Header/Header.jsx";
import Footer from "./components/Footer/Footer.jsx";

// login & register
import Login from "./components/Login.jsx";
import Signup from "./components/Signup.jsx";

// All pages
import Home from "./components/pages/Home.jsx";
import Store from "./components/pages/Store.jsx";
import Mac from "./components/pages/Mac.jsx";
import Ipad from "./components/pages/Ipad.jsx";
import Iphone from "./components/pages/Iphone.jsx";
import Watches from "./components/pages/Watches.jsx";
import Airpods from "./components/pages/Airpods.jsx";
import Tvhome from "./components/pages/Tvhome.jsx";
import Entertainment from "./components/pages/Entertainment.jsx";
import Accessories from "./components/pages/Accessories.jsx";

const hidenHeaderFooterRoutes = ["/login", "/signup"];
function AppLayout({ children }) {
  const location = useLocation();
  const hideHeaderFooter = hidenHeaderFooterRoutes.includes(location.pathname);
  return (
    <>
      {!hideHeaderFooter && <Header />}
      <main>{children}</main>
      {!hideHeaderFooter && <Footer />}
    </>
  );
}

function App() {
  return (
    <>
      <BrowserRouter>
        <AppLayout>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/" element={<Home />} />
            <Route path="/store" element={<Store />} />
            <Route path="/mac" element={<Mac />} />
            <Route path="/ipad" element={<Ipad />} />
            <Route path="/iphone" element={<Iphone />} />
            <Route path="/watches" element={<Watches />} />
            <Route path="/airpods" element={<Airpods />} />
            <Route path="/Tv-&-home" element={<Tvhome />} />
            <Route path="/entertainment" element={<Entertainment />} />
            <Route path="/accessories" element={<Accessories />} />
          </Routes>
        </AppLayout>
      </BrowserRouter>
    </>
  );
}

export default App;
