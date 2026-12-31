import Link from "next/link";
import Reveal from "@/components/Reveal";
import TutorCard from "@/components/TutorCard";
import { tutors, subjects, initials } from "@/lib/tutors";

const why = [
  ["bi-gem", "Profiles with substance", "Subject, experience, rate and teaching style, all up front before you say hello."],
  ["bi-funnel", "Search that fits you", "Filter by subject, level, budget and whether you want to meet online or in person."],
  ["bi-chat-heart", "Direct connection", "Send a request straight to the tutor you like and tell them your goal."],
  ["bi-people", "Built for both sides", "Students find guidance. Tutors, mentors and trainers find people eager to learn."],
];

const steps = {
  "For students": [["Discover", "Search tutors by subject, budget and mode."], ["Connect", "Send a request describing what you want to learn."], ["Grow", "Agree on a schedule and start learning."]],
  "For tutors": [["Register", "Create a profile with your subject and rate."], ["Get found", "Appear in the directory when students search."], ["Teach", "Reply to requests and build your practice."]],
};

const hero = [
  [tutors[0], { top: 0, left: "2%", "--tilt": "-6deg" }],
  [tutors[3], { top: 110, right: 0, "--tilt": "5deg", animationDelay: "-2s" }],
  [tutors[1], { bottom: 10, left: "12%", "--tilt": "-2deg", animationDelay: "-4s" }],
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-7">
              <p className="eyebrow">Tutors · Mentors · Trainers · Students</p>
              <h1>
                Great minds,<br />meet your{" "}
                <span className="squiggle">match.
                  <svg viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden="true"><path d="M3 14 Q 40 2, 78 12 T 155 11 T 232 10 T 297 8" /></svg>
                </span>
              </h1>
              <p className="lead text-muted-x my-4" style={{ maxWidth: 520 }}>
                Mentora connects students with the teachers who make things click, and tutors with learners ready to begin.
              </p>
              <form action="/tutors" className="hero-search" role="search">
                <input name="q" type="search" aria-label="Search tutors" placeholder="What do you want to learn?" />
                <button className="btn btn-gold">Search</button>
              </form>
              <p className="small text-muted-x mt-3">Teach something? <Link href="/tutor/register">Become a tutor →</Link></p>
            </div>
            <div className="col-lg-5 d-none d-lg-block" aria-hidden="true">
              <div className="stage">
                <div className="orbit" />
                {hero.map(([t, style]) => (
                  <div className="float-card" style={style} key={t.id}>
                    <div className="d-flex gap-3 align-items-center">
                      <span className="avatar">{initials(t.name)}</span>
                      <div><div className="serif">{t.name}</div><div className="small gold">{t.subject}</div></div>
                    </div>
                    <div className="small text-muted-x mt-3">★ {t.rating.toFixed(1)} · ${t.price}/hr · {t.mode}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <nav className="marquee" aria-label="Browse by subject">
        <div className="marquee-track">
          {[0, 1].map((copy) => (
            <div className="d-flex" key={copy} aria-hidden={copy === 1}>
              {[...subjects, ...subjects].map((s, i) => (
                <Link key={i} href={`/tutors?subject=${encodeURIComponent(s)}`} tabIndex={copy || i >= subjects.length ? -1 : 0}>
                  {s} <span className="gold ms-4">✦</span>
                </Link>
              ))}
            </div>
          ))}
        </div>
      </nav>

      <section className="section" id="why-us">
        <div className="container">
          <Reveal className="text-center mb-5">
            <p className="eyebrow">Why us</p>
            <h2 className="display-6">Learning deserves a little luxury</h2>
          </Reveal>
          <div className="row g-4">
            {why.map(([icon, title, text], i) => (
              <div className="col-sm-6 col-lg-3" key={title}>
                <Reveal className="h-100" delay={i * 100}>
                  <div className="lux-card">
                    <span className="icon-badge"><i className={`bi ${icon}`} aria-hidden="true" /></span>
                    <h3 className="h5 mt-4">{title}</h3>
                    <p className="text-muted-x mb-0">{text}</p>
                  </div>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt" id="how">
        <div className="container">
          <Reveal className="text-center mb-5">
            <p className="eyebrow">How it helps</p>
            <h2 className="display-6">Three steps, either side of the desk</h2>
          </Reveal>
          <div className="row g-4">
            {Object.entries(steps).map(([audience, list], col) => (
              <div className="col-lg-6" key={audience}>
                <Reveal className="h-100" delay={col * 150}>
                  <div className="lux-card">
                    <h3 className="h4 mb-4">{audience}</h3>
                    <ol className="list-unstyled mb-0">
                      {list.map(([title, text], i) => (
                        <li className="d-flex gap-4 mb-4" key={title}>
                          <span className="step-num">{i + 1}</span>
                          <div><h4 className="h6 mb-1">{title}</h4><p className="text-muted-x mb-0">{text}</p></div>
                        </li>
                      ))}
                    </ol>
                  </div>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="d-flex flex-wrap justify-content-between align-items-end gap-3 mb-4">
            <div><p className="eyebrow">Featured</p><h2 className="display-6 mb-0">Meet a few tutors</h2></div>
            <Link href="/tutors" className="btn btn-ghost">View all tutors</Link>
          </Reveal>
          <div className="row g-4">
            {[...tutors].sort((a, b) => b.rating - a.rating).slice(0, 3).map((t, i) => (
              <div className="col-md-4" key={t.id}><Reveal className="h-100" delay={i * 100}><TutorCard tutor={t} /></Reveal></div>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-5">
        <div className="container">
          <Reveal>
            <div className="cta">
              <h2 className="display-5">Your next chapter starts with <span className="gold fst-italic">hello</span></h2>
              <p className="text-muted-x my-4">Join as a student to find guidance, or as a tutor to share yours.</p>
              <div className="d-flex flex-wrap justify-content-center gap-3">
                <Link href="/student/register" className="btn btn-gold">I want to learn</Link>
                <Link href="/tutor/register" className="btn btn-ghost">I want to teach</Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
