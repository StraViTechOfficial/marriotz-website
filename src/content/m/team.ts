// The 18 named people on marriotz.com (source/text/our-team.txt), in the old site's order.
// Roles and experience word for word, tidied for case only. No portraits exist: none are shown.
export type Member = { name: string; role: string; experience?: string };

export const TEAM: Member[] = [
  { name: "Mr. Md. Mustafa", role: "Founder & Managing Director", experience: "16+ years in design, engineering, sales & marketing" },
  { name: "Mrs. Arfa Husain", role: "Managing Director", experience: "10+ years in marketing" },
  { name: "Mr. Md. Shahid Jamal", role: "Project Manager", experience: "6+ years in project execution" },
  { name: "Mr. Thomas Fernandes", role: "Design & Estimation, Electrical & Solar", experience: "20+ years in design and estimation" },
  { name: "Mr. Mahesh Warkade", role: "Supervision Head, HT/LT & Substation", experience: "14 years in project execution" },
  { name: "Mr. Nurul Husain", role: "Site Engineer", experience: "10+ years in project execution" },
  { name: "Mr. Vishal Tukaram Dhawale", role: "Site Engineer" },
  { name: "Mr. Surendar Maravi", role: "Expert in Electrical Execution", experience: "12+ years in project execution" },
  { name: "Mr. Rakesh Maravi", role: "Expert in Electrical Execution", experience: "8+ years in project execution" },
  { name: "Mr. Akbar Ali", role: "Solar Expert", experience: "6 years in project execution" },
  { name: "Mr. Rakesh Warkade", role: "Fitter cum Electrician", experience: "8 years in project execution" },
  { name: "Mr. Rupesh Warkade", role: "Fitter cum Electrician" },
  { name: "Mr. Mangal Warkade", role: "Fitter & Electrician" },
  { name: "Mr. Jalaluddin", role: "Fitter & Electrician" },
  { name: "Mr. Vishwanath Dhurve", role: "Fitter" },
  { name: "Mr. Md Javed Ahmed", role: "Electrician" },
  { name: "Mr. Md Anwar Ansari", role: "Electrician" },
  { name: "Mr. Aashif Ansari", role: "Team Member" },
];
