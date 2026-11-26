import SectionTitle from "./SectionTitle";

const skillGroups = [
  { title: "Languages", icon: "ri-code-s-slash-line", items: ["JavaScript", "TypeScript", "PHP", "C/C++"] },
  { title: "Backend", icon: "ri-server-line", items: ["Node.js", "NestJS", "Express.js", "REST APIs", "Microservices", "Apache Kafka", "Prisma ORM", "Socket.io", "Webhooks", "JWT", "AES Encryption"] },
  { title: "Frontend", icon: "ri-layout-masonry-line", items: ["React.js", "Redux Toolkit", "NextJS", "HTML5", "CSS3", "Tailwind CSS", "Bootstrap", "EJS"] },
  { title: "Database & Caching", icon: "ri-database-2-line", items: ["SQL", "MySQL", "MongoDB", "DocumentDB", "Redis"] },
  { title: "Cloud & DevOps", icon: "ri-cloud-line", items: ["AWS EC2", "DigitalOcean", "Vercel", "Render", "PM2", "Git", "GitHub", "GitLab", "Postman"] },
  { title: "Observability", icon: "ri-pulse-line", items: ["Pino", "Elasticsearch", "Kibana"] },
  { title: "AI & ML", icon: "ri-brain-line", items: ["TensorFlow", "Face-api.js", "Prompt Engineering", "GitHub Copilot", "ChatGPT", "Claude"] },
  { title: "Core Competencies", icon: "ri-star-line", items: ["Full Stack & Backend Development", "RESTful API Design", "Scalable System Architecture", "Database Optimization", "Performance Tuning", "API Security", "Production Support", "Clean Code & SOLID", "Code Reviews", "Agile / Scrum", "AI-Assisted Development"] },
];

const education = [
  {
    degree: "B.Tech – CSE with AIML",
    school: "Noida Institute of Engineering and Technology, Greater Noida",
    meta: "77.5% (Honours) · 2024",
  },
  {
    degree: "Diploma – Information Technology",
    school: "Hewett Polytechnic, Lucknow",
    meta: "79% · 2021",
  },
];

const quickFacts = [
  { icon: "ri-briefcase-4-line", label: "Current Role", value: "Software Developer @ Gurukulastic" },
  { icon: "ri-bank-card-line", label: "Domain", value: "FinTech Payments" },
  { icon: "ri-map-pin-line", label: "Location", value: "Noida, India" },
  { icon: "ri-mail-line", label: "Email", value: "surendra203niet@gmail.com" },
];

const certifications = [
  "IBM NoSQL Certification – Coursera",
  "Full Stack Development Training – Capgemini",
  "PHP Development Training – Mecatredz, Lucknow",
];

const AboutSection = () => {
  const coreGroup = skillGroups.find((g) => g.title === "Core Competencies");
  const techGroups = skillGroups.filter((g) => g.title !== "Core Competencies");

  const SkillCard = ({ group, className = "" }) => (
    <div className={`reveal glass-card p-4 sm:p-5 hover:border-cyenH/30 transition ${className}`}>
      <h4 className="flex items-center gap-2 text-sm uppercase tracking-widest text-zinc-400 font-[SplineSans] mb-3">
        <i className={`${group.icon} text-cyenH text-lg`}></i>
        {group.title}
      </h4>
      <div className="flex flex-wrap gap-2">
        {group.items.map((skill) => (
          <span key={skill} className="chip hover:bg-cyenH hover:text-ink transition cursor-default">
            {skill}
          </span>
        ))}
      </div>
    </div>
  );

  return (
    <section id="about" className="section">
      <SectionTitle index="01" title="About me" />

      <div className="grid lg:grid-cols-5 gap-8 lg:gap-12">
        {/* Left: bio */}
        <div className="lg:col-span-3 space-y-6">
          <p className="reveal leading-8 text-zinc-300 text-base lg:text-lg">
            Hello! I&apos;m Surendra Kumar Gupta, a Software Developer at{" "}
            <span className="text-cyenH">Gurukulastic Pvt. Ltd., Noida</span>, where I build
            NestJS / TypeScript microservices, secure payment APIs and real-time monitoring
            for a FinTech payments platform.
          </p>
          <p className="reveal leading-8 text-zinc-300 text-base lg:text-lg">
            As a web developer, I am always eager to learn and adapt to new technologies,
            continuously enhancing my skill set to build better and more efficient web
            solutions. Feel free to explore my projects and get in touch if you&apos;d like to
            collaborate or learn more about my work. I am dedicated to creating innovative
            solutions that elevate digital experiences to new heights.
          </p>

          <div className="reveal grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            {quickFacts.map(({ icon, label, value }) => (
              <div key={label} className="glass-card p-4 flex items-center gap-4 hover:border-cyenH/30 transition">
                <span className="w-11 h-11 shrink-0 rounded-xl bg-cyenH/10 border border-cyenH/20 grid place-items-center text-cyenH text-xl">
                  <i className={icon}></i>
                </span>
                <div className="min-w-0">
                  <p className="text-xs uppercase tracking-widest text-zinc-500">{label}</p>
                  <p className="text-sm sm:text-base break-words">{value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: education + certifications */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="reveal flex items-center gap-2 text-sm uppercase tracking-widest text-zinc-400 font-[SplineSans]">
            <i className="ri-graduation-cap-line text-cyenH text-lg"></i> Education
          </h3>
          {education.map((ed) => (
            <div key={ed.degree} className="reveal glass-card p-5 space-y-1.5 hover:border-cyenH/30 transition">
              <h4 className="font-bold font-[SplineSans]">{ed.degree}</h4>
              <p className="text-sm text-zinc-400">{ed.school}</p>
              <p className="text-xs text-cyenH font-[SplineSans]">{ed.meta}</p>
            </div>
          ))}

          <div className="reveal glass-card p-5 space-y-3">
            <h3 className="flex items-center gap-2 text-sm uppercase tracking-widest text-zinc-400 font-[SplineSans]">
              <i className="ri-award-line text-cyenH text-lg"></i> Certifications
            </h3>
            <ul className="space-y-2 text-zinc-300 text-sm sm:text-base">
              {certifications.map((cert) => (
                <li key={cert} className="flex gap-2">
                  <span className="text-cyenH">‣</span> {cert}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom: skills, full width */}
      <div className="mt-14 lg:mt-20 space-y-6">
        <div className="reveal">
          <h3 className="text-2xl lg:text-3xl uppercase font-bold font-[SplineSans] text-cyenH">
            What I Know
          </h3>
          <p className="text-zinc-400 mt-2">
            Here are a few technologies I have been working with recently:
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {techGroups.map((group) => (
            <SkillCard
              key={group.title}
              group={group}
              className={group.title === "AI & ML" ? "md:col-span-2 lg:col-span-1" : ""}
            />
          ))}
          {coreGroup && <SkillCard group={coreGroup} className="md:col-span-2" />}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
