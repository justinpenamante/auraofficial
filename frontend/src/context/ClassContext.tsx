
import { useState } from "react";

import type { ReactNode } from "react";

import { ClassContext } from "@/context/class-context";

import type {
  ClassItem,
  Student,
} from "@/types/class";

const initialClasses: ClassItem[] = [
  {
    id: "1",
    name: "Introduction to Programming",
    subjectCode: "CS101",
    section: "Section A",
    joinCode: "PRG-A21",
    students: 32,
    color: "#7c3aed",
    status: "Active",
  },
  {
    id: "2",
    name: "Database Management",
    subjectCode: "CS102",
    section: "Section B",
    joinCode: "DBM-B32",
    students: 30,
    color: "#2563eb",
    status: "Active",
  },
  {
    id: "3",
    name: "Web Development",
    subjectCode: "CS103",
    section: "Section C",
    joinCode: "WEB-C43",
    students: 28,
    color: "#059669",
    status: "Active",
  },
  {
    id: "4",
    name: "Data Structures",
    subjectCode: "CS104",
    section: "Section D",
    joinCode: "DST-D54",
    students: 35,
    color: "#d97706",
    status: "Active",
  },
  {
    id: "5",
    name: "Computer Networks",
    subjectCode: "CS105",
    section: "Section E",
    joinCode: "NET-E65",
    students: 25,
    color: "#db2777",
    status: "Active",
  },
  {
    id: "6",
    name: "Software Engineering",
    subjectCode: "CS106",
    section: "Section F",
    joinCode: "SWE-F76",
    students: 30,
    color: "#0891b2",
    status: "Active",
  },
];

const initialStudents: Student[] =
  initialClasses.flatMap((classItem) =>
    Array.from(
      { length: classItem.students },
      (_, index) => ({
        id: `${classItem.id}-${index + 1}`,
        classId: classItem.id,
        studentId: `2026-${classItem.id}${String(
          index + 1
        ).padStart(3, "0")}`,
        firstName: "Student",
        lastName: String(index + 1).padStart(2, "0"),
        email: `student${classItem.id}${index + 1}@example.com`,
        status: "Active" as const,
        joinedAt: "2026-11-30",
      })
    )
  );

export function ClassProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [classes, setClasses] =
    useState<ClassItem[]>(initialClasses);

  const [students, setStudents] =
    useState<Student[]>(initialStudents);

  return (
    <ClassContext.Provider
      value={{
        classes,
        setClasses,
        students,
        setStudents,
      }}
    >
      {children}
    </ClassContext.Provider>
  );
}
