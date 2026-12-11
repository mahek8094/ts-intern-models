type InternStatus = "active" | "completed" | "on_leave";

interface InternProfile {
  id: number;
  name: string;
  email: string;
  skills: string[];
  status: InternStatus;
  score: number;
  githubUrl?: string;
}

function getActiveInterns(interns: InternProfile[]): InternProfile[] {
  return interns.filter((candidate) => candidate.status === "active");
}

function calculateAverageScore(interns: InternProfile[]): number {
  if (interns.length === 0) {
    return 0;
  }

  let totalScore = 0;
  for (const intern of interns) {
    totalScore += intern.score;
  }

  const average = totalScore / interns.length;
  return Number(average.toFixed(1));
}

const interns: InternProfile[] = [
  {
    id: 101,
    name: "Rohan Deshmukh",
    email: "rohan.deshmukh@example.org",
    skills: ["TypeScript", "React", "Node.js"],
    status: "active",
    score: 88.4,
    githubUrl: "https://github.com/rohandeshmukh-dev",
  },
  {
    id: 102,
    name: "Ananya Kulkarni",
    email: "ananya.kulkarni@example.org",
    skills: ["Python", "SQL", "FastAPI"],
    status: "completed",
    score: 92.6,
  },
  {
    id: 103,
    name: "Kabir Malhotra",
    email: "kabir.malhotra@example.org",
    skills: ["TypeScript", "PostgreSQL", "Docker"],
    status: "on_leave",
    score: 79.5,
    githubUrl: "https://github.com/kabirm-codes",
  },
  {
    id: 104,
    name: "Meera Nair",
    email: "meera.nair@example.org",
    skills: ["JavaScript", "Express", "Git"],
    status: "active",
    score: 85.9,
  }, 
];

const activeCohort = getActiveInterns(interns);
const cohortAverageScore = calculateAverageScore(interns);

console.log("Active Interns:", activeCohort);
console.log("Batch Average Score:", cohortAverageScore);
 