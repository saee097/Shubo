import React from "react";
import { useParams } from "react-router-dom";
import { Products } from "../data/Product";

function ProductDetails() {

  const { id } = useParams();

  const product = Products.find((item) => item.id === Number(id));

  if (!product) {
    return <h1 className="text-center mt-20 text-2xl">Product Not Found</h1>;
  }

  return (
    <div className="min-h-screen bg-gray-50 px-6 lg:px-16 py-10">

      <div className="grid md:grid-cols-2 gap-10">

        {/* Image */}
        <div>
          <img
            src={product.image}
            alt={product.name}
            className="w-full rounded-xl shadow-md"
          />
        </div>

        {/* Details */}
        <div className="space-y-4">

          <h1 className="text-3xl font-semibold text-gray-900">
            {product.name}
          </h1>

          <p className="text-gray-500">
            {product.categary}
          </p>

          <p className="text-yellow-500 text-lg">
            {product.rating}
            <span className="text-gray-400 text-sm ml-1">
              {product.reviews}
            </span>
          </p>

          <div className="flex items-center gap-3">

            <span className="text-2xl text-[#AE4343] font-semibold">
              {product.price}
            </span>

            <span className="line-through text-gray-400">
              {product.cprice}
            </span>

          </div>

          <p className="text-gray-600 leading-relaxed">
            This is a premium Apple device with powerful performance,
            advanced camera system, and beautiful design. Perfect for
            professional photography, gaming, and everyday use.
          </p>

          <button className="mt-4 px-6 py-3 bg-[#AE4343] text-white rounded-lg hover:bg-[#AE4343]/90 transition">
            Add To Cart
          </button>

        </div>

      </div>

    </div>
  );
}

export default ProductDetails;