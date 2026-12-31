"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [["/", "Home"], ["/tutors", "Find Tutors"], ["/about", "About"], ["/tutor/register", "Teach with us"]];

export default function Navbar() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <header className="site-nav">
      <nav className="navbar navbar-expand-lg container" aria-label="Main">
        <Link href="/" className="brand" onClick={close}>Mentora<span className="gold">.</span></Link>
        <button className="navbar-toggler" type="button" aria-expanded={open} aria-controls="nav-menu" aria-label="Toggle navigation" onClick={() => setOpen(!open)}>
          <span className="navbar-toggler-icon" />
        </button>
        <div id="nav-menu" className={`collapse navbar-collapse ${open ? "show" : ""}`}>
          <ul className="navbar-nav mx-auto">
            {links.map(([href, label]) => (
              <li className="nav-item" key={href}>
                <Link href={href} onClick={close} className={`nav-link px-2 mx-lg-2 ${path === href ? "active" : ""}`}>{label}</Link>
              </li>
            ))}
          </ul>
          <div className="d-flex gap-2 py-2 py-lg-0">
            <Link href="/student/login" onClick={close} className="btn btn-ghost btn-sm">Student login</Link>
            <Link href="/tutor/login" onClick={close} className="btn btn-gold btn-sm">Tutor login</Link>
          </div>
        </div>
      </nav>
    </header>
  );
}
