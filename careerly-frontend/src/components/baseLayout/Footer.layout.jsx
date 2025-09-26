// src/components/baseLayout/Footer.layout.jsx
import React from "react";
import { useRole } from "../../contexts/RoleContext";
import { Facebook, Twitter, Instagram, Linkedin } from "lucide-react";
import { Link } from "react-router-dom";

const FooterLayout = () => {
  const { role } = useRole(); // get role (admin, recruiter, seeker)

  // Use a slightly darker text for footer in light mode
  const footerTextColor = "var(--color-role-text)";

  return (
    <footer
      className="w-full border-t transition-colors duration-500"
      data-role={role || ""}
      style={{
        backgroundColor: "var(--color-role-surface)",
        borderColor: "var(--color-border)",
        color: footerTextColor,
      }}
    >
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* About Section */}
        <div>
          <h3
            className="text-xl font-bold mb-4"
            style={{ color: "var(--color-role-primary)" }}
          >
            Careerly
          </h3>
          <p className="text-sm" style={{ color: footerTextColor }}>
            Connecting top talent with the best companies worldwide. Build your
            dream career with us!
          </p>
          <div className="flex gap-4 mt-4">
            {[Facebook, Twitter, Instagram, Linkedin].map((Icon, idx) => (
              <a
                key={idx}
                href="#"
                className="transition-colors"
                style={{ color: footerTextColor }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.color = "var(--color-role-primary)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.color = footerTextColor)
                }
              >
                <Icon size={20} />
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            {[
              { label: "Home", path: "/" },
              { label: "Jobs", path: "/jobs" },
              { label: "Resume Builder", path: "/resume-builder" },
              { label: "Contact Us", path: "/contact" },
            ].map((link) => (
              <li key={link.label}>
                <Link
                  to={link.path}
                  className="transition-colors"
                  style={{ color: footerTextColor }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.color = "var(--color-role-primary)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.color = footerTextColor)
                  }
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Resources / Contact */}
        <div>
          <h4 className="text-lg font-semibold mb-4">Resources</h4>
          <ul className="space-y-2 text-sm">
            {[
              { label: "About Us", path: "/about" },
              { label: "Privacy Policy", path: "/privacy" },
              { label: "Terms & Conditions", path: "/terms" },
            ].map((link) => (
              <li key={link.label}>
                <Link
                  to={link.path}
                  className="transition-colors"
                  style={{ color: footerTextColor }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.color = "var(--color-role-primary)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.color = footerTextColor)
                  }
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <a
                href="mailto:support@careerly.com"
                className="transition-colors"
                style={{ color: footerTextColor }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.color = "var(--color-role-primary)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.color = footerTextColor)
                }
              >
                support@careerly.com
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div
        className="border-t py-4 text-center text-sm"
        style={{
          borderColor: "var(--color-border)",
          color: footerTextColor,
        }}
      >
        &copy; {new Date().getFullYear()} Careerly. All rights reserved.
      </div>
    </footer>
  );
};

export default FooterLayout;
