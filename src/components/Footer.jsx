"use client";

import { PROFILE } from "@/data/profile";
export default function Footer(){
  return (
    <footer className="border-t mt-12 bg-base-100">
      <div className="w-11/12 mx-auto py-8 flex flex-col md:flex-row items-center justify-between">
        <div>
          <h4 className="font-bold text-primary">Rabin Khandakar</h4>
          <p className="text-sm text-gray-500">Full Stack Developer — MERN & Next.js</p>
        </div>
        <div className="text-sm text-gray-500 mt-4 md:mt-0">
          © {new Date().getFullYear()} Rabin Khandakar. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
