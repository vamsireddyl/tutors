"use client";
import Link from "next/link";
import { useState } from "react";
import { subjects } from "@/lib/tutors";

// Front-end only: forms validate and confirm, but send and store nothing.
// Wire each submit handler to your auth API when it exists.
const copy = {
  student: { label: "Student", other: "tutor", login: "Welcome back, learner", register: "Start learning" },
  tutor: { label: "Tutor", other: "student", login: "Welcome back, mentor", register: "Start teaching" },
};

function Field({ id, label, as = "input", children, ...props }) {
  const Tag = as;
  return (
    <div className="mb-3">
      <label htmlFor={id} className="form-label">{label}</label>
      <Tag id={id} name={id} className={as === "select" ? "form-select" : "form-control"} required {...props}>{children}</Tag>
    </div>
  );
}

function Shell({ role, title, subtitle, done, children, footer }) {
  return (
    <div className="auth-wrap">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-8 col-lg-6 col-xl-5">
            <div className="lux-card" style={{ transform: "none" }}>
              <p className="eyebrow mb-2">{copy[role].label} account</p>
              <h1 className="h2">{title}</h1>
              <p className="text-muted-x">{subtitle}</p>
              {done ? <div role="status" className="alert alert-warning mb-3">{done}</div> : children}
              <div className="text-center small text-muted-x mt-3">{footer}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function LoginForm({ role }) {
  const [done, setDone] = useState("");
  const [show, setShow] = useState(false);
  return (
    <Shell role={role} title={copy[role].login} subtitle="Log in to continue."
      done={done && "Your details are valid. Sign-in is not connected yet, so you have not been logged in."}
      footer={<>
        New here? <Link href={`/${role}/register`}>Create an account</Link><br />
        Are you a {copy[role].other}? <Link href={`/${copy[role].other}/login`}>Log in here</Link>
      </>}>
      <form onSubmit={(e) => { e.preventDefault(); setDone("y"); }}>
        <Field id="email" label="Email" type="email" autoComplete="email" />
        <Field id="password" label="Password" type={show ? "text" : "password"} autoComplete="current-password" />
        <div className="d-flex justify-content-between small mb-3">
          <label className="form-check"><input type="checkbox" className="form-check-input" onChange={(e) => setShow(e.target.checked)} /> Show password</label>
          <Link href={`/${role}/forgot-password`}>Forgot password?</Link>
        </div>
        <button className="btn btn-gold w-100">Log in</button>
      </form>
    </Shell>
  );
}

export function RegisterForm({ role }) {
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  const submit = (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    if (data.get("password") !== data.get("confirm")) return setError("Passwords do not match.");
    setError("");
    setDone(true);
  };
  return (
    <Shell role={role} title={copy[role].register}
      subtitle={role === "tutor" ? "Tell students what you teach." : "Create a free account and find your tutor."}
      done={done && "Your details are valid. Registration is not connected yet, so no account was created."}
      footer={<>Already registered? <Link href={`/${role}/login`}>Log in</Link></>}>
      <form onSubmit={submit}>
        <Field id="name" label="Full name" autoComplete="name" />
        <Field id="email" label="Email" type="email" autoComplete="email" />
        {role === "tutor" ? (
          <>
            <div className="row g-3">
              <div className="col-sm-6">
                <Field id="subject" label="Subject" as="select" defaultValue="">
                  <option value="" disabled>Choose…</option>
                  {[...subjects, "Other"].map((s) => <option key={s}>{s}</option>)}
                </Field>
              </div>
              <div className="col-sm-6"><Field id="rate" label="Hourly rate (USD)" type="number" min="1" /></div>
            </div>
            <Field id="experience" label="Years of experience" type="number" min="0" max="60" />
            <Field id="bio" label="Short bio" as="textarea" rows="3" maxLength="300" />
          </>
        ) : (
          <Field id="level" label="I am learning at" as="select" defaultValue="">
            <option value="" disabled>Choose…</option>
            <option>School</option><option>College</option><option>Professional</option>
          </Field>
        )}
        <Field id="password" label="Password (8+ characters)" type="password" minLength="8" autoComplete="new-password" />
        <Field id="confirm" label="Confirm password" type="password" minLength="8" autoComplete="new-password" />
        {error && <p role="alert" className="text-danger small">{error}</p>}
        <div className="form-check small mb-3">
          <input id="terms" type="checkbox" className="form-check-input" required />
          <label htmlFor="terms" className="form-check-label">I agree to the terms of use and privacy policy.</label>
        </div>
        <button className="btn btn-gold w-100">Create account</button>
      </form>
    </Shell>
  );
}

export function ForgotForm({ role }) {
  const [done, setDone] = useState(false);
  return (
    <Shell role={role} title="Forgot your password?" subtitle="Enter your email and we will send a reset link."
      done={done && "Email delivery is not connected yet, so no reset link was sent."}
      footer={<Link href={`/${role}/login`}>← Back to log in</Link>}>
      <form onSubmit={(e) => { e.preventDefault(); setDone(true); }}>
        <Field id="email" label="Email" type="email" autoComplete="email" />
        <button className="btn btn-gold w-100">Send reset link</button>
      </form>
    </Shell>
  );
}
