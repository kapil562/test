import { useState } from "react";
import { Menu, X, ShoppingCart, User } from "lucide-react";

const categories = [
  "Women Ethnic",
  "Women Western",
  "Men",
  "Kids",
  "Home & Kitchen",
  "Beauty & Health",
  "Jewellery & Accessories",
  "Bags & Footwear",
  "Electronics",
  "Sports & Fitness",
  "Car & Motorbike",
  "Office Supplies & Stationery",
  "Pet Supplies",
  "Food & Drinks",
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="border-b bg-white shadow-sm sticky top-0 z-50">
      {/* Top Bar */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-3">
          {/* Logo */}
          <div className="text-3xl font-semibold text-[#ec20c0] tracking-tight">
            meesho
          </div>

          {/* Search Bar (Desktop) */}
          <div className="hidden md:flex flex-1 mx-6">
            <input
              type="text"
              placeholder="Try Saree, Kurti or Search by Product Code"
              className="w-full border border-gray-300 rounded-md px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#820082]"
            />
          </div>

          {/* Right Links */}
          <div className="hidden md:flex items-center space-x-6 text-sm font-medium text-gray-700">
            <a href="#" className="hover:text-[#ec20c0]">
              Become a Supplier
            </a>
            <a href="#" className="hover:text-[#ec20c0]">
              Investor Relations
            </a>

            <a href="#" className="flex items-center hover:text-[#ec20c0]">
              <User className="w-5 h-5 mr-1" />
              Profile
            </a>

            <a
              href="#"
              className="relative flex items-center hover:text-[#ec20c0]"
            >
              <ShoppingCart className="w-5 h-5 mr-1" />
              Cart
              <span className="absolute -top-2 -right-3 bg-[#ec20c0] text-white text-xs font-bold rounded-full px-1.5">
                10
              </span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-md hover:bg-gray-100"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Search */}
        <div className="flex md:hidden pb-3">
          <input
            type="text"
            placeholder="Search Products"
            className="w-full border border-gray-300 rounded-md px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#820082]"
          />
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileOpen && (
          <div className="md:hidden space-y-3 pb-3 font-medium text-gray-700">
            <a href="#" className="block hover:text-[#ec20c0]">
              Become a Supplier
            </a>
            <a href="#" className="block hover:text-[#ec20c0]">
              Investor Relations
            </a>
            <a href="#" className="block hover:text-[#ec20c0]">
              Profile
            </a>
            <a href="#" className="block hover:text-[#ec20c0]">
              Cart (10)
            </a>
          </div>
        )}
      </div>

      {/* Categories Nav */}
      <nav className="overflow-x-auto border-t border-gray-200">
        <ul className="flex space-x-6 text-sm font-medium text-gray-700 px-4 py-2 whitespace-nowrap">
          {categories.map((cat, i) => (
            <li key={i}>
              <a href="#" className="hover:text-[#ec20c0]">
                {cat}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
