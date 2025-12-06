export default function SkillBar({ name, level = 75 }) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between text-sm">
        <span className="font-medium">{name}</span>
        <span className="text-xs text-gray-500">{level}%</span>
      </div>
      <div className="w-full bg-base-200 h-2 rounded-full overflow-hidden">
        <div className="h-2 rounded-full" style={{ width: `${level}%`, background: "linear-gradient(90deg,#10B981,#0EA5E9)" }} />
      </div>
    </div>
  );
}
