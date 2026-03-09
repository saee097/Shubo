// import React from "react";
// import { motion } from "framer-motion";

// import { Link } from "react-router-dom";
// // icons
// import { FaArrowRight } from "react-icons/fa6";
// // user like images
// import student from "../images/student.png";
// import girl from "../images/girl.png";
// import woman from "../images/woman.png";
// import bussinessman from "../images/bussinessman.png";
// import boy from "../images/boy.png";
// import play from "../images/play.png";
// // Home iphone images
// import mainiphone from "../images/mainiphone.png";
// import Riphonecard1 from "../images/R-iphone-card1.png";
// import Riphonecard2 from "../images/R-iphone-card2.png";

// function Home() {
//   return (
//     <>
//       <section>
//         <div className="flex justify-between items-start p-12">
//           {/* left side  */}
//           <div className="flex flex-col space-y-4">
//             <span className="flex items-center px-4 py-1.5 self-start border border-gray-300 rounded-full text-sm font-medium text-gray-700">
//               <span className="w-2.5 h-2.5 mr-1 bg-green-300 rounded-full "></span>
//               Modern Tools
//             </span>

//             <h1 className="text-6xl font-bold text-gray-900 leading-tight">
//               Explore Our
//               <span className="flex items-center gap-2">
//                 Modern
//                 <div className="flex pt-2">
//                   <div className="w-12 h-12 flex items-center justify-center bg-green-300 rounded-full overflow-hidden border-2 border-white">
//                     <img
//                       src={student}
//                       alt="Fimg"
//                       className="w-full h-full object-cover"
//                     />
//                   </div>

//                   <div className="w-12 h-12 flex items-center justify-center bg-blue-300 rounded-full overflow-hidden border-2 border-white -ml-3 z-10">
//                     <img
//                       src={girl}
//                       alt="Fimg"
//                       className="w-full h-full object-cover"
//                     />
//                   </div>

//                   <div className="w-12 h-12 flex items-center justify-center bg-blue-300 rounded-full overflow-hidden border-2 border-white -ml-3 z-10">
//                     <img
//                       src={woman}
//                       alt="woman.png"
//                       className="w-full h-full object-cover"
//                     />
//                   </div>
//                 </div>
//               </span>
//               <span className="block m-0 p-0 leading-none  ">Collections.</span>
//             </h1>

//             <div className="flex gap-8">
//               <Link
//                 to="/"
//                 className="flex pt-2 items-center px-5 py-2 rounded-sm bg-gray-200 w-fit"
//               >
//                 <div className="w-10 h-10 flex items-center justify-center bg-green-300 rounded-full overflow-hidden">
//                   <img
//                     src={bussinessman}
//                     alt="bussiness-man.png"
//                     className="w-full h-full object-cover"
//                   />
//                 </div>

//                 <div className="w-10 h-10 flex items-center justify-center bg-blue-700 rounded-full overflow-hidden -ml-1 z-10">
//                   <img
//                     src={boy}
//                     alt="boy.png"
//                     className="w-full h-full object-cover"
//                   />
//                 </div>

//                 <div className="w-10 h-10 flex items-center justify-center bg-black/80 rounded-full overflow-hidden -ml-1 z-10">
//                   <img
//                     src={play}
//                     alt="play.png"
//                     className="w-full h-full bg-white object-cover"
//                   />
//                 </div>

//                 <p className="pl-4 font-semibold text-gray-800 leading-tight text-sm">
//                   Check <br />
//                   Reviews
//                 </p>
//               </Link>

//               <div>
//                 <h1 className="flex pb-2 text-3xl text-gray-800 items-center font-medium">
//                   4.9/5
//                   <span className="text-amber-500 text-lg pl-2.5">★</span>
//                   <span className="text-base pl-1 font-medium">
//                     48,921(Reviews)
//                   </span>
//                 </h1>

//                 <p>
//                   Discover our TrustScore & <br /> Customer Reviews
//                 </p>
//               </div>
//             </div>
//           </div>

