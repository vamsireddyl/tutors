"use client";
import { useRef, useState } from "react";
import { initials } from "@/lib/tutors";

export default function TutorCard({ tutor }) {
  const dialog = useRef(null);
  const [sent, setSent] = useState(false);
  const first = tutor.name.split(" ")[0];
  const titleId = `connect-${tutor.id}`;

  const open = () => { setSent(false); dialog.current.showModal(); };
  const submit = (e) => { e.preventDefault(); setSent(true); };

  return (
    <article className="lux-card d-flex flex-column">
      <div className="d-flex gap-3 align-items-center">
        <span className="avatar" aria-hidden="true">{initials(tutor.name)}</span>
        <div>
          <h3 className="h5 mb-1">{tutor.name}</h3>
          <div className="small gold">{tutor.subject} {tutor.role.toLowerCase()}</div>
        </div>
      </div>
      <p className="text-muted-x small mt-3 flex-grow-1">{tutor.bio}</p>
      <div className="d-flex flex-wrap gap-2 mb-3">
        <span className="chip">{tutor.mode}</span>
        <span className="chip">{tutor.city}</span>
        <span className="chip">{tutor.experience} yrs</span>
        {tutor.levels.map((l) => <span className="chip" key={l}>{l}</span>)}
      </div>
      <div className="d-flex justify-content-between align-items-center">
        <div>
          <div className="serif fs-4">${tutor.price}<span className="fs-6 text-muted-x">/hr</span></div>
          <div className="small"><i className="bi bi-star-fill gold" aria-hidden="true" /> {tutor.rating.toFixed(1)}</div>
        </div>
        <button className="btn btn-gold btn-sm" onClick={open}>Connect</button>
      </div>

      <dialog ref={dialog} className="connect" aria-labelledby={titleId}>
        <div className="d-flex justify-content-between align-items-start mb-3">
          <h2 className="h4 mb-0" id={titleId}>Say hello to {first}</h2>
          <button type="button" className="btn-close" aria-label="Close" onClick={() => dialog.current.close()} />
        </div>
        {sent ? (
          <p role="status" className="mb-0">Your request looks good. This is a demo, so nothing was actually sent to {first}.</p>
        ) : (
          <form onSubmit={submit}>
            <label className="form-label" htmlFor={`${titleId}-name`}>Your name</label>
            <input id={`${titleId}-name`} className="form-control mb-3" required />
            <label className="form-label" htmlFor={`${titleId}-email`}>Email</label>
            <input id={`${titleId}-email`} type="email" className="form-control mb-3" required />
            <label className="form-label" htmlFor={`${titleId}-msg`}>What would you like to learn?</label>
            <textarea id={`${titleId}-msg`} className="form-control mb-4" rows="3" required />
            <button className="btn btn-gold w-100">Send request</button>
          </form>
        )}
      </dialog>
    </article>
  );
}
