"use client";

import Image from "next/image";
import Link from "next/link";
import { PROFILE } from "@/data/profile";

export default function Home(){
  return (
    <>
      <section className="min-h-[70vh] flex items-center bg-hero-gradient text-white">
        <div className="w-11/12 mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center py-12">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold">
              Hi, I&amp;m {PROFILE.name}
            </h1>
            <p className="mt-4 text-lg">{PROFILE.title}</p>

            <div className="mt-6 flex gap-4">
              <a href={PROFILE.resume} className="btn btn-primary btn-glow" download>Download Resume</a>
              <Link href="/projects" className="btn btn-ghost">View Projects</Link>
            </div>

            <div className="mt-6">
              <p className="text-sm">Contact: <a href={`mailto:${PROFILE.email}`} className="underline">{PROFILE.email}</a></p>
            </div>
          </div>

          <div className="flex justify-center">
            <div className="rounded-3xl p-1 bg-gradient-to-r from-primary to-secondary shadow-glow">
              <div className="bg-base-100 rounded-3xl p-6">
                <Image src={PROFILE.photo} width={340} height={340} alt={PROFILE.name} className="rounded-2xl object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-base-100">
        <div className="w-11/12 mx-auto grid md:grid-cols-3 gap-6 py-12">
          <div className="p-6 rounded-2xl bg-white shadow"> <h4 className="font-semibold">Frontend</h4><p className="text-gray-600 mt-2">React, Next.js, Tailwind</p></div>
          <div className="p-6 rounded-2xl bg-white shadow"> <h4 className="font-semibold">Backend</h4><p className="text-gray-600 mt-2">Node, Express, MongoDB</p></div>
          <div className="p-6 rounded-2xl bg-white shadow"> <h4 className="font-semibold">Deployment</h4><p className="text-gray-600 mt-2">Vercel, CI/CD</p></div>
        </div>
      </section>
    </>
  );
}
