export type UserRole = "student" | "tutor" | "admin";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
  year: number;
  subjects?: string[];
  availability?: string;
}

export interface Subject {
  id: string;
  name: string;
}

export interface TutorApplication {
  id: string;
  studentId: string;
  subjects: string[];
  statement: string;
  status: "pending" | "approved" | "rejected";
}

export interface Session {
  id: string;
  studentId: string;
  tutorId: string;
  subject: string;
  dateTime: string;
  status: "Scheduled" | "Completed" | "Cancelled";
}

export interface Review {
  id: string,
  tutorId: string;
  studentId: string;
  rating: number;
  comment: string;
}


export const users: User[] = [
  {
    id: "admin-1",
    name: "Dr. Evelyn Reed",
    email: "admin@university.edu",
    role: "admin",
    avatar: "admin-user",
    year: 5,
  },
  {
    id: "student-1",
    name: "Alice Johnson",
    email: "alice.j@university.edu",
    role: "student",
    avatar: "student-1",
    year: 2,
  },
  {
    id: "student-2",
    name: "Bob Williams",
    email: "bob.w@university.edu",
    role: "student",
    avatar: "student-2",
    year: 1,
  },
  {
    id: "tutor-1",
    name: "Jane Doe",
    email: "jane.d@university.edu",
    role: "tutor",
    avatar: "tutor-1",
    year: 4,
    subjects: ["Calculus I", "Linear Algebra"],
    availability: "Mon 10-12, Wed 14-16",
  },
  {
    id: "tutor-2",
    name: "John Smith",
    email: "john.s@university.edu",
    role: "tutor",
    avatar: "tutor-2",
    year: 3,
    subjects: ["Introduction to Python", "Data Structures"],
    availability: "Tue 9-11, Thu 13-15",
  },
  {
    id: "tutor-3",
    name: "Emily White",
    email: "emily.w@university.edu",
    role: "tutor",
    avatar: "tutor-3",
    year: 4,
    subjects: ["Organic Chemistry", "Biochemistry"],
    availability: "Fri 10-13",
  },
  {
    id: "tutor-4",
    name: "Michael Brown",
    email: "michael.b@university.edu",
    role: "tutor",
    avatar: "tutor-4",
    year: 3,
    subjects: ["Calculus I", "Physics I"],
    availability: "Mon 15-17, Wed 10-12",
  },
];

export const subjects: Subject[] = [
  { id: "subj-1", name: "Calculus I" },
  { id: "subj-2", name: "Linear Algebra" },
  { id: "subj-3", name: "Introduction to Python" },
  { id: "subj-4", name: "Data Structures" },
  { id: "subj-5", name: "Organic Chemistry" },
  { id: "subj-6", name: "Biochemistry" },
  { id: "subj-7", name: "Physics I" },
  { id: "subj-8", name: "English Literature" },
];

export const tutorApplications: TutorApplication[] = [
  {
    id: "app-1",
    studentId: "student-2",
    subjects: ["English Literature"],
    statement:
      "I have a passion for literature and a strong academic record. I would love to help other students appreciate the nuances of classic texts.",
    status: "pending",
  },
  {
    id: "app-2",
    studentId: "student-1",
    subjects: ["Calculus I"],
    statement:
      "I previously struggled with Calculus but worked hard to master it. I believe my journey gives me a unique perspective to help others who find it challenging.",
    status: "approved",
  },
];

export const sessions: Session[] = [
  {
    id: "sess-1",
    studentId: "student-1",
    tutorId: "tutor-1",
    subject: "Calculus I",
    dateTime: new Date(new Date().setDate(new Date().getDate() + 2)).toISOString(),
    status: "Scheduled",
  },
  {
    id: "sess-2",
    studentId: "student-1",
    tutorId: "tutor-1",
    subject: "Calculus I",
    dateTime: new Date(new Date().setDate(new Date().getDate() + 7)).toISOString(),
    status: "Scheduled",
  },
  {
    id: "sess-3",
    studentId: "student-2",
    tutorId: "tutor-2",
    subject: "Introduction to Python",
    dateTime: new Date(new Date().setDate(new Date().getDate() + 3)).toISOString(),
    status: "Scheduled",
  },
  {
    id: "sess-4",
    studentId: "student-1",
    tutorId: "tutor-1",
    subject: "Linear Algebra",
    dateTime: new Date(new Date().setDate(new Date().getDate() - 5)).toISOString(),
    status: "Completed",
  },
];


export const reviews: Review[] = [
    {
        id: 'rev-1',
        tutorId: 'tutor-1',
        studentId: 'student-1',
        rating: 5,
        comment: 'Jane is an amazing tutor! She explains complex concepts in a very understandable way.'
    },
    {
        id: 'rev-2',
        tutorId: 'tutor-2',
        studentId: 'student-2',
        rating: 4,
        comment: 'John is very patient and knowledgeable. He helped me a lot with my Python assignments.'
    },
     {
        id: 'rev-3',
        tutorId: 'tutor-4',
        studentId: 'student-1',
        rating: 3,
        comment: 'Michael knows his stuff, but sometimes the explanations are a bit too fast for me.'
    }
]
