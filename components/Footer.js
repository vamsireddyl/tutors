import Link from "next/link";

const columns = [
  ["Explore", [["/tutors", "Find tutors"], ["/about", "About"], ["/#why-us", "Why us"], ["/#how", "How it helps"]]],
  ["Students", [["/student/register", "Register"], ["/student/login", "Log in"]]],
  ["Tutors", [["/tutor/register", "Register"], ["/tutor/login", "Log in"]]],
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="row g-4">
          <div className="col-lg-6">
            <div className="brand">Mentora<span className="gold">.</span></div>
            <p className="text-muted-x mt-2">Where curious students meet generous teachers.</p>
          </div>
          {columns.map(([title, items]) => (
            <div className="col-4 col-lg-2" key={title}>
              <h2 className="eyebrow">{title}</h2>
              <ul className="list-unstyled mt-3">
                {items.map(([href, label]) => <li className="mb-2" key={href}><Link href={href}>{label}</Link></li>)}
              </ul>
            </div>
          ))}
        </div>
        <p className="text-muted-x small border-top pt-4 mt-4 mb-0">© {new Date().getFullYear()} Mentora. Demo site with sample data.</p>
      </div>
    </footer>
  );
}
