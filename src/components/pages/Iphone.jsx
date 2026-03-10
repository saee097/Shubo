// import React from "react";
// import { Products } from "../data/Product";

// function Iphone() {
//   return (
//     <div className="min-h-screen bg-gray-50 px-4 sm:px-6 lg:px-12 py-5">
//       {/* Header */}
//       <div className="mb-6 text-left">
//         <h1 className="text-lg sm:text-xl font-semibold text-gray-900">
//           iPhone 17 Pro Collection
//         </h1>
//       </div>

//       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
//         {Products.map((items) => (
//           <div className="overflow-hidden cursor-pointer group ">
//             <div className="relative ">
//               <img
//                 title={items.title}
//                 src={items.image}
//                 alt={items.name}
//                 loading="lazy"
//                 className="w-full aspect-[4/5] object-cover bg-gray-200 transition-transform duration-300 "
//               />
//             </div>

//             {/* Product Info */}
//             <div className="py-1.5">
//               <h2 className="text-lg sm:text-base font-semibold text-gray-800 group-hover:text-[#AE4343] group-hover:underline transition-all">
//                 {items.name}
//               </h2>

//               <p className="text-gray-500 text-sm sm:text-base">
//                 {items.categary}
//               </p>

//               <p className=" flex items-center text-yellow-500 text-lg sm:text-lg">
//                 {items.rating}
//                 <span className="text-[12px] px-1 text-gray-400">
//                   {items.reviews}
//                 </span>
//               </p>

//               <div className=" flex items-center gap-1.5">
//                 <span className="text-[#AE4343] font-medium text-sm sm:text-base">
//                   {items.price}
//                 </span>
//                 <span className="text-gray-400 line-through text-sm sm:text-sm">
//                   {items.cprice}
//                 </span>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// export default Iphone;
import React from "react";
import { Products } from "../data/Product";
import { useNavigate } from "react-router-dom";

function Iphone() {

  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50 px-4 sm:px-6 lg:px-12 py-5">
      
      {/* Header */}
      <div className="mb-6 text-left">
        <h1 className="text-lg sm:text-xl font-semibold text-gray-900">
          iPhone 17 Pro Collection
        </h1>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

        {Products.map((items) => (

          <div
            key={items.id}
            onClick={() => navigate(`/product/${items.id}`)}
            className="overflow-hidden cursor-pointer group"
          >

            <div className="relative">
              <img
                title={items.title}
                src={items.image}
                alt={items.name}
                loading="lazy"
                className="w-full aspect-[4/5] object-cover bg-gray-200 transition-transform duration-300"
              />
            </div>

            {/* Product Info */}
            <div className="py-1.5">

              <h2 className="text-lg sm:text-base font-semibold text-gray-800 group-hover:text-[#AE4343] group-hover:underline transition-all">
                {items.name}
              </h2>

              <p className="text-gray-500 text-sm sm:text-base">
                {items.categary}
              </p>

              <p className="flex items-center text-yellow-500 text-lg sm:text-lg">
                {items.rating}
                <span className="text-[12px] px-1 text-gray-400">
                  {items.reviews}
                </span>
              </p>

              <div className="flex items-center gap-1.5">
                <span className="text-[#AE4343] font-medium text-sm sm:text-base">
                  {items.price}
                </span>

                <span className="text-gray-400 line-through text-sm sm:text-sm">
                  {items.cprice}
                </span>
              </div>

            </div>

          </div>

        ))}

      </div>
    </div>
  );
}

export default Iphone;