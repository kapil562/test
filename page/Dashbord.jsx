import React from "react";
import { Star } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Header from '../component/Header'


// ---------------- PRODUCT CARD ----------------
function ProductCard({ product }) {
  const navigate = useNavigate();

  return (
    <div>
    <div
      onClick={() => navigate(`/product/${product.id}`, { state: product })}
      className="border rounded-lg shadow-sm hover:shadow-md transition bg-white cursor-pointer"
    >
      {/* Product Image */}
      <div className="w-full h-64 overflow-hidden rounded-t-lg bg-gray-100 flex items-center justify-center">
        <img
          src={product.image}
          alt={product.name}
          className="max-h-full w-auto object-contain"
        />
      </div>

      {/* Content */}
      <div className="p-3">
        <h3 className="text-sm font-medium text-gray-800 truncate">
          {product.name}
        </h3>

        {/* Price + Discount */}
        <div className="flex items-baseline space-x-2 mt-1">
          <span className="text-lg font-bold">₹{product.price}</span>
          <span className="text-sm text-green-600 font-semibold">
            {product.discount}% off
          </span>
        </div>

        {/* Delivery */}
        <p className="text-xs text-blue-600 font-medium mt-1">Free Delivery</p>

        {/* Rating */}
        <div className="flex items-center mt-2 text-sm">
          <div className="flex items-center bg-green-500 text-white px-2 py-0.5 rounded-full text-xs font-bold">
            {product.rating} <Star className="w-3 h-3 ml-1 fill-current" />
          </div>
          <span className="ml-2 text-gray-600">{product.reviews} Reviews</span>
        </div>
      </div>
    </div>
        </div>
  );
}

// ---------------- PRODUCT GRID ----------------
function ProductGrid() {
  const imageLinks = [
    "https://upload.meeshosupplyassets.com/cataloging/1758390894062/saree_0.jpg",
    "https://upload.meeshosupplyassets.com/cataloging/1758390951941/saree_1.jpg",
    "https://upload.meeshosupplyassets.com/cataloging/1758390797352/saree_2.jpg",
    "https://upload.meeshosupplyassets.com/cataloging/1758390812823/saree_3.jpg",
    "https://upload.meeshosupplyassets.com/cataloging/1758390875426/saree_4.jpg",
    "https://upload.meeshosupplyassets.com/cataloging/1758391152307/saree_5.jpg",
    "https://upload.meeshosupplyassets.com/cataloging/1758390840746/saree_6.jpg",
    "https://upload.meeshosupplyassets.com/cataloging/1758390980847/saree_7.jpg",
    "https://upload.meeshosupplyassets.com/cataloging/1758390887866/saree_8.jpg",
    "https://upload.meeshosupplyassets.com/cataloging/1758390815975/saree_9.jpg",
    "https://upload.meeshosupplyassets.com/cataloging/1758390655210/saree_10.jpg",
    "https://upload.meeshosupplyassets.com/cataloging/1758390996721/saree_11.jpg",
    "https://upload.meeshosupplyassets.com/cataloging/1758391079088/saree_12.jpg",
    "https://upload.meeshosupplyassets.com/cataloging/1758390922376/saree_13.jpg",
    "https://upload.meeshosupplyassets.com/cataloging/1758391008195/saree_14.jpg",
    "https://upload.meeshosupplyassets.com/cataloging/1758390935389/saree_15.jpg",
    "https://upload.meeshosupplyassets.com/cataloging/1758390946958/saree_16.jpg",
    "https://upload.meeshosupplyassets.com/cataloging/1758390538626/saree_17.jpg",
    "https://upload.meeshosupplyassets.com/cataloging/1758390916945/saree_18.jpg",
    "https://upload.meeshosupplyassets.com/cataloging/1758390917535/saree_19.jpg",
    "https://upload.meeshosupplyassets.com/cataloging/1758390928961/saree_20.jpg",
    "https://upload.meeshosupplyassets.com/cataloging/1758390934626/saree_21.jpg",
    "https://upload.meeshosupplyassets.com/cataloging/1758390913085/saree_22.jpg",
    "https://upload.meeshosupplyassets.com/cataloging/1758390615206/saree_23.jpg",
    "https://upload.meeshosupplyassets.com/cataloging/1758390866816/saree_24.jpg",
    "https://upload.meeshosupplyassets.com/cataloging/1758391059806/saree_25.jpg",
    "https://upload.meeshosupplyassets.com/cataloging/1758390897001/saree_26.jpg",
    "https://upload.meeshosupplyassets.com/cataloging/1758390835996/saree_27.jpg",
    "https://upload.meeshosupplyassets.com/cataloging/1758390835995/saree_28.jpg",
    "https://upload.meeshosupplyassets.com/cataloging/1758390954475/saree_29.jpg",
    "https://upload.meeshosupplyassets.com/cataloging/1758391021972/saree_30.jpg",
    "https://upload.meeshosupplyassets.com/cataloging/1758390922463/saree_31.jpg",
    "https://upload.meeshosupplyassets.com/cataloging/1758390952914/saree_32.jpg",
    "https://upload.meeshosupplyassets.com/cataloging/1758390856506/saree_33.jpg",
    "https://upload.meeshosupplyassets.com/cataloging/1758390967143/saree_34.jpg",
    "https://upload.meeshosupplyassets.com/cataloging/1758390906969/saree_35.jpg",
    "https://upload.meeshosupplyassets.com/cataloging/1758390637822/saree_36.jpg",
    "https://upload.meeshosupplyassets.com/cataloging/1758391030934/saree_37.jpg",
    "https://upload.meeshosupplyassets.com/cataloging/1758390941227/saree_38.jpg",
    "https://upload.meeshosupplyassets.com/cataloging/1758390842442/saree_39.jpg",
    "https://upload.meeshosupplyassets.com/cataloging/1758390899337/saree_40.jpg",
    "https://upload.meeshosupplyassets.com/cataloging/1758390881343/saree_41.jpg",
    "https://upload.meeshosupplyassets.com/cataloging/1758390856547/saree_42.jpg",
    "https://upload.meeshosupplyassets.com/cataloging/1758391010761/saree_43.jpg",
    "https://upload.meeshosupplyassets.com/cataloging/1758390804108/saree_44.jpg",
    "https://upload.meeshosupplyassets.com/cataloging/1758390637819/saree_45.jpg",
    "https://upload.meeshosupplyassets.com/cataloging/1758390889777/saree_46.jpg",
    "https://upload.meeshosupplyassets.com/cataloging/1758390890795/saree_47.jpg",
    "https://upload.meeshosupplyassets.com/cataloging/1758390666694/saree_48.jpg",
    "https://upload.meeshosupplyassets.com/cataloging/1758390981846/saree_49.jpg",
  ];

  const products = imageLinks.map((link, index) => ({
    id: index + 1,
    name: `Elegant Lehenga Saree ${index + 1}`,
price: Math.floor(Math.random() * (20 - 10 + 1) + 10),
    discount: Math.floor(Math.random() * (60 - 5 + 1) + 5), // 5%–60%
    rating: (Math.random() * 2 + 3).toFixed(1), // 3.0–5.0
    reviews: Math.floor(Math.random() * 50000 + 100), // 100–50k
    image: link,
  }));

  return (
    <div>
       <Header />
    <div className="max-w-7xl mx-auto px-4 py-6">
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {products.map((item) => (
          <ProductCard key={item.id} product={item} />
        ))}
      </div>
    </div>
    </div>
  );
}

export default ProductGrid;
