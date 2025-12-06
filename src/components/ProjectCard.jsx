import Link from "next/link";

export default function ProjectCard({ p }) {
  return (
    <div className="rounded-2xl bg-white shadow-md hover:shadow-glow transition overflow-hidden">
      <img src={p.image} alt={p.name} className="w-full h-44 object-cover" />
      <div className="p-5">
        <h3 className="text-lg font-semibold">{p.name}</h3>
        <p className="text-gray-600 mt-2 line-clamp-2">{p.description}</p>
        <div className="flex gap-2 mt-4 items-center">
          <Link href={`/projects/${p.slug}`} className="btn btn-sm btn-outline">View Details</Link>
          {p.live && <a href={p.live} className="text-sm text-primary ml-auto">Live</a>}
        </div>
      </div>
    </div>
  );
}
