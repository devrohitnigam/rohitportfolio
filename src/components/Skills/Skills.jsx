import {
  FaReact,
  FaWordpress,
  FaShopify,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaGithub,
  FaFigma,
  FaLaravel,
  FaFileExcel,
} from "react-icons/fa";

import {
  SiNextdotjs,
  SiTailwindcss,
  SiElementor,
  SiWoocommerce,
  SiWebflow,
  SiWix,
  SiSquarespace,
  SiPhp,
  SiMysql,
  SiPostman,
  SiGoogleanalytics,
  SiGithubactions,
} from "react-icons/si";

const skills = [
  // CMS & eCommerce
  { name: "WordPress", icon: <FaWordpress /> },
  { name: "Shopify", icon: <FaShopify /> },
  { name: "WooCommerce", icon: <SiWoocommerce /> },
  { name: "Elementor", icon: <SiElementor /> },
  { name: "Wix", icon: <SiWix /> },
  { name: "Squarespace", icon: <SiSquarespace /> },
  { name: "Webflow", icon: <SiWebflow /> },

  // Development
  { name: "HTML5", icon: <FaHtml5 /> },
  { name: "CSS3", icon: <FaCss3Alt /> },
  { name: "JavaScript", icon: <FaJs /> },
  { name: "PHP", icon: <SiPhp /> },
  { name: "MySQL", icon: <SiMysql /> },
  { name: "Laravel", icon: <FaLaravel /> },
  { name: "React.js", icon: <FaReact /> },
  { name: "Next.js", icon: <SiNextdotjs /> },
  { name: "REST API", icon: <SiPostman /> },

  // SEO & Tools
  { name: "Technical SEO", icon: <SiGoogleanalytics /> },
  { name: "Git & GitHub", icon: <FaGithub /> },
  { name: "Figma", icon: <FaFigma /> },
  { name: "Excel", icon: <FaFileExcel /> },

  // Also familiar with
  { name: "Tailwind CSS", icon: <SiTailwindcss /> },
  { name: "CI/CD Pipelines", icon: <SiGithubactions /> },
];

const stats = [
  { value: "4+", label: "Years Experience" },
  { value: "100+", label: "Projects Completed" },
  { value: "70+", label: "Happy Clients" },
];

export default function Skills() {
  return (
    <section id="skills" className="py-28 bg-slate-950">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-cyan-400 uppercase tracking-[4px] text-center font-semibold">
          MY SKILLS
        </p>

        <h2 className="text-5xl font-bold text-center mt-4">
          Technologies I <span className="text-cyan-400">Work With</span>
        </h2>

        <p className="text-gray-400 max-w-2xl mx-auto text-center mt-6">
          WordPress and Shopify are my core strengths. I also build custom
          websites with PHP, Laravel, React and Next.js.
        </p>

        <div className="flex flex-wrap justify-center gap-5 mt-12">
          {skills.map((skill) => (
            <div
              key={skill.name}
              className="group w-[calc(50%_-_10px)] sm:w-[calc(33.333%_-_14px)] md:w-[calc(25%_-_15px)] lg:w-[calc(20%_-_16px)] bg-white/5 border border-white/10 backdrop-blur-xl rounded-2xl p-6 flex flex-col items-center justify-center hover:border-cyan-400 hover:bg-cyan-400/10 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(34,211,238,0.2)]"
            >
              <div
                className="text-5xl text-cyan-400 group-hover:scale-125 group-hover:rotate-6 transition duration-300"
                aria-hidden="true"
              >
                {skill.icon}
              </div>

              <h3 className="mt-4 text-center text-white font-medium text-sm">
                {skill.name}
              </h3>
            </div>
          ))}
        </div>

        {/* Bottom Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mt-24">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-5xl font-bold text-cyan-400">{stat.value}</p>
              <p className="text-gray-400 mt-2">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
