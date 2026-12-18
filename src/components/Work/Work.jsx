import { FaExternalLinkAlt } from "react-icons/fa";

// To show real screenshots, save images in src/assets/projects/,
// import them here, and set the "image" field of each project:
// import madHats from "../assets/projects/mad-hats.webp";

const projects = [
  {
    name: "Mad Hats",
    platform: "Shopify",
    description:
      "Custom-theme online store for an Australian custom headwear supplier.",
    tags: ["Shopify", "Custom Theme", "eCommerce"],
    url: "https://madhats.com.au/",
    image: null, // madHats
  },
  {
    name: "Wigs4All",
    platform: "Shopify",
    description:
      "Custom-designed online store for a wig and hair product boutique.",
    tags: ["Shopify", "Custom Design", "eCommerce"],
    url: "https://wigs4all.com/",
    image: null,
  },
  {
    name: "Wendy Newman Photography",
    platform: "WordPress",
    description:
      "Custom theme for a photography studio website with a portfolio showcase.",
    tags: ["WordPress", "Custom Theme", "Portfolio"],
    url: "https://wendynewmanphotography.com/",
    image: null,
  },
  {
    name: "Ride With Tony",
    platform: "Next.js",
    description:
      "Vehicle sales website that fetches vehicle listings from a Python API.",
    tags: ["Next.js", "Python API", "Vehicle Listings"],
    url: "https://ridewithtony.com/",
    image: null,
  },
  {
    name: "SKS Tech Solution",
    platform: "Laravel",
    description:
      "Company website for a digital marketing and technology agency.",
    tags: ["Laravel", "PHP", "Business Website"],
    url: "https://www.skstechsolution.com/",
    image: null,
  },
  {
    name: "LawMate Germany",
    platform: "OpenCart",
    description:
      "German-language eCommerce store for a security equipment distributor, built on a customised OpenCart theme as a freelance project.",
    tags: ["OpenCart", "Custom Theme", "eCommerce", "Freelance"],
    url: "https://www.lawmate.com.de/",
    image: null,
  },
];

function ProjectCard({ project }) {
  return (
    <article className="w-full md:w-[calc(50%_-_14px)] lg:w-[calc(33.333%_-_19px)] bg-white/5 border border-white/10 backdrop-blur-xl rounded-2xl overflow-hidden text-left hover:border-cyan-400 hover:-translate-y-2 transition-all duration-300 hover:shadow-[0_20px_40px_rgba(34,211,238,0.15)] flex flex-col">
      {/* Image or placeholder */}
      {project.image ? (
        <img
          src={project.image}
          alt={`${project.name} website screenshot`}
          loading="lazy"
          className="h-48 w-full object-cover"
        />
      ) : (
        <div
          className="h-48 w-full bg-gradient-to-br from-cyan-500/20 to-slate-800 flex items-center justify-center text-cyan-400 text-4xl font-bold"
          aria-hidden="true"
        >
          {project.platform}
        </div>
      )}

      <div className="p-6 flex flex-col flex-1">
        <h3 className="text-2xl font-bold text-white">{project.name}</h3>

        <p className="text-gray-400 mt-3 leading-7 flex-1">
          {project.description}
        </p>

        <ul className="flex flex-wrap gap-2 mt-4">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="text-xs text-cyan-400 border border-cyan-400/40 rounded-full px-3 py-1"
            >
              {tag}
            </li>
          ))}
        </ul>

        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Visit ${project.name} website (opens in a new tab)`}
          className="inline-flex items-center gap-2 mt-6 text-cyan-400 font-semibold hover:text-cyan-300 transition"
        >
          Visit Website
          <FaExternalLinkAlt className="text-xs" />
        </a>
      </div>
    </article>
  );
}

export default function Work() {
  return (
    <section id="work" className="py-28 bg-slate-950">
      <div className="max-w-7xl mx-auto px-6 text-center">
        {/* Heading */}
        <p className="text-cyan-400 uppercase tracking-[4px] font-semibold">
          My Portfolio
        </p>

        <h2 className="text-5xl font-bold mt-4 text-white">
          Featured <span className="text-cyan-400">Projects</span>
        </h2>

        <p className="text-gray-400 max-w-3xl mx-auto mt-6 leading-8">
          A selection of live websites and eCommerce stores I built for clients,
          using WordPress, Shopify, OpenCart, Laravel and Next.js.
        </p>

        {/* Project Cards */}
        <div className="flex flex-wrap justify-center gap-7 mt-14">
          {projects.map((project) => (
            <ProjectCard key={project.name} project={project} />
          ))}
        </div>

        {/* Full Portfolio Button */}
        <div className="flex justify-center mt-14">
          <a
            href="/Web-Portfolio.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-cyan-500 text-black px-8 py-4 rounded-full font-semibold hover:bg-cyan-400 hover:scale-105 transition duration-300"
          >
            View Full Portfolio (PDF)
            <FaExternalLinkAlt className="text-sm" />
          </a>
        </div>
      </div>
    </section>
  );
}
