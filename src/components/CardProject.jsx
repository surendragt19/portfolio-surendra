const CardProject = ({ project }) => {
  const { technology, title, description, image, link, github } = project;

  return (
    <div className="reveal card group flex flex-col h-full glass-card overflow-hidden transition duration-300 hover:-translate-y-1.5 hover:border-cyenH/40 hover:shadow-[0_10px_40px_-10px_rgb(var(--accent)/0.25)]">
      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className="relative block aspect-[16/10] overflow-hidden bg-zinc-900"
      >
        <img
          src={image}
          alt={`${title} project preview`}
          loading="lazy"
          className="w-full h-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent"></div>
      </a>

      <div className="flex-1 flex flex-col gap-4 p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-xl font-bold leading-snug">
            <a
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyenH transition-colors"
            >
              {title} <span className="text-cyenH">↗</span>
            </a>
          </h3>
          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${title} on GitHub`}
            className="shrink-0 w-9 h-9 grid place-items-center rounded-full border border-white/10 text-lg text-zinc-300 hover:bg-cyenH hover:text-ink hover:border-cyenH transition"
          >
            <i className="ri-github-line"></i>
          </a>
        </div>

        <p className="text-sm leading-6 text-zinc-400 flex-1">{description}</p>

        <div className="flex flex-wrap gap-2">
          {technology.map((item, index) => (
            <span key={index} className="chip">
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CardProject;
