"use client";

import Link from "next/link";
import SocialLinks from "./SocialLinks";
import { PROFILE } from "@/data/profile";

export default function Navbar(){
  return (
    <nav className="fixed top-0 left-0 w-full bg-white/80 backdrop-blur z-50 border-b">
      <div className="w-11/12 mx-auto flex items-center justify-between py-3">
        <Link href="/" className="text-xl font-bold text-primary">Rabin<span className="text-secondary"> Khandakar</span></Link>

        <div className="hidden md:flex gap-6 items-center text-sm">
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/skills">Skills</Link>
          <Link href="/projects">Projects</Link>
          <Link href="/contact">Contact</Link>
          <SocialLinks socials={PROFILE.socials} />
        </div>

        <div className="md:hidden">
          <Link href="/projects" className="btn btn-sm btn-primary">Projects</Link>
        </div>
      </div>
    </nav>
  );
}
