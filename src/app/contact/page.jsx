"use client";

import { PROFILE } from "@/data/profile";

export default function Contact(){
  return (
    <section className="section w-11/12 mx-auto">
      <h2 className="text-3xl font-bold text-primary mb-6">Contact</h2>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow">
          <h4 className="font-semibold">Get in touch</h4>
          <p className="mt-2 text-gray-600">Email: <a href={`mailto:${PROFILE.email}`} className="underline">{PROFILE.email}</a></p>
          <p className="mt-1 text-gray-600">Phone: {PROFILE.phone}</p>
          <p className="mt-1 text-gray-600">Location: {PROFILE.location}</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h4 className="font-semibold">Send a message</h4>
          <form onSubmit={(e)=>{ e.preventDefault(); alert('Demo message sent'); }}>
            <input name="name" placeholder="Your name" className="input input-bordered w-full mb-3" required />
            <input name="email" placeholder="Your email" className="input input-bordered w-full mb-3" required />
            <textarea name="message" placeholder="Message" className="textarea textarea-bordered w-full mb-3" rows="5" required />
            <button type="submit" className="btn btn-primary">Send Message</button>
          </form>
        </div>
      </div>
    </section>
  );
}
