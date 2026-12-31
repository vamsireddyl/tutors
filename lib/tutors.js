// Sample data. Replace with a database or API call when a backend exists.
export const tutors = [
  { id: 1, name: "Ananya Rao", role: "Teacher", subject: "Mathematics", levels: ["School", "College"], mode: "Online", price: 25, rating: 4.9, experience: 8, city: "Hyderabad", bio: "Turns calculus anxiety into calculus curiosity, one graph at a time." },
  { id: 2, name: "Marcus Bell", role: "Mentor", subject: "Programming", levels: ["College", "Professional"], mode: "Online", price: 45, rating: 4.8, experience: 11, city: "Austin", bio: "Software engineer mentoring on Python, JavaScript and system design." },
  { id: 3, name: "Sofia Marín", role: "Teacher", subject: "Languages", levels: ["School", "College", "Professional"], mode: "Hybrid", price: 20, rating: 4.7, experience: 6, city: "Madrid", bio: "Conversational Spanish with plenty of role-play and very little rote." },
  { id: 4, name: "Kenji Watanabe", role: "Trainer", subject: "Music", levels: ["School", "Professional"], mode: "In person", price: 35, rating: 5.0, experience: 14, city: "Osaka", bio: "Piano and music theory for beginners and returning players." },
  { id: 5, name: "Priya Nair", role: "Teacher", subject: "Science", levels: ["School"], mode: "Online", price: 18, rating: 4.6, experience: 5, city: "Kochi", bio: "Physics and chemistry explained with kitchen-table experiments." },
  { id: 6, name: "Daniel Okafor", role: "Trainer", subject: "Business", levels: ["Professional"], mode: "Hybrid", price: 60, rating: 4.9, experience: 12, city: "Lagos", bio: "Pitching, presentation and leadership training for working people." },
  { id: 7, name: "Elena Petrova", role: "Mentor", subject: "Design", levels: ["College", "Professional"], mode: "Online", price: 40, rating: 4.8, experience: 9, city: "Sofia", bio: "Portfolio reviews and product design mentorship with honest feedback." },
  { id: 8, name: "Omar Haddad", role: "Teacher", subject: "Mathematics", levels: ["School"], mode: "In person", price: 22, rating: 4.5, experience: 4, city: "Amman", bio: "Patient exam preparation for algebra and geometry." },
  { id: 9, name: "Grace Lin", role: "Mentor", subject: "Programming", levels: ["School", "College"], mode: "Hybrid", price: 30, rating: 4.7, experience: 7, city: "Singapore", bio: "First-time coders welcome. We build small games while we learn." },
];

export const subjects = [...new Set(tutors.map((t) => t.subject))].sort();
export const initials = (name) => name.split(" ").map((w) => w[0]).join("").slice(0, 2);
