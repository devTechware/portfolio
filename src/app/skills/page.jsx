import SkillBar from "@/components/SkillBar";

export default function Skills(){
  const frontend = [
    {name:"React.js", level:90}, {name:"Next.js", level:88}, {name:"Tailwind CSS", level:90}
  ];
  const backend = [
    {name:"Node.js", level:80}, {name:"Express.js", level:78}, {name:"MongoDB", level:75}
  ];
  const tools = [
    {name:"Git", level:85}, {name:"Vercel", level:70}, {name:"Postman", level:75}
  ];

  return (
    <section className="section w-11/12 mx-auto">
      <h2 className="text-3xl font-bold text-primary mb-6">Skills</h2>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow">
          <h4 className="font-semibold mb-4">Frontend</h4>
          <div className="space-y-4">{frontend.map(s=> <SkillBar key={s.name} {...s} />)}</div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h4 className="font-semibold mb-4">Backend</h4>
          <div className="space-y-4">{backend.map(s=> <SkillBar key={s.name} {...s} />)}</div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h4 className="font-semibold mb-4">Tools</h4>
          <div className="space-y-4">{tools.map(s=> <SkillBar key={s.name} {...s} />)}</div>
        </div>
      </div>
    </section>
  );
}
