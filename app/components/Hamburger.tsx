"use client";
import { useState } from "react";
import Link from "next/link";

export default function Hamburger() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* button that shows the hamburger */}
      <button
        onClick={() => setIsOpen(!isOpen)} // toggle instead of only true
        className="flex sm:hidden cursor-pointer"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 16 16">
          <path
            fill="#41290c"
            fillRule="evenodd"
            d="M1.25 3.25A.75.75 0 0 1 2 2.5h12A.75.75 0 0 1 14 4H2a.75.75 0 0 1-.75-.75m0 4.75A.75.75 0 0 1 2 7.25h12a.75.75 0 0 1 0 1.5H2A.75.75 0 0 1 1.25 8M2 12a.75.75 0 0 0 0 1.5h12a.75.75 0 0 0 0-1.5z"
            clipRule="evenodd"
          />
        </svg>
      </button>

      {/* overlay panel show only when isOpen state is true */}
      <div
        className={`h-screen w-screen backdrop-blur-md bg-white/10 border border-white/20 shadow-lg
        top-0 fixed px-8 py-4 z-50 ring-1 ring-white/10 rounded-xl
        ${isOpen ? "flex flex-col" : "hidden"}`}
      >
        {/* cancel button */}
        <button
          onClick={() => setIsOpen(false)}
          className="absolute right-8 top-4 mx-8 cursor-pointer"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 16 16">
            <path
              fill="#41290c"
              fillRule="evenodd"
              d="M3.22 3.22a.75.75 0 0 1 1.06 0L8 6.94l3.72-3.72a.75.75 0 1 1 1.06 1.06L9.06 8l3.72 3.72a.75.75 0 0 1-1.06 1.06L8 9.06l-3.72 3.72a.75.75 0 0 1-1.06-1.06L6.94 8 3.22 4.28a.75.75 0 0 1 0-1.06Z"
              clipRule="evenodd"
            />
          </svg>
        </button>

        {/* menu links */}
        <div className="bg-black/40 text-white mt-20 mx-8 px-8 py-6 flex flex-col gap-4 text-lg rounded-md self-end">
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/products">Products</Link>
        </div>
      </div>
    </>
  );
}
