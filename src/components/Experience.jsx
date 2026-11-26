import SectionTitle from "./SectionTitle";

const Experience = () => {
  const gurukulasticRoles = [
    {
      title: "Software Developer",
      period: "Apr 2025 – Present",
      points: [
        "Designed and built independently deployable NestJS / TypeScript microservices for core payment operations, improving scalability, fault isolation and release speed.",
        "Cut API latency by ~95% (from 100–200ms to 8–10ms) with Redis caching on endpoints serving 200K requests a day.",
        "Implemented idempotency and retry mechanisms to prevent duplicate payment processing and improve transaction reliability.",
        "Secured payment APIs with AES encryption, IP whitelisting, request throttling, velocity checks and blacklisting of suspicious users to prevent fraud in real time.",
        "Built Kafka-based event processing and asynchronous schedulers for reports, background jobs and monitoring alerts, with Telegram and Slack bots for real-time notifications.",
        "Optimized MySQL performance with composite indexing, query restructuring, reporting views and slow-query analysis for faster transaction and settlement queries.",
        "Implemented structured logging with Pino, centralized in Elasticsearch and Kibana, with dashboards to trace transactions and debug production issues faster.",
        "Managed AWS EC2 infrastructure for application servers, dashboards and databases, handling deployments, maintenance and production issue resolution.",
      ],
      tech: ["NestJS", "TypeScript", "Microservices", "Redis", "Kafka", "MySQL", "Elasticsearch", "Kibana", "AWS EC2"],
    },
    {
      title: "Junior Software Developer",
      period: "Nov 2024 – Mar 2025",
      points: [
        "Built monitoring dashboards with React.js, Redux and Tailwind CSS for transactions, settlement tracking, refunds and provider analytics.",
        "Developed backend modules and RESTful APIs with NestJS, TypeScript and MySQL for merchant management, transactions, chargebacks and reconciliations.",
        "Integrated payment providers and implemented webhook handling, authentication and API validation for seamless payment operations.",
        "Worked on microservices architecture and deployed services on DigitalOcean.",
      ],
      tech: ["React.js", "Redux Toolkit", "Tailwind CSS", "NestJS", "MySQL", "Webhooks", "DigitalOcean"],
    },
  ];

  const companies = [
    {
      company: "Gurukulastic Pvt. Ltd.",
      location: "Noida, India",
      roles: gurukulasticRoles,
    },
    {
      company: "Cybronical",
      location: "Remote · Internship",
      roles: [
        {
          title: "Full Stack Developer Intern",
          period: "Nov 2023 – Apr 2024",
          points: [
            "Built and maintained dynamic, responsive web applications using the MERN stack (MongoDB, Express.js, React.js, Node.js).",
            "Designed and implemented RESTful APIs to support various frontend features, ensuring efficient and reliable data flow between client and server.",
            "Worked across the full stack, from UI components to backend logic, delivering features end to end in a fully remote internship.",
            "Collaborated closely with the team, taking ownership of tasks and supporting teammates to ship features on time.",
          ],
          tech: ["MERN Stack", "JavaScript", "REST APIs", "Leadership", "Teamwork"],
        },
      ],
    },
  ];

  return (
    <section id="experience" className="section">
      <SectionTitle index="02" title="Experience" />

      <div className="space-y-14 lg:space-y-16">
      {companies.map(({ company, location, roles }) => (
      <div key={company}>
          <div className="reveal flex items-center gap-4 mb-8">
            <div className="w-12 h-12 shrink-0 rounded-xl bg-cyenH/10 border border-cyenH/30 grid place-items-center text-cyenH text-2xl">
              <i className="ri-building-2-line"></i>
            </div>
            <div>
            <h2 className="lg:text-3xl text-xl font-bold font-[SplineSans]">{company}</h2>
            <p className="text-zinc-400 font-[SplineSans] text-sm">{location}</p>
            </div>
          </div>

          <div className="relative border-l-2 border-cyenH/40 lg:ml-6 ml-2 space-y-8 lg:space-y-10">
            {roles.map((role, index) => (
              <div key={index} className="reveal relative lg:pl-10 pl-5">
                <span className="absolute -left-[9px] top-7 h-4 w-4 rounded-full bg-cyenH ring-4 ring-cyenH/20"></span>
                <div className="glass-card px-5 py-5 sm:px-7 sm:py-6 space-y-4 transition duration-300 hover:-translate-y-1 hover:border-cyenH/30">
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-1">
                    <h3 className="lg:text-2xl text-lg font-bold text-cyenH font-[SplineSans]">{role.title}</h3>
                    <span className="self-start text-xs sm:text-sm text-cyenH font-[SplineSans] px-3 py-1 rounded-full bg-cyenH/10 border border-cyenH/20 whitespace-nowrap">{role.period}</span>
                  </div>
                  <ul className="space-y-2">
                    {role.points.map((point, i) => (
                      <li key={i} className="text-sm sm:text-[15px] leading-6 sm:leading-7 text-zinc-300 flex gap-2">
                        <span className="text-cyenH">‣</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-2 text-sm">
                    {role.tech.map((item, i) => (
                      <span key={i} className="chip">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
      </div>
      ))}
      </div>
    </section>
  );
};

export default Experience;
