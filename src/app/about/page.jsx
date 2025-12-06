import { PROFILE } from "@/data/profile";

export default function About(){
  return (
    <section className="section w-11/12 mx-auto">
      <h2 className="text-3xl font-bold text-primary mb-4">About Me</h2>
      <p className="text-gray-700 leading-relaxed max-w-3xl">
        I started my programming journey learning the fundamentals of web development...
        (Write your story: where you started, projects you enjoyed, how you approach problems,
        and hobbies — e.g., football, painting, reading).
      </p>

      <div className="mt-8 grid md:grid-cols-2 gap-6">
        <div className="p-6 bg-white rounded-xl shadow">
          <h4 className="font-semibold">What I enjoy building</h4>
          <p className="text-gray-600 mt-2">User friendly, accessible web apps with clear UX.</p>
        </div>
        <div className="p-6 bg-white rounded-xl shadow">
          <h4 className="font-semibold">Interests outside coding</h4>
          <p className="text-gray-600 mt-2">I enjoy football, sketching, and exploring new cafes.</p>
        </div>
      </div>
    </section>
  );
}
