"use client";

import React, { useState } from "react";
import NavbarMenuItem from "@molecules/NavbarMenuItem";
import Icon from "@atoms/Icon";
import Button from "@atoms/Button";
import Link from "next/link";

const NAV_ITEMS = [
  { href: "/", label: "홈" },
  { href: "/guides", label: "가이드" },
  { href: "/faq", label: "FAQ" },
  { href: "/about", label: "소개" },
  { href: "/contact", label: "문의" },
];

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen((prev) => !prev);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <nav className="bg-black text-white py-4 px-6 flex flex-wrap items-center justify-between">
      <div className="text-2xl font-bold text-blue-600">
        <Link href="/" className="hover:text-blue-400 transition-colors" onClick={closeMenu}>
          스피드 게임
        </Link>
      </div>
      <Button
        className="block lg:hidden text-white focus:outline-none"
        onClick={toggleMenu}
      >
        <span className="sr-only">메뉴 {isOpen ? "닫기" : "열기"}</span>
        <Icon type={isOpen ? "close" : "menu"} />
      </Button>
      <ul
        className={`${
          isOpen ? "block" : "hidden"
        } lg:flex flex-col lg:flex-row lg:space-x-6 w-full lg:w-auto mt-4 lg:mt-0`}
      >
        <div className="lg:flex lg:space-x-6 flex-col lg:flex-row text-center lg:text-left">
          {NAV_ITEMS.map((item) => (
            <NavbarMenuItem key={item.href} href={item.href} onClick={closeMenu}>
              {item.label}
            </NavbarMenuItem>
          ))}
        </div>
      </ul>
    </nav>
  );
};

export default Navbar;
