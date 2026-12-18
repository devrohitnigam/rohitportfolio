import {
  FaBriefcase,
  FaGraduationCap,
  FaBuilding,
  FaCalendarAlt,
} from "react-icons/fa";

const experience = [
  {
    year: "April 2026 - Present",
    title: "Web Developer",
    company: "SNA Web Technologies Pvt. Ltd.",
    bullets: [
      "Develop and maintain WordPress, Shopify and custom-built websites for business and eCommerce clients.",
      "Built a custom-designed Shopify store for Wigs4All, a wig and hair product boutique.",
      "Created custom WordPress functionality, including a popup plugin and a multi-step form.",
      "Worked on Next.js and Laravel websites, including a vehicle sales site with listings from a Python API.",
    ],
  },
  {
    year: "February 2023 - February 2026",
    title: "WordPress & Shopify Developer",
    company: "Web DigiTech IT Solutions Pvt. Ltd., Noida",
    bullets: [
      "Designed, developed and maintained responsive websites using WordPress, Shopify and Wix.",
      "Built custom WordPress themes and eCommerce stores, and Shopify stores with custom themes.",
      "Developed a WordPress eCommerce site with custom hooks and SEO-friendly websites in Core PHP.",
      "Handled website security, speed optimization, mobile responsiveness and cross-browser compatibility.",
    ],
  },
  {
    year: "2021 - 2022",
    title: "Web & Graphic Designer",
    company: "Lakshmi Group of Education Society, Agra",
    bullets: [
      "Designed responsive web pages using HTML, CSS and Bootstrap.",
      "Created banners, posters and social media creatives in Adobe Photoshop and updated website content.",
    ],
  },
];

const education = [
  {
    year: "2020 - 2023",
    title: "Bachelor of Science (B.Sc.), PCM",
    company: "Dr. Bhimrao Ambedkar University, Agra",
    description: "Bachelor's degree in Science with Physics, Chemistry and Mathematics.",
  },
  {
    year: "2016",
    title: "ADCA - Diploma in IT & System Management",
    company: "Lakshmi Group of Education Society, Agra",
    description:
      "Diploma in computer applications, focusing on IT and system management.",
  },
  {
    year: "2018 / 2020",
    title: "Class X and Class XII (Science, PCM)",
    company: "Balaji Inter College, Agra | U.P. Board",
    description: "High School in 2018 and Intermediate in 2020.",
  },
];

function Card({ item, icon, isLast }) {
  return (
    <div className="relative pl-10 pb-10">
      {/* Timeline Line */}
      {!isLast && (
        <div className="absolute left-4 top-0 h-full w-[2px] bg-cyan-500/30"></div>
      )}

      {/* Timeline Dot */}
      <div className="absolute left-0 top-1 w-8 h-8 rounded-full bg-cyan-500 flex items-center justify-center text-black shadow-lg shadow-cyan-500/40">
        {icon}
      </div>

      {/* Card */}
      <div className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-2xl p-6 hover:border-cyan-400 hover:-translate-y-2 transition-all duration-300 hover:shadow-[0_20px_40px_rgba(34,211,238,0.15)]">
        <div className="flex items-center gap-2 text-cyan-400 text-sm">
          <FaCalendarAlt />
          {item.year}
        </div>

        <h4 className="text-2xl font-bold mt-3">{item.title}</h4>

        <div className="flex items-center gap-2 text-gray-400 mt-2">
          <FaBuilding />
          {item.company}
        </div>

        {item.bullets ? (
          <ul className="mt-4 space-y-2 list-disc pl-5 text-gray-400 leading-7">
            {item.bullets.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-400 mt-4 leading-7">{item.description}</p>
        )}
      </div>
    </div>
  );
}

export default function Journey() {
  return (
    <section id="journey" className="py-28 bg-slate-900">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <p className="text-cyan-400 uppercase tracking-[4px] text-center font-semibold">
          My Journey
        </p>

        <h2 className="text-5xl font-bold text-center mt-4">
          Experience & <span className="text-cyan-400">Education</span>
        </h2>

        <p className="text-gray-400 text-center max-w-3xl mx-auto mt-6 leading-8">
          4+ years of hands-on experience building websites and eCommerce
          stores for business clients, from design to launch.
        </p>

        <div className="grid lg:grid-cols-2 gap-16 mt-20">
          {/* Experience */}
          <div>
            <div className="flex items-center gap-3 mb-10">
              <div className="w-14 h-14 rounded-full bg-cyan-500/20 flex items-center justify-center text-cyan-400 text-2xl">
                <FaBriefcase />
              </div>

              <h3 className="text-3xl font-bold">Work Experience</h3>
            </div>

            {experience.map((item, index) => (
              <Card
                key={item.title + item.year}
                item={item}
                icon={<FaBriefcase size={13} />}
                isLast={index === experience.length - 1}
              />
            ))}
          </div>

          {/* Education */}
          <div>
            <div className="flex items-center gap-3 mb-10">
              <div className="w-14 h-14 rounded-full bg-cyan-500/20 flex items-center justify-center text-cyan-400 text-2xl">
                <FaGraduationCap />
              </div>

              <h3 className="text-3xl font-bold">Education</h3>
            </div>

            {education.map((item, index) => (
              <Card
                key={item.title + item.year}
                item={item}
                icon={<FaGraduationCap size={13} />}
                isLast={index === education.length - 1}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
