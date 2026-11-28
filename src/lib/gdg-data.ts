export const INSTAGRAM_URL = "https://www.instagram.com/gdg_rvce/";
export const LINKEDIN_URL = "https://in.linkedin.com/company/google-developer-groups-rvce";
export const EMAIL = "gdsc@rvce.edu.in";
export const CHAPTER_URL = "https://gdg.community.dev/gdg-on-campus-rv-college-of-engineering-bengaluru-india/";

export const GDG_COLORS = ["var(--g-blue)", "var(--g-red)", "var(--g-yellow)", "var(--g-green)"] as const;
export const colorAt = (i: number) => GDG_COLORS[i % GDG_COLORS.length] ?? "var(--g-blue)";

export const teamPhoto = (i: number) => `https://i.pravatar.cc/300?img=${(i * 7 + 3) % 70 + 1}`;
export const eventPhoto = (seed: string) => `https://picsum.photos/seed/${encodeURIComponent(seed)}/800/500`;

export type TeamMember = { name: string; role: string; group: "Organizers" | "Leads"; bio: string };
export const team: TeamMember[] = [
  { name: "Prarthana U", role: "GDGoC Organizer", group: "Organizers", bio: "Keeps the chapter moving: partnerships, planning and a calm head before every big event." },
  { name: "Shraddha PS", role: "GDGoC Organizer and GDG RVCE Cloud Lead", group: "Organizers", bio: "Runs the cloud track and loves turning first-time deployers into confident builders." },
  { name: "Sudarshan S Niranjan", role: "GDGoC Organizer and GDG RVCE AIML Lead", group: "Organizers", bio: "Leads the AI/ML vertical, from study jams to hands-on model-building sessions." },
  { name: "Aparna SJ", role: "GDG RVCE Research Lead", group: "Leads", bio: "Guides members from reading papers to writing their first research proposal." },
  { name: "Krish Jeswal", role: "GDG RVCE Research Lead", group: "Leads", bio: "Connects campus curiosity with open research problems and reading groups." },
  { name: "Rishon Thomas Joby", role: "GDG RVCE CP Lead", group: "Leads", bio: "Hosts the weekly problem-solving rounds and contest prep for competitive programmers." },
  { name: "Aniket Kiran Hegde", role: "GDG RVCE Development Lead", group: "Leads", bio: "Shapes the chapter's web and app projects and mentors new developers." },
  { name: "Ibrahim Kasheef", role: "GDG RVCE Cybersecurity Lead", group: "Leads", bio: "Brings CTFs, secure-coding talks and a healthy paranoia to the community." },
  { name: "Avishkar More", role: "GDG RVCE Development Lead", group: "Leads", bio: "Builds in the open and helps members ship their first real project." },
  { name: "Chaitali Jain", role: "GDG RVCE Events Lead", group: "Leads", bio: "Turns ideas into smooth, well-run events, from the first poster to the last thank-you." },
  { name: "Aadhya R", role: "GDG RVCE Open Source Lead", group: "Leads", bio: "Helps members make their first pull request and stay for the second." },
];

export type GdgEvent = {
  id: string; date: string; iso: string; time: string; title: string; tag: string;
  mode: "In person" | "Online"; venue: string; summary: string; upcoming?: boolean;
};
// Sample content: the first entry is a made-up upcoming event to show the featured layout.
export const events: GdgEvent[] = [
  { id: "build-with-gemini", date: "12 Dec 2026", iso: "2026-12-12T10:00:00+05:30", time: "10:00 AM – 1:00 PM IST", title: "Build with Gemini: Ship Your First AI App", tag: "Workshop", mode: "In person", venue: "Seminar Hall, RV College of Engineering, Bengaluru", summary: "A hands-on session where you go from a blank editor to a working AI-powered web app. Bring a laptop; beginners are welcome.", upcoming: true },
  { id: "resume-overleaf", date: "16 Oct 2026", iso: "2026-10-16T10:00:00+05:30", time: "10:00 AM IST", title: "Resume Building with Overleaf & Google AI Studio", tag: "Workshop", mode: "In person", venue: "RV College of Engineering, Bengaluru", summary: "Craft a clean, recruiter-friendly resume in LaTeX and use AI Studio to sharpen your project descriptions." },
  { id: "under-the-floodlights", date: "28 Aug 2026", iso: "2026-08-28T10:00:00+05:30", time: "10:00 AM IST", title: "Under the Floodlights", tag: "Showcase", mode: "In person", venue: "RV College of Engineering, Bengaluru", summary: "Members put their projects on stage: demos, feedback and a lot of applause." },
  { id: "google-arsenal", date: "28 Aug 2026", iso: "2026-08-28T14:00:00+05:30", time: "2:00 PM IST", title: "The Google Arsenal", tag: "Tech Talk", mode: "In person", venue: "RV College of Engineering, Bengaluru", summary: "A tour of the Google developer tools worth knowing, with live demos you can follow along." },
  { id: "open-source-odyssey", date: "28 Aug 2026", iso: "2026-08-28T16:00:00+05:30", time: "4:00 PM IST", title: "The Open-Source Odyssey", tag: "Open Source", mode: "In person", venue: "RV College of Engineering, Bengaluru", summary: "From forking a repo to opening your first pull request: a guided path into open source." },
];

export const domains = [
  { name: "Machine Learning", blurb: "Study jams and hands-on model building." },
  { name: "Open-Source Development", blurb: "Ship real contributions, together." },
  { name: "Competitive Programming", blurb: "Weekly rounds and contest prep." },
  { name: "Research", blurb: "Read papers, ask questions, publish." },
  { name: "Cloud", blurb: "Deploy, scale and break things safely." },
  { name: "Cybersecurity", blurb: "CTFs and secure-coding habits." },
];
