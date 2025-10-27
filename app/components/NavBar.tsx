"use client";
import Hamburger from "./Hamburger";

// import { useState } from "react";
import Link from "next/link";
export default function NavBar() {
  return (
    // the navbar component
    <figure className="flex justify-between mx-[2rem] md:mx-[3rem] my-4">
      {/* the logo */}
      <h3 className="text-3xl font-serif italic text-[#41290c]">Akuenu&apos;s Bakery</h3>
      {/* the list of links */}
      <div className="gap-4 hidden sm:flex text-[#41290c]">
        <Link href="">Home</Link>
        <Link href="">About</Link>
        <Link href="">Products</Link>
        {/* the hamburger that replaces the links on mobile */}
      </div>
        <Hamburger/>
    </figure>
  );
}