//           {/* lleft side  */}
//           <div className="flex ml-10 relative">
//             <motion.div
//               initial={{ opacity: 0, x: -100 }}
//               animate={{ opacity: 2, x: 0 }}
//               transition={{ duration: 2, ease: "easeOut" }}
//               className="absolute top-2.5 -left-22.5 flex items-center bg-white border rounded-full border-gray-300 shadow-sm"
//             >
//               <img
//                 src={Riphonecard1}
//                 alt="card-left-top.png"
//                 className="w-10 h-10 flex ml-1 items-center justify-center rounded-full bg-gray-100 shadow-sm"
//               />
//               <p className="font-normal px-4 py-1 text-sm">
//                 The latest <br />
//                 version for you
//               </p>
//             </motion.div>

//             <div className="flex ml-10">
//               <div className="w-48 h-96 rounded-full bg-gradient-to-b from-blue-300 to-blue-600 flex items-center">
//                 <img
//                   src={mainiphone}
//                   alt="mainiphone.png"
//                   className="object-contain relative left-[-40px] top-5 scale-150"
//                 />
//               </div>

//               {/* right side */}
//               <div className="flex-col flex text-base pl-8 items-center font-medium justify-center">
//                 <motion.div
//                   initial={{ opacity: 0, x: 100 }}
//                   animate={{ opacity: 2, x: 0 }}
//                   transition={{ duration: 2, ease: "easeOut" }}
//                   className="flex items-center bg-white border -ml-32 mb-6 rounded-full border-gray-300 shadow-sm"
//                 >
//                   <img
//                     src={Riphonecard1}
//                     alt="Riphonecard2.png"
//                     className="w-10 h-10 flex ml-1 items-center justify-center rounded-full bg-gray-100 shadow-sm"
//                   />
//                   <p className="font-normal px-4 py-1 text-sm">
//                     Experience future
//                     <br /> in your hands
//                   </p>
//                 </motion.div>
//                 <h1 className="pt-8 ">
//                   Trusted by the most <br /> annovative companies <br />
//                   worldwide
//                 </h1>
//                 <p className="flex pr-8 items-center gap-2 font-medium cursor-pointer group mt-2">
//                   <Link className="group-hover:text-[#AE4343] underline transition-all duration-300">
//                     Talk to sales
//                   </Link>
//                   <span className="w-6 h-6 flex items-center justify-center rounded-full bg-gray-100 shadow-sm">
//                     <FaArrowRight className="text-black/80 group-hover:translate-x-0.5 transition" />
//                   </span>
//                 </p>

//                 <motion.div
//                   initial={{ opacity: 0, x: 100 }}
//                   animate={{ opacity: 2, x: 0 }}
//                   transition={{ duration: 2, ease: "easeOut" }}
//                   className="flex items-center bg-white border -ml-24 mt-20 rounded-full border-gray-300 shadow-sm"
//                 >
//                   <img
//                     src={Riphonecard2}
//                     alt="Riphonecard1.jpg"
//                     className="w-10 h-10 flex ml-1 items-center justify-center rounded-full bg-gray-100 shadow-sm"
//                   />

//                   <p className="font-normal px-4 py-1 text-sm">
//                     Power that moves
//                     <br /> with you
//                   </p>
//                 </motion.div>
//                 {/*  */}
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>
//     </>
//   );
// }

// export default Home;
import { useState } from "react";
import { motion } from "framer-motion";
import { Homecards, Homecards1 } from "../data/Product";
import { Link } from "react-router-dom";
// icons
import { FaArrowRight } from "react-icons/fa6";
import { GoArrowRight } from "react-icons/go";
import { GoArrowLeft } from "react-icons/go";
import { BsSendFill } from "react-icons/bs";

// user like images
import student from "../images/student.png";
import girl from "../images/girl.png";
import woman from "../images/woman.png";
import bussinessman from "../images/bussinessman.png";
import boy from "../images/boy.png";
import play from "../images/play.png";
import shipping from "../images/shipping.png";
import gift from "../images/gift.png";
import affordable from "../images/affordable.png";
import support from "../images/support.png";
// Home iphone images
import mainiphone from "../images/mainiphone.png";
import c from "../images/c.jpg";
import d from "../images/d.jpg";
import Riphonecard1 from "../images/R-iphone-card1.png";
import Riphonecard2 from "../images/R-iphone-card2.png";

