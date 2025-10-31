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
  id: string;
  tutorId: string;
  studentId: string;
  rating: number;
  comment: string;
}

export const users: User[] = [
  {
    id: "admin-1",
    name: "Dra. Evelyn Reed",
    email: "admin@universidad.edu",
    role: "admin",
    avatar: "admin-user",
    year: 5,
  },
  {
    id: "student-1",
    name: "Alicia Johnson",
    email: "alicia.j@universidad.edu",
    role: "student",
    avatar: "student-1",
    year: 2,
  },
  {
    id: "student-2",
    name: "Roberto Williams",
    email: "roberto.w@universidad.edu",
    role: "student",
    avatar: "student-2",
    year: 1,
  },
  {
    id: "tutor-1",
    name: "Juana Doe",
    email: "juana.d@universidad.edu",
    role: "tutor",
    avatar: "tutor-1",
    year: 4,
    subjects: ["Cálculo I", "Álgebra Lineal"],
    availability: "Lun 10-12, Mié 14-16",
  },
  {
    id: "tutor-2",
    name: "Juan Smith",
    email: "juan.s@universidad.edu",
    role: "tutor",
    avatar: "tutor-2",
    year: 3,
    subjects: ["Introducción a Python", "Estructuras de Datos"],
    availability: "Mar 9-11, Jue 13-15",
  },
  {
    id: "tutor-3",
    name: "Emilia White",
    email: "emilia.w@universidad.edu",
    role: "tutor",
    avatar: "tutor-3",
    year: 4,
    subjects: ["Química Orgánica", "Bioquímica"],
    availability: "Vie 10-13",
  },
  {
    id: "tutor-4",
    name: "Miguel Brown",
    email: "miguel.b@universidad.edu",
    role: "tutor",
    avatar: "tutor-4",
    year: 3,
    subjects: ["Cálculo I", "Física I"],
    availability: "Lun 15-17, Mié 10-12",
  },
];

export const subjects: Subject[] = [
  { id: "subj-1", name: "Cálculo I" },
  { id: "subj-2", name: "Álgebra Lineal" },
  { id: "subj-3", name: "Introducción a Python" },
  { id: "subj-4", name: "Estructuras de Datos" },
  { id: "subj-5", name: "Química Orgánica" },
  { id: "subj-6", name: "Bioquímica" },
  { id: "subj-7", name: "Física I" },
  { id: "subj-8", name: "Literatura Inglesa" },
];

export const tutorApplications: TutorApplication[] = [
  {
    id: "app-1",
    studentId: "student-2",
    subjects: ["Literatura Inglesa"],
    statement:
      "Tengo una pasión por la literatura y un sólido expediente académico. Me encantaría ayudar a otros estudiantes a apreciar los matices de los textos clásicos.",
    status: "pending",
  },
  {
    id: "app-2",
    studentId: "student-1",
    subjects: ["Cálculo I"],
    statement:
      "Anteriormente tuve dificultades con Cálculo, pero trabajé duro para dominarlo. Creo que mi viaje me da una perspectiva única para ayudar a otros que lo encuentran desafiante.",
    status: "approved",
  },
];

export const sessions: Session[] = [
  {
    id: "sess-1",
    studentId: "student-1",
    tutorId: "tutor-1",
    subject: "Cálculo I",
    dateTime: new Date(
      new Date().setDate(new Date().getDate() + 2)
    ).toISOString(),
    status: "Scheduled",
  },
  {
    id: "sess-2",
    studentId: "student-1",
    tutorId: "tutor-1",
    subject: "Cálculo I",
    dateTime: new Date(
      new Date().setDate(new Date().getDate() + 7)
    ).toISOString(),
    status: "Scheduled",
  },
  {
    id: "sess-3",
    studentId: "student-2",
    tutorId: "tutor-2",
    subject: "Introducción a Python",
    dateTime: new Date(
      new Date().setDate(new Date().getDate() + 3)
    ).toISOString(),
    status: "Scheduled",
  },
  {
    id: "sess-4",
    studentId: "student-1",
    tutorId: "tutor-1",
    subject: "Álgebra Lineal",
    dateTime: new Date(
      new Date().setDate(new Date().getDate() - 5)
    ).toISOString(),
    status: "Completed",
  },
];

export const reviews: Review[] = [
  {
    id: "rev-1",
    tutorId: "tutor-1",
    studentId: "student-1",
    rating: 5,
    comment:
      "¡Juana es una tutora increíble! Explica conceptos complejos de una manera muy comprensible.",
  },
  {
    id: "rev-2",
    tutorId: "tutor-2",
    studentId: "student-2",
    rating: 4,
    comment:
      "Juan es muy paciente y conocedor. Me ayudó mucho con mis tareas de Python.",
  },
  {
    id: "rev-3",
    tutorId: "tutor-4",
    studentId: "student-1",
    rating: 3,
    comment:
      "Miguel sabe lo que hace, pero a veces las explicaciones son un poco rápidas para mí.",
  },
];