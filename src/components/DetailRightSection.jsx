export default function DetailRightSection({
  projectNumber,
  totalProjects,
  portrait,
}) {
  return (
    <div className="w-full md:w-[16%] flex flex-col justify-between items-end py-4 z-20">
      <div className="text-right mt-4">
        <div className="text-4xl font-light tracking-tighter text-stone-900">
          {projectNumber}{" "}
          <span className="text-stone-300 text-2xl mx-1">/</span>
          <span className="text-stone-400">{totalProjects}</span>
        </div>
      </div>
    </div>
  );
}