function Home() {
  //
  const [startIndex, setStartIndex] = useState(0);
  const visibleItems = 4;
  const step = 2;

  const handleRight = () => {
    if (startIndex + visibleItems < Homecards1.length) {
      setStartIndex(startIndex + step);
    }
  };

  const handleLeft = () => {
    if (startIndex > 0) {
      setStartIndex(startIndex - step);
    }
  };

  //
  return (
    <>
      {/* <section>
        <div className="flex flex-col lg:flex-row justify-between items-center lg:items-start p-6 sm:p-8 md:p-10 lg:p-12 gap-10">
          {/* left side  */}
      {/* <div className="flex flex-col space-y-4 ">
            <span
              className="
    inline-flex items-center justify-center
    gap-2
    px-3 py-1 sm:px-4 sm:py-2 lg:px-5
    w-auto sm:w-fit
    text-center
    rounded-full border border-gray-200
    
    text-base sm:text-sm lg:text-base
    font-medium text-gray-700
   
  "
            >
              <span className="w-2.5 h-2.5 rounded-full bg-green-400 animate-pulse shrink-0"></span>

              <span className="whitespace-nowrap">Modern Tools</span>
            </span>

           
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
              Explore Our
              <span className="flex items-center gap-2 ">
                Modern
                <div className="flex pb-2 sm:pt-1 lg:pt-1.5">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 md:w-11 md:h-11 lg:w-12 lg:h-12 flex items-center justify-center bg-green-300 rounded-full overflow-hidden border-2 border-white">
                    <img
                      src={student}
                      alt="Fimg"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="w-9 h-9 sm:w-10 sm:h-10 md:w-11 md:h-11 lg:w-12 lg:h-12 flex items-center justify-center bg-blue-300 rounded-full overflow-hidden border-2 border-white -ml-3 z-10">
                    <img
                      src={girl}
                      alt="Fimg"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="w-9 h-9 sm:w-10 sm:h-10 md:w-11 md:h-11 lg:w-12 lg:h-12 flex items-center justify-center bg-blue-300 rounded-full overflow-hidden border-2 border-white -ml-3 z-10">
                    <img
                      src={woman}
                      alt="woman.png"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </span>
              <span className="block m-0 p-0 leading-none">Collections.</span>
            </h1>

            <div className="flex flex-col sm:flex-row gap-6 sm:gap-8 items-center lg:items-start">
              <Link
                to="/"
                className="flex pt-2 items-center px-5 py-2 rounded-sm bg-gray-200 w-fit"
              >
                <div className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center bg-green-300 rounded-full overflow-hidden">
                  <img
                    src={bussinessman}
                    alt="bussiness-man.png"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center bg-blue-700 rounded-full overflow-hidden -ml-1 z-10">
                  <img
                    src={boy}
                    alt="boy.png"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center bg-black/80 rounded-full overflow-hidden -ml-1 z-10">
                  <img
                    src={play}
                    alt="play.png"
                    className="w-full h-full bg-white object-cover"
                  />
                </div>

                <p className="pl-4 font-semibold text-gray-800 leading-tight text-sm">
                  Check <br /> Reviews
                </p>
              </Link>

              <div className="text-center mr-4 -mt-1.5 sm:text-left">
                <h1 className="flex justify-center  text-xl sm:text-2xl md:text-3xl text-gray-800 items-center font-medium">
                  4.9/5
                  <span className="text-amber-500 text-lg pl-2.5">★</span>
                  <span className="text-sm sm:text-base pl-1 font-medium">
                    48,921(Reviews)
                  </span>
                </h1>

                <p className="text-sm text-start sm:text-[15px]">
                  Discover our TrustScore & <br /> Customer Reviews
                </p>
              </div>
            </div>
          </div>

          {/* right side */}
      {/* <div className="flex flex-col items-center lg:flex-row lg:ml-10 relative">
            <motion.div
              initial={{ opacity: 0, x: -100 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 2, ease: "easeOut" }}
              className="absolute top-0 sm:top-2 left-0 lg:-left-22.5 flex items-center bg-white border rounded-full border-gray-300 shadow-sm scale-90 sm:scale-95 lg:scale-100"
            >
              <img
                src={Riphonecard1}
                alt="card-left-top.png"
                className="w-10 h-10 flex ml-1 items-center justify-center rounded-full bg-gray-100 shadow-sm"
              />
              <p className="font-normal px-4 py-1 text-sm">
                The latest <br /> version for you
              </p>
            </motion.div>

            <div className="flex flex-col lg:flex-row items-center lg:ml-10">
              <div className="w-40 sm:w-44 md:w-48 h-80 sm:h-88 md:h-96 rounded-full bg-gradient-to-b from-blue-300 to-blue-600 flex items-center justify-center">
                <img
                  src={mainiphone}
                  alt="mainiphone.png"
                  className="object-contain relative lg:left-[-40px] top-3 lg:top-5 scale-125 lg:scale-150"
                />
              </div>

              <div className="flex-col flex text-base lg:pl-8 items-center lg:items-start font-medium justify-center mt-6 lg:mt-0 text-center lg:text-left">
                <motion.div
                  initial={{ opacity: 0, x: 100 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 2, ease: "easeOut" }}
                  className="flex items-center bg-white border lg:-ml-32 mb-6 rounded-full border-gray-300 shadow-sm scale-90 sm:scale-95 lg:scale-100"
                >
                  <img
                    src={Riphonecard1}
                    alt="Riphonecard2.png"
                    className="w-10 h-10 flex ml-1 items-center justify-center rounded-full bg-gray-100 shadow-sm"
                  />
                  <p className="font-normal px-4 py-1 text-sm">
                    Experience future <br /> in your hands
                  </p>
                </motion.div>

                <h1 className="pt-6 lg:pt-8">
                  Trusted by the most <br /> annovative companies <br />{" "}
                  worldwide
                </h1>

                <p className="flex pr-0 lg:pr-8 items-center gap-2 font-medium cursor-pointer group mt-2">
                  <Link className="group-hover:text-[#AE4343] underline transition-all duration-300">
                    Talk to sales
                  </Link>
                  <span className="w-6 h-6 flex items-center justify-center rounded-full bg-gray-100 shadow-sm">
                    <FaArrowRight className="text-black/80 group-hover:translate-x-0.5 transition" />
                  </span>
                </p>

                <motion.div
                  initial={{ opacity: 0, x: 100 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 2, ease: "easeOut" }}
                  className="flex items-center bg-white border lg:-ml-24 mt-10 lg:mt-20 rounded-full border-gray-300 shadow-sm scale-90 sm:scale-95 lg:scale-100"
                >
                  <img
                    src={Riphonecard2}
                    alt="Riphonecard1.jpg"
                    className="w-10 h-10 flex ml-1 items-center justify-center rounded-full bg-gray-100 shadow-sm"
                  />
                  <p className="font-normal px-4 py-1 text-sm">
                    Power that moves <br /> with you
                  </p>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </section> */}
      <section className="w-full overflow-hidden">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-start p-6 sm:p-8 md:p-10 lg:p-12 gap-10">
          {/* left side  */}
          <div className="flex flex-col space-y-4 w-full md:w-1/2 items-center md:items-start">
            <span
              className="
          inline-flex items-center justify-center
          gap-2
          px-3 py-1 sm:px-4 sm:py-2 lg:px-5
          w-auto sm:w-fit
          text-center
          rounded-full border border-gray-200
          text-sm sm:text-sm lg:text-base
          font-medium text-gray-700
        "
            >
              <span className="w-2.5 h-2.5 rounded-full bg-green-400 animate-pulse shrink-0"></span>
              <span className="whitespace-nowrap">Modern Tools</span>
            </span>

            <h1 className="text-3xl sm:text-4xl md:text-4xl lg:text-6xl font-bold text-gray-900 leading-tight text-center md:text-left">
              Explore Our
              <span className="flex items-center justify-center md:justify-start gap-2 flex-wrap">
                Modern
                <div className="flex pb-2 sm:pt-1 lg:pt-1.5 justify-center md:justify-start">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 md:w-10 md:h-10 lg:w-12 lg:h-12 flex items-center justify-center bg-green-300 rounded-full overflow-hidden border-2 border-white">
                    <img
                      src={student}
                      alt="Fimg"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="w-9 h-9 sm:w-10 sm:h-10 md:w-10 md:h-10 lg:w-12 lg:h-12 flex items-center justify-center bg-blue-300 rounded-full overflow-hidden border-2 border-white -ml-3 z-10">
                    <img
                      src={girl}
                      alt="Fimg"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="w-9 h-9 sm:w-10 sm:h-10 md:w-10 md:h-10 lg:w-12 lg:h-12 flex items-center justify-center bg-blue-300 rounded-full overflow-hidden border-2 border-white -ml-3 z-10">
                    <img
                      src={woman}
                      alt="woman.png"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </span>
              <span className="block m-0 p-0 leading-none">Collections.</span>
            </h1>

            <div className="flex flex-col sm:flex-row gap-6 sm:gap-8 items-center md:items-start">
              <Link
                to="/"
                className="flex pt-2 items-center px-5 py-2 rounded-sm bg-gray-200 w-fit"
              >
                <div className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center bg-green-300 rounded-full overflow-hidden">
                  <img
                    src={bussinessman}
                    alt="bussiness-man.png"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center bg-blue-700 rounded-full overflow-hidden -ml-1 z-10">
                  <img
                    src={boy}
                    alt="boy.png"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center bg-black/80 rounded-full overflow-hidden -ml-1 z-10">
                  <img
                    src={play}
                    alt="play.png"
                    className="w-full h-full bg-white object-cover"
                  />
                </div>

                <p className="pl-4 font-semibold text-gray-800 leading-tight text-sm text-left">
                  Check <br /> Reviews
                </p>
              </Link>

              <div className="text-center sm:text-left">
                <h1 className="flex justify-center sm:justify-start text-xl sm:text-2xl md:text-2xl lg:text-3xl text-gray-800 items-center font-medium">
                  4.9/5
                  <span className="text-amber-500 text-lg pl-2.5">★</span>
                  <span className="text-sm sm:text-base pl-1 font-medium">
                    48,921(Reviews)
                  </span>
                </h1>

                <p className="text-sm text-center sm:text-left sm:text-[15px]">
                  Discover our TrustScore & <br /> Customer Reviews
                </p>
              </div>
            </div>
          </div>

          {/* right side */}
          <div className="flex flex-col md:flex-row items-center justify-center md:w-1/2 relative mt-10 md:mt-0 w-full">
            <motion.div
              initial={{ opacity: 0, x: -100 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 2, ease: "easeOut" }}
              className="
          absolute
          top-0 sm:top-2
          left-1/2 -translate-x-1/2
          md:left-0 md:translate-x-0
          flex items-center
          bg-white border rounded-full border-gray-300 shadow-sm
          scale-90 sm:scale-95 lg:scale-100
        "
            >
              <img
                src={Riphonecard1}
                alt="card-left-top.png"
                className="w-10 h-10 ml-1 rounded-full bg-gray-100 shadow-sm"
              />

              <p className="font-normal px-4 py-1 text-sm">
                The latest <br /> version for you
              </p>
            </motion.div>

            <div className="flex flex-col md:flex-row items-center md:ml-10">
              <div className="w-40 sm:w-44 md:w-44 lg:w-48 h-80 sm:h-88 md:h-88 lg:h-96 rounded-full bg-gradient-to-b from-blue-300 to-blue-600 flex items-center justify-center">
                <img
                  src={mainiphone}
                  alt="mainiphone.png"
                  className="
              object-contain
              relative
              top-3 md:top-5
              scale-110 sm:scale-125 md:scale-125 lg:scale-150
              md:left-[-20px] lg:left-[-40px]
            "
                />
              </div>

              <div className="flex-col flex text-base md:pl-8 items-center md:items-start font-medium justify-center mt-6 md:mt-0 text-center md:text-left">
                <motion.div
                  initial={{ opacity: 0, x: 100 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 2, ease: "easeOut" }}
                  className="
              flex items-center
              bg-white border
              md:-ml-10 lg:-ml-20
              mb-6 rounded-full
              border-gray-300 shadow-sm
              scale-90 sm:scale-95 lg:scale-100
            "
                >
                  <img
                    src={Riphonecard1}
                    alt="Riphonecard2.png"
                    className="w-10 h-10 ml-1 rounded-full bg-gray-100 shadow-sm"
                  />

                  <p className="font-normal px-4 py-1 text-sm">
                    Experience future <br /> in your hands
                  </p>
                </motion.div>

                <h1 className="pt-6 md:pt-8">
                  Trusted by the most <br />
                  annovative companies <br />
                  worldwide
                </h1>

                <p className="flex items-center gap-2 font-medium cursor-pointer group mt-2 justify-center md:justify-start">
                  <Link className="group-hover:text-[#AE4343] underline transition-all duration-300">
                    Talk to sales
                  </Link>

                  <span className="w-6 h-6 flex items-center justify-center rounded-full bg-gray-100 shadow-sm">
                    <FaArrowRight className="text-black/80 group-hover:translate-x-0.5 transition" />
                  </span>
                </p>

                <motion.div
                  initial={{ opacity: 0, x: 100 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 2, ease: "easeOut" }}
                  className="
              flex items-center
              bg-white border
              md:-ml-8 lg:-ml-16
              mt-10 md:mt-16 lg:mt-20
              rounded-full border-gray-300 shadow-sm
              scale-90 sm:scale-95 lg:scale-100
            "
                >
                  <img
                    src={Riphonecard2}
                    alt="Riphonecard1.jpg"
                    className="w-10 h-10 ml-1 rounded-full bg-gray-100 shadow-sm"
                  />

                  <p className="font-normal px-4 py-1 text-sm">
                    Power that moves <br /> with you
                  </p>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* secound section */}
      <section className="px-3 sm:px-5">
        <div className="flex  sm:flex-row pb-2 justify-between items-start sm:items-center text-base text-gray-700 font-medium">
          <h1>Featured Categories</h1>
          <Link to="/" className="text-[14px]  sm:mt-0">
            View All Collection
          </Link>
        </div>

        <div className="border-b border-gray-300"></div>

        <div className="py-8">
          <div className="flex gap-4 overflow-x-auto md:grid md:grid-cols-2 lg:grid-cols-3  md:gap-6 md:overflow-visible scrollbar-hide">
            {Homecards.map((items) => (
              <div
                key={items.id}
                className="min-w-[260px] md:min-w-0  h-32 bg-gray-100 flex items-center justify-between px-3 sm:px-4 lg:px-6"
              >
                <div className="">
                  <img
                    src={items.image}
                    alt={items.image}
                    className="w-36 sm:w-40 md:w-42 h-36 sm:h-40 md:h-42 object-contain scale-110 sm:scale-120 md:scale-130"
                  />
                </div>
                <div className="flex flex-col pl-6 sm:pl-8 md:pl-10 lg:pl-10">
                  <p className="text-sm sm:text-base text-gray-600">
                    {items.category}
                  </p>

                  <h3 className="font-semibold text-sm sm:text-base md:text-lg">
                    {items.title}
                  </h3>

                  <p className="text-[14px] sm:text-sm md:text-[14px] font-semibold text-gray-600">
                    {items.price}
                    <span className="text-gray-400 line-through pl-1">
                      {items.cprice}
                    </span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* ///others section */}
      {/* <section className="bg-gray-100 my-6">
        <div
          className="flex overflow-x-auto gap-12 py-12 items-center px-6 
               md:grid md:grid-cols-2 
               lg:flex lg:flex-wrap scroll-container"
        >
          <div className="flex items-center gap-3 min-w-[260px] md:min-w-0 scroll-item">
            <img src={shipping} alt="shipping.png" className="w-18 h-18" />
            <div>
              <h1 className="text-2xl font-semibold">Free Shipping</h1>
              <p className="text-gray-500 text-sm">
                Free shipping for order above $150
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 min-w-[260px] md:min-w-0 scroll-item">
            <img src={affordable} alt="affordable.png" className="w-18 h-18" />
            <div>
              <h1 className="text-2xl font-semibold">Affordable Price</h1>
              <p className="text-gray-500 text-sm">
                Experience quality without breaking
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 min-w-[260px] md:min-w-0 scroll-item">
            <img src={gift} alt="gift.svg" className="w-18 h-18" />
            <div>
              <h1 className="text-2xl font-semibold">Free Gifts</h1>
              <p className="text-gray-500 text-sm">
                Enjoy complimentary surprises!
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 min-w-[260px] md:min-w-0 scroll-item">
            <img src={support} alt="support.png" className="w-18 h-18" />
            <div>
              <h1 className="text-2xl font-semibold">24/7 Support</h1>
              <p className="text-gray-500 text-sm">
                24 Hours a Day, 7 Days a Week
              </p>
            </div>
          </div>
        </div>
      </section> */}
      <section className="bg-gray-100 my-6 overflow-hidden">
        <div
          className="
      flex items-center gap-12 py-12 px-6
      scroll-container

      overflow-hidden
      whitespace-nowrap

      md:grid md:grid-cols-2 md:gap-10 md:whitespace-normal md:overflow-visible md:animate-none

      lg:flex lg:flex-nowrap lg:justify-between lg:whitespace-normal lg:overflow-visible
    "
        >
          {/* item */}
          <div className="flex items-center gap-3 min-w-[260px] md:min-w-0 scroll-item">
            <img
              src={shipping}
              alt="shipping.png"
              className="w-16 h-16 object-contain"
            />
            <div>
              <h1 className="text-xl lg:text-2xl font-semibold">
                Free Shipping
              </h1>
              <p className="text-gray-500 text-sm">
                Free shipping for order above $150
              </p>
            </div>
          </div>

          {/* duplicate for seamless scroll */}
          <div className="flex items-center gap-3 min-w-[260px] md:min-w-0 scroll-item">
            <img
              src={affordable}
              alt="affordable.png"
              className="w-16 h-16 object-contain"
            />
            <div>
              <h1 className="text-xl lg:text-2xl font-semibold">
                Affordable Price
              </h1>
              <p className="text-gray-500 text-sm">
                Experience quality without breaking
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 min-w-[260px] md:min-w-0 scroll-item">
            <img
              src={gift}
              alt="gift.svg"
              className="w-16 h-16 object-contain"
            />
            <div>
              <h1 className="text-xl lg:text-2xl font-semibold">Free Gifts</h1>
              <p className="text-gray-500 text-sm">
                Enjoy complimentary surprises!
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 min-w-[260px] md:min-w-0 scroll-item">
            <img
              src={support}
              alt="support.png"
              className="w-16 h-16 object-contain"
            />
            <div>
              <h1 className="text-xl lg:text-2xl font-semibold">
                24/7 Support
              </h1>
              <p className="text-gray-500 text-sm">
                24 Hours a Day, 7 Days a Week
              </p>
            </div>
          </div>

          {/* duplicate items for infinite scroll (mobile only effect) */}
          <div className="flex items-center gap-3 min-w-[260px] md:hidden scroll-item">
            <img
              src={shipping}
              alt="shipping.png"
              className="w-16 h-16 object-contain"
            />
            <div>
              <h1 className="text-xl font-semibold">Free Shipping</h1>
              <p className="text-gray-500 text-sm">
                Free shipping for order above $150
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 min-w-[260px] md:hidden scroll-item">
            <img
              src={affordable}
              alt="affordable.png"
              className="w-16 h-16 object-contain"
            />
            <div>
              <h1 className="text-xl font-semibold">Affordable Price</h1>
              <p className="text-gray-500 text-sm">
                Experience quality without breaking
              </p>
            </div>
          </div>
        </div>

        {/* animation */}
        <style jsx>{`
          @media (max-width: 767px) {
            .scroll-container {
              width: max-content;
              animation: scroll-left 18s linear infinite;
            }

            .scroll-item {
              flex: 0 0 auto;
            }

            @keyframes scroll-left {
              0% {
                transform: translateX(0);
              }
              100% {
                transform: translateX(-50%);
              }
            }
          }
        `}</style>
      </section>
      {/* <section className="bg-gray-100 my-6">
        <div
          className="flex overflow-x-auto  gap-12 py-12 items-center px-6 
                  md:grid md:grid-cols-2 
                  lg:flex lg:flex-wrap   "
        >
          <div className="flex items-center gap-3 min-w-[260px] md:min-w-0">
            <img src={shipping} alt="shipping.png" className="w-18 h-18" />
            <div>
              <h1 className="text-2xl font-semibold">Free Shipping</h1>
              <p className="text-gray-500 text-sm">
                Free shipping for order above $150
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 min-w-[260px] md:min-w-0">
            <img src={affordable} alt="affordable.png" className="w-18 h-18" />
            <div>
              <h1 className="text-2xl font-semibold">Affordable Price</h1>
              <p className="text-gray-500 text-sm">
                Experience quality without breaking
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 min-w-[260px] md:min-w-0">
            <img src={gift} alt="gift.svg" className="w-18 h-18" />
            <div>
              <h1 className="text-2xl font-semibold">Free Gifts</h1>
              <p className="text-gray-500 text-sm">
                Enjoy complimentary surprises!
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 min-w-[260px] md:min-w-0">
            <img src={support} alt="support.png" className="w-18 h-18" />
            <div>
              <h1 className="text-2xl font-semibold">24/7 Support</h1>
              <p className="text-gray-500 text-sm">
                24 Hours a Day, 7 Days a Week
              </p>
            </div>
          </div>
        </div>
      </section> */}

      {/* next section */}

      <section className="w-full px-4 py-10 my-6">
        <div className="flex flex-col md:flex-row gap-6">
          <div className="flex-1 border border-gray-300 bg-gray-400 rounded-xl relative overflow-hidden">
            <Link to="/watches">
              <img
                src={c}
                alt="iPhone"
                className="w-full h-64 sm:h-80 md:h-96 object-cover rotate-12"
              />
            </Link>
          </div>

          <div className="flex-1 border border-gray-300 bg-gray-400 rounded-xl relative overflow-hidden">
            <Link to="/electronics">
              <img
                src={d}
                alt="iPhone"
                className="w-full h-64 sm:h-80 md:h-96 object-cover"
              />
            </Link>
          </div>
        </div>
      </section>
      {/* Next 3rd Section */}
      <section className="pb-8">
        <div className="border-b border-gray-300 mx-4 mb-5"></div>

        <div className="px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {Homecards1.slice(startIndex, startIndex + visibleItems).map(
              (items) => (
                <div key={items.id} className="flex flex-col w-full">
                  <img
                    src={items.image}
                    alt={items.name}
                    title={items.title}
                    className="w-full h-64 object-cover"
                  />

                  <div className="py-2">
                    <p className="text-base text-gray-500 mb-1">{items.name}</p>

                    <h1 className="text-lg font-semibold text-gray-900 mb-2">
                      {items.title}
                    </h1>

                    <p className="text-sm text-gray-600 mb-3">
                      {items.subtitle}
                    </p>

                    <Link className="px-3 py-2 text-white bg-black rounded-md cursor-pointer">
                      Read More
                    </Link>
                  </div>
                </div>
              ),
            )}
          </div>

          <div className="flex gap-6 justify-center  py-6">
            <button
              onClick={handleLeft}
              disabled={startIndex === 0}
              className={`${
                startIndex === 0
                  ? "opacity-50 cursor-not-allowed"
                  : "hover:bg-gray-200 transition-all duration-300 cursor-pointer"
              } p-2 rounded-full transition-colors`}
            >
              <GoArrowLeft size={25} />
            </button>

            <button
              onClick={handleRight}
              disabled={startIndex + visibleItems >= Homecards1.length}
              className={`${
                startIndex + visibleItems >= Homecards1.length
                  ? "opacity-50 cursor-not-allowed"
                  : "hover:bg-gray-200 transition-all duration-300 cursor-pointer"
              } p-2 rounded-full transition-colors`}
            >
              <GoArrowRight size={25} />
            </button>
          </div>
        </div>
      </section>

      {/* 4th Section */}
      <section>
        <div className="bg-black text-white py-6 px-4 sm:px-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="max-w-lg">
              <h1 className="text-lg sm:text-xl">
                Subscribe Newsletter and
                <span className="block sm:inline text-xl sm:text-2xl font-semibold sm:ml-2">
                  get -20% Off
                </span>
              </h1>

              <p className="text-sm sm:text-base mt-2">
                Subscribe to our newsletter now and stay updated for exclusive
                offers
              </p>
            </div>

            <div className="relative w-full sm:w-96 lg:w-80">
              <input
                type="text"
                placeholder="Enter Your Email"
                className="w-full border border-gray-500 px-4 pr-12 py-2 rounded-lg my-3 outline-none text-sm sm:text-base"
              />

              <button className="absolute top-1/2 right-0.5 -translate-y-1/2 w-12 bg-gray-600 hover:bg-[#AE4343] py-2 px-3 rounded-r-lg cursor-pointer items-center transition-all duration-300">
                <BsSendFill size={20} className="text-white sm:w-6 sm:h-6" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/*  */}
    </>
  );
}

export default Home;
