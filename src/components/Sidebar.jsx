import React from "react";
import { NavLink } from "react-router-dom";
import {
  FaUsers,
  FaPlusSquare,
  FaBoxOpen,
  FaShoppingCart
} from "react-icons/fa";

const Sidebar = () => {
  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-2 rounded-lg transition ${
      isActive ? "bg-gray-800" : "hover:bg-gray-800"
    }`;

  return (
    <aside className="w-64  min-h-screen bg-gray-900 text-white fixed">
      <div className="h-16 flex items-center justify-center text-xl font-bold border-b border-gray-700">
        Admin Panel
      </div>

      <nav className="mt-6 px-4 space-y-2">
        <NavLink to="/users" className={linkClass}>
          <FaUsers /> Get All Users
        </NavLink>

        <NavLink to="/add-product" className={linkClass}>
          <FaPlusSquare /> Add Product
        </NavLink>

        <NavLink to="/products" className={linkClass}>
          <FaBoxOpen /> Get All Products
        </NavLink>

        <NavLink to="/orders" className={linkClass}>
          <FaShoppingCart /> Get All Orders
        </NavLink>
      </nav>
    </aside>
  );
};

export default Sidebar;
