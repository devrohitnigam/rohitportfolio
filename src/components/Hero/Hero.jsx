import { Typewriter } from "react-simple-typewriter";
import cvFile from "../assets/Rohit-Nigam-Web-Developer-CV.pdf";
import "./Hero.css";

const Hero = () => {
  return (
    <section className="hero" id="home">
      {/* Background Icons (decorative) */}
      <div className="bg-icons" aria-hidden="true">
        <span>&lt;/&gt;</span>
        <span>{`{ }`}</span>
        <span>⚛</span>
        <span>&lt;div&gt;</span>
        <span>JS</span>
        <span>CSS</span>
      </div>

      <div className="container pt-30">
        <div className="hero-content">
          <p className="hero-subtitle">
            👋 Hi, I'm <span>Rohit Nigam</span>
          </p>

          <h1 className="hero-title">
            <span className="sr-only">
              Rohit Nigam, Web Developer for WordPress, Shopify and eCommerce.{" "}
            </span>
            I Build
            <br />
            <span className="typing">
              <Typewriter
                words={[
                  "WordPress Websites",
                  "Shopify eCommerce Stores",
                  "Custom Laravel Websites",
                  "React & Next.js Apps",
                ]}
                loop={0}
                cursor
                cursorStyle="|"
                typeSpeed={90}
                deleteSpeed={60}
                delaySpeed={1800}
              />
            </span>
          </h1>

          <p className="hero-role">
            Web Developer | WordPress, Shopify & eCommerce Websites | Laravel, React & Next.js | SEO | 4+ Years Experience.
          </p>

          <p className="hero-description">
            I have 4+ years of agency experience building fast, responsive,
            SEO-friendly websites and online stores for business clients.
            Open to Web Developer roles in Dubai, UAE.
          </p>

          <div className="hero-btns">
            <a href="#work" className="primary-btn">
              View Projects
            </a>
                        <a
              href={cvFile}
              className="secondary-btn"
              download="Rohit-Nigam-Web-Developer-CV.pdf"
            >
              Download CV
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
