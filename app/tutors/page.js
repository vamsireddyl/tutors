import TutorDirectory from "@/components/TutorDirectory";

export const metadata = { title: "Find tutors" };

export default async function TutorsPage({ searchParams }) {
  const { q = "", subject = "" } = await searchParams;
  return (
    <div className="container py-5">
      <p className="eyebrow">The directory</p>
      <h1 className="mb-4">Find your <span className="gold fst-italic">perfect</span> tutor</h1>
      <TutorDirectory key={`${q}|${subject}`} initialQuery={String(q)} initialSubject={String(subject)} />
    </div>
  );
}
