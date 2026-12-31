"use client";
import { useState } from "react";
import { tutors, subjects } from "@/lib/tutors";
import TutorCard from "./TutorCard";

const levels = ["School", "College", "Professional"];
const modes = ["Online", "In person", "Hybrid"];
const MAX_PRICE = Math.max(...tutors.map((t) => t.price));
const sorters = {
  rating: (a, b) => b.rating - a.rating,
  low: (a, b) => a.price - b.price,
  high: (a, b) => b.price - a.price,
  experience: (a, b) => b.experience - a.experience,
};
const empty = { q: "", subjects: [], level: "", modes: [], price: MAX_PRICE, rating: 0 };

export default function TutorDirectory({ initialQuery = "", initialSubject = "" }) {
  const [f, setF] = useState({ ...empty, q: initialQuery, subjects: subjects.includes(initialSubject) ? [initialSubject] : [] });
  const [sort, setSort] = useState("rating");
  const [showFilters, setShowFilters] = useState(false);

  const set = (key, value) => setF((prev) => ({ ...prev, [key]: value }));
  const toggle = (key, value) =>
    setF((prev) => ({ ...prev, [key]: prev[key].includes(value) ? prev[key].filter((v) => v !== value) : [...prev[key], value] }));

  const q = f.q.trim().toLowerCase();
  const results = tutors
    .filter((t) =>
      (!q || [t.name, t.subject, t.city, t.bio, t.role].join(" ").toLowerCase().includes(q)) &&
      (!f.subjects.length || f.subjects.includes(t.subject)) &&
      (!f.level || t.levels.includes(f.level)) &&
      (!f.modes.length || f.modes.includes(t.mode)) &&
      t.price <= f.price &&
      t.rating >= f.rating)
    .sort(sorters[sort]);

  const checks = (key, options) => options.map((o) => (
    <div className="form-check" key={o}>
      <input className="form-check-input" type="checkbox" id={`${key}-${o}`} checked={f[key].includes(o)} onChange={() => toggle(key, o)} />
      <label className="form-check-label" htmlFor={`${key}-${o}`}>{o}</label>
    </div>
  ));

  return (
    <div className="row g-4">
      <aside className="col-lg-3" aria-label="Search filters">
        <button className="btn btn-ghost w-100 d-lg-none mb-3" aria-expanded={showFilters} aria-controls="filters" onClick={() => setShowFilters(!showFilters)}>
          <i className="bi bi-sliders me-2" aria-hidden="true" />{showFilters ? "Hide filters" : "Show filters"}
        </button>
        <div id="filters" className={`lux-card filters ${showFilters ? "" : "d-none d-lg-block"}`}>
          <label htmlFor="q" className="eyebrow mb-2">Search</label>
          <input id="q" type="search" className="form-control mb-4" placeholder="Name, subject, city…" value={f.q} onChange={(e) => set("q", e.target.value)} />

          <fieldset className="mb-4"><legend className="eyebrow">Subject</legend>{checks("subjects", subjects)}</fieldset>

          <label htmlFor="level" className="eyebrow mb-2">Level</label>
          <select id="level" className="form-select mb-4" value={f.level} onChange={(e) => set("level", e.target.value)}>
            <option value="">Any level</option>
            {levels.map((l) => <option key={l}>{l}</option>)}
          </select>

          <fieldset className="mb-4"><legend className="eyebrow">Mode</legend>{checks("modes", modes)}</fieldset>

          <label htmlFor="price" className="eyebrow">Max price: ${f.price}/hr</label>
          <input id="price" type="range" className="form-range mb-4" min="15" max={MAX_PRICE} step="5" value={f.price} onChange={(e) => set("price", Number(e.target.value))} />

          <label htmlFor="rating" className="eyebrow mb-2">Rating</label>
          <select id="rating" className="form-select mb-4" value={f.rating} onChange={(e) => set("rating", Number(e.target.value))}>
            <option value="0">Any rating</option>
            <option value="4.5">4.5 and up</option>
            <option value="4.8">4.8 and up</option>
          </select>

          <button className="btn btn-ghost w-100" onClick={() => setF(empty)}>Reset filters</button>
        </div>
      </aside>

      <div className="col-lg-9">
        <div className="d-flex flex-wrap gap-2 justify-content-between align-items-center mb-3">
          <p className="mb-0 text-muted-x" aria-live="polite">{results.length} tutor{results.length === 1 ? "" : "s"} found</p>
          <select aria-label="Sort tutors" className="form-select w-auto" value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="rating">Top rated</option>
            <option value="low">Price: low to high</option>
            <option value="high">Price: high to low</option>
            <option value="experience">Most experienced</option>
          </select>
        </div>
        {results.length ? (
          <div className="row g-4">
            {results.map((t) => <div className="col-md-6 col-xl-4" key={t.id}><TutorCard tutor={t} /></div>)}
          </div>
        ) : (
          <div className="lux-card text-center">
            <h2 className="h4">No match yet</h2>
            <p className="text-muted-x">Try a broader search or a higher budget.</p>
            <button className="btn btn-gold" onClick={() => setF(empty)}>Reset filters</button>
          </div>
        )}
      </div>
    </div>
  );
}
