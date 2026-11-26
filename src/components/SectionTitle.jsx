const SectionTitle = ({ index, title, subtitle }) => {
  return (
    <div className="reveal mb-10 lg:mb-14 space-y-3">
      <div className="flex items-center gap-4">
        <span className="font-[SplineSans] text-cyenH text-sm sm:text-base">{index}.</span>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-[SplineSans] uppercase tracking-wide text-white">
          {title}
        </h2>
        <div className="hidden sm:block h-px bg-gradient-to-r from-zinc-600 to-transparent flex-grow max-w-md"></div>
      </div>
      {subtitle && <p className="text-zinc-400 max-w-2xl">{subtitle}</p>}
    </div>
  );
};

export default SectionTitle;
