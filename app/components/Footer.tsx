import Link from "next/link";
import { FaInstagram, FaWhatsapp, FaEnvelope } from "react-icons/fa";

const CompanyInfo = () => {
  return (
    <div className="flex h-fill items-center">
      {/* the logo */}
      <h3 className="text-3xl font-serif italic text-[#41290c]">
        Akuenu&apos;s Bakery
      </h3>
    </div>
  );
};

const QuickLinks = () => {
  return (
    <div className="text-[#41290c] text-center">
      <h4 className="text-[2rem] font-semibold mb-4">Quick Links</h4>
      <ul className="space-y-2 text-[1rem]">
        <li>
          <Link href="#Home " className=" transition-colors">
            Home
          </Link>
        </li>
        <li>
          <Link href="#featuredProducts" className=" transition-colors">
            Products
          </Link>
        </li>
        <li>
          <a href="#" className=" transition-colors">
            Services
          </a>
        </li>
        <li>
          <a href="#" className=" transition-colors">
            Contact
          </a>
        </li>
      </ul>
    </div>
  );
};

const Icons = () => {
  return (
    <figure>
      <div
        className="flex flex-row gap-x-4 items-center h-full"
        id="eLibraryBtnSection"
      >
        {/* Instagram */}
        <a
          href="https://www.instagram.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#41290c] w-[3rem] aspect-square flex items-center justify-center rounded-lg shadow-md hover:bg-gray-100 transition"
        >
          <FaInstagram className="text-[#f2d9b4] text-xl" />
        </a>

        {/* WhatsApp */}
        <a
          href="https://wa.me/2349012345678"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#41290c] w-[3rem] aspect-square flex items-center justify-center rounded-lg shadow-md hover:bg-gray-100 transition"
        >
          <FaWhatsapp className="text-[#f2d9b4] text-xl" />
        </a>

        {/* Gmail */}
        <a
          href="mailto:someone@gmail.com"
          className="bg-[#41290c] w-[3rem] aspect-square flex items-center justify-center rounded-lg shadow-md hover:bg-gray-100 transition"
        >
          <FaEnvelope className="text-[#f2d9b4] text-xl" />
        </a>
      </div>
    </figure>
  );
};

const BottomBar = () => {
  return (
    <div className="border-t border-[#41290c] mt-8 pt-8 flex flex-col md:flex-row justify-between items-center text-[#41290c]">
      <p className="text-sm">
        © 2025 SoarHQ. All rights reserved.
      </p>
      <div className="flex space-x-6 mt-4 md:mt-0">
        <a
          href="#"
          className="text-sm transition-colors"
        >
          Privacy
        </a>
        <a
          href="#"
          className="text-sm transition-colors"
        >
          Terms
        </a>
        <a
          href="#"
          className="text-sm transition-colors"
        >
          Cookies
        </a>
      </div>
    </div>
  );
};

const Footer = () => {
  return (
    <footer className=" bg-cover bg-center bg-[#d281ad] bg-blend-darken text-black py-8 px-[2rem] md:px-[3rem] mt-16 md:mt-20">
      <div className="w-full">
        <div className="flex flex-col gap-y-8 items-center justify-center md:flex-row md:justify-between ">
          {/* Company Info */}
          <CompanyInfo />

          {/* Quick Links */}
          <QuickLinks />

          {/* Icons */}
          <Icons />
        </div>

        {/* Bottom Bar */}
        <BottomBar />
      </div>
    </footer>
  );
};

export default Footer;
