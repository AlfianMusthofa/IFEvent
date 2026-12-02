import { ArrowUpRight, MoveUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import facebook from "../assets/icons/facebook.png";
import instagram from "../assets/icons/instagram.png";
import tiktok from "../assets/icons/tiktok.png";
import youtube from "../assets/icons/youtube.png";

const siteLinks = [
  { label: "Home", to: "/" },
  { label: "Events", to: "/events" },
  { label: "Articles", to: "/article" },
  { label: "About us", to: "/about" },
  { label: "Partners", to: "/partners" },
];

const socialLinks = [
  { label: "Facebook", image: facebook },
  { label: "Instagram", image: instagram },
  { label: "YouTube", image: youtube },
  { label: "TikTok", image: tiktok },
];

const information = [
  { label: "Help Center", to: "/" },
  { label: "Privacy Policy", to: "/" },
  { label: "Terms and Conditions", to: "/" },
];

const customer = [
  { label: "Instagram: @elevateapp", to: "/" },
  { label: "email: cs@elevateapp.com", to: "/" },
];

const Footer = () => (
  <footer
    className="bg-[#171715] text-white"
    style={{ backgroundColor: "#171715", color: "#ffffff" }}
  >
    <div className="mx-auto max-w-7xl px-5 pb-8 pt-12 sm:px-8 sm:pt-16 lg:px-12 lg:pt-20">
      <div
        className="grid gap-10 border-b border-white/15 pb-12 sm:pb-14 lg:gap-16"
        style={{
          gridTemplateColumns:
            "repeat(auto-fit, minmax(min(100%, 220px), 1fr))",
        }}
      >
        <div>
          <Link
            to="/"
            className="group inline-flex items-center gap-3"
            aria-label="ElevateHub home"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-yellow-primer text-xl font-bold text-black transition-transform group-hover:-rotate-6">
              E
            </span>
            <span className="text-2xl font-semibold tracking-tight">
              Elevate<span className="text-yellow-primer">Hub</span>
            </span>
          </Link>
          <p className="mt-5 max-w-md text-sm leading-7 text-white/60 sm:text-base">
            An educational event platform for practical seminars, training,
            career development, and technology insights.
          </p>
          <div className="mt-6 flex flex-wrap gap-2.5">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href="#"
                aria-label={social.label}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 transition hover:border-yellow-primer hover:bg-yellow-primer"
              >
                <img
                  src={social.image}
                  alt=""
                  className="h-5 w-5 object-contain"
                />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-yellow-primer">
            Explore
          </h2>
          <nav
            aria-label="Footer navigation"
            className="mt-5 flex flex-col items-start gap-3.5"
          >
            {siteLinks.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="group inline-flex items-center gap-1.5 text-sm text-white/65 transition hover:text-white"
              >
                {item.label}
                <ArrowUpRight
                  size={13}
                  className="opacity-0 transition group-hover:opacity-100"
                />
              </Link>
            ))}
          </nav>
        </div>
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-yellow-primer">
            INFORMATION
          </h2>
          <nav
            aria-label="Footer navigation"
            className="mt-5 flex flex-col items-start gap-3.5"
          >
            {information.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="group inline-flex items-center gap-1.5 text-sm text-white/65 transition hover:text-white"
              >
                {item.label}
                <ArrowUpRight
                  size={13}
                  className="opacity-0 transition group-hover:opacity-100"
                />
              </Link>
            ))}
          </nav>
        </div>
        <div>
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-yellow-primer">
              CUSTOMER SERVICE
            </h2>
            <nav
              aria-label="Footer navigation"
              className="mt-5 flex flex-col items-start gap-3.5"
            >
              {customer.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="group inline-flex items-center gap-1.5 text-sm text-white/65 transition hover:text-white"
                >
                  {item.label}
                  <ArrowUpRight
                    size={13}
                    className="opacity-0 transition group-hover:opacity-100"
                  />
                </Link>
              ))}
            </nav>
          </div>
          <div className="mt-5">
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-yellow-primer">
              ELEVATEHUB OFFICE
            </h2>
            <p className=" text-sm text-white/65 mt-5 leading-7">
              Setiabudi Atrium Lt. 4 Unit 406 Kuningan, Setiabudi, Kota Jakarta
              Selatan 12920
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-4 pt-6 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} ElevateHub. All rights reserved.</p>
        <a
          href="#top"
          className="inline-flex items-center gap-2 self-start transition hover:text-yellow-primer sm:self-auto"
        >
          Back to top <MoveUpRight size={14} />
        </a>
      </div>
    </div>
  </footer>
);

export default Footer;
