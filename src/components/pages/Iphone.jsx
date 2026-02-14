import React from "react";
import { Products } from "../data/Product";

function Iphone() {
  return (
    <div className="min-h-screen bg-gray-50 px-4 sm:px-6 lg:px-12 py-8">
      <div className="mb-10">
        <h1 className="text-3xl font-semibold text-gray-900">
          iPhone 17 Pro Collection
        </h1>
        <p className="text-gray-500 mt-2">
          Discover the latest Apple iPhone series with premium performance,
          stunning design, and powerful camera technology.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-10">
        {Products.map((items, index) => (
          <div key={index} className=" overflow-hidden  cursor-pointer group">
            <div className="relative overflow-hidden">
              <img
                src={items.image}
                alt={items.name}
                loading="lazy"
                className="w-full aspect-[4/5] object-cover bg-gray-200"
              />
            </div>

            <div className="py-3">
              <h2 className="text-lg font-semibold text-gray-900 group-hover:text-[#AE4343] group-hover:underline transition-all ">
                {items.name}
              </h2>

              <p className="text-gray-500 text-base mt-1">{items.categary}</p>

              <p className="mt-2 text-xl text-yellow-500 items-center justify-between">
                {items.rating}
                <span className="text-sm px-1.5 text-gray-400">
                  {items.reviews}
                </span>
              </p>

              <div className="mt-1 flex items-center gap-2">
                <span className="text-[#AE4343] font-bold text-lg">
                  {items.price}
                </span>
                <span className="text-gray-400 line-through text-sm">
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
