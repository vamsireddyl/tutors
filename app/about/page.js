import Link from "next/link";
import Reveal from "@/components/Reveal";

export const metadata = { title: "About" };

const values = [
  ["bi-lightbulb", "Curiosity first", "The best lessons begin with a question the student actually cares about."],
  ["bi-eye", "Clarity", "Rates, experience and teaching mode are visible before anyone commits."],
  ["bi-heart", "Respect for teachers", "Tutors, mentors and trainers deserve a place that presents their craft well."],
];

export default function About() {
  return (
    <>
      <section className="hero">
        <div className="container text-center">
          <p className="eyebrow">About Mentora</p>
          <h1>Every learner has a <span className="gold fst-italic">teacher</span> out there</h1>
          <p className="lead text-muted-x mx-auto mt-4" style={{ maxWidth: 640 }}>
            Mentora is a meeting place between people who want to learn and people who love to teach.
          </p>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="row g-5">
            <Reveal className="col-lg-5">
              <p className="eyebrow">Our mission</p>
              <h2>Make the right connection easy</h2>
            </Reveal>
            <Reveal className="col-lg-7" delay={150}>
              <p className="text-muted-x">Finding a good tutor often depends on who you happen to know. We want it to depend on what you want to learn, what suits your budget and how you like to study.</p>
              <p className="text-muted-x mb-0">For teachers, it is a simple way to say what they offer and be found by students who are looking for exactly that.</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="text-center mb-5">What we value</h2>
          <div className="row g-4">
            {values.map(([icon, title, text], i) => (
              <div className="col-md-4" key={title}>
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
          <Reveal className="cta mt-5">
            <h2>Ready when you are</h2>
            <div className="d-flex flex-wrap justify-content-center gap-3 mt-4">
              <Link href="/tutors" className="btn btn-gold">Find a tutor</Link>
              <Link href="/tutor/register" className="btn btn-ghost">Become a tutor</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
