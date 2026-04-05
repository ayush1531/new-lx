const footerLinks = [
  {
    title: "Help",
    links: ["FAQs", "Product Care", "Stores", "Contact Us"],
  },
  {
    title: "Services",
    links: ["Repairs", "Personalisation", "Art of Gifting", "Download the App"],
  },
  {
    title: "About Louis Vuitton",
    links: ["Fashion Shows", "Arts & Culture", "La Maison", "Sustainability"],
  },
];

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-16">
          {/* Brand */}
          <div>
            <h3 className="font-heading text-lg tracking-luxury uppercase mb-6">
              Louis Vuitton
            </h3>
            <p className="text-sm opacity-70 leading-relaxed font-body">
              Since 1854, Louis Vuitton has brought unique designs to the world, combining innovation with style and always aiming for the finest quality.
            </p>
          </div>

          {footerLinks.map((section) => (
            <div key={section.title}>
              <h4 className="text-xs tracking-luxury uppercase mb-6 font-body font-medium">
                {section.title}
              </h4>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm opacity-70 hover:opacity-100 transition-opacity font-body"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-primary-foreground/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs opacity-50 font-body">
            © {new Date().getFullYear()} Louis Vuitton — All rights reserved. This is a demo clone.
          </p>
          <div className="flex gap-6">
            {["Legal Notice", "Privacy Policy", "Cookies"].map((item) => (
              <a key={item} href="#" className="text-xs opacity-50 hover:opacity-100 transition-opacity font-body">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
