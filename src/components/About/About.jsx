import aboutImg from "../../assets/dp.jpeg";
import "./About.css";

const About = () => {
  return (
    <section className="about" id="about">
      <div className="container about-container">
        <div className="about-image">
          <img
            src={aboutImg}
            alt="Rohit Nigam, Web Developer from Noida, India"
            loading="lazy"
          />
        </div>

        <div className="about-content">
          <span className="section-tag">About Me</span>

          <h2>
            <strong>
              Web Developer Who Builds eCommerce Stores and Business Websites
              That Rank and Convert
            </strong>
          </h2>

          <p>
            Hello! I'm <strong>Rohit Nigam</strong>, a Web Developer with 4+
            years of agency experience. I build WordPress and Shopify websites,
            including custom themes, WooCommerce stores and plugin features,
            and develop custom solutions with Laravel, React and Next.js.
          </p>

          <p>
            I focus on technical SEO, speed and responsive design, so websites
            load fast, work on every device and bring real business results. I'm
            based in Noida, India, and open to Web Developer roles in Dubai,
            UAE.
          </p>

          <div className="about-info">
            <div>
              <h3><strong>Experience</strong></h3>
              <p>4+ Years</p>
            </div>

            <div>
              <h3><strong>Projects</strong></h3>
              <p>100+ Completed</p>
            </div>

            <div>
              <h3><strong>Clients</strong></h3>
              <p>70+ Happy Clients</p>
            </div>
          </div>

          <a href="#contact" className="about-btn">
            Contact Me
          </a>
        </div>
      </div>
    </section>
  );
};

export default About;
