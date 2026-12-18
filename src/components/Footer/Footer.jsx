import "./Footer.css";

const links = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Journey", href: "#journey" },
  { label: "Work", href: "#work" },
  { label: "Contact", href: "#contact" },
];

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-top">
        <p className="footer-role">
          <strong>Rohit Nigam</strong> | Web Developer | WordPress, Shopify
          &amp; eCommerce
        </p>
        <p className="footer-location">
          Noida, India · Open to Web Developer roles in Dubai, UAE
        </p>

        <nav className="footer-links" aria-label="Footer navigation">
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
          <a href="#home">Back to top ↑</a>
        </nav>
      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} <strong>Rohit Nigam</strong>. All Rights
          Reserved.
        </p>

        <p>
          Designed &amp; developed with ❤️ using React • Thanks for visiting my
          portfolio.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
