import React from "react";
import Link from "next/link";

const Navbar = () => {
  return (
    <nav className="text-xl flex justify-around items-center p-4 m-4  rounded-xl bg-neutral-800">
      <h3>My app</h3>
      <div className="flex gap-4">
        <Link className="bg-neutral-700 text-white p-3 rounded-xl" href="/">
          Home
        </Link>
        <Link
          className="bg-neutral-700 text-white p-3 rounded-xl"
          href="/about"
        >
          About
        </Link>
        <Link
          className="bg-neutral-700 text-white p-3 rounded-xl"
          href="/product"
        >
          Product
        </Link>
        <Link
          className="bg-neutral-700 text-white p-3 rounded-xl"
          href="/blogs"
        >
          Blogs
        </Link>
        <Link
          className="bg-neutral-700 text-white p-3 rounded-xl"
          href="/services"
        >
          Services
        </Link>
        <Link
          className="bg-neutral-700 text-white p-3 rounded-xl"
          href="/posts"
        >
          Posts
        </Link>
        <Link
          className="bg-neutral-700 text-white p-3 rounded-xl"
          href="/todos"
        >
          Todos
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
