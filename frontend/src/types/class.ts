
export type ClassStatus = "Active" | "Archived";

export type StudentStatus = "Active" | "Inactive";

export interface ClassItem {
  id: string;
  name: string;
  subjectCode: string;
  section: string;
  joinCode: string;
  students: number;
  color: string;
  status: ClassStatus;
}

export interface Student {
  id: string;
  classId: string;
  studentId: string;
  firstName: string;
  lastName: string;
  email: string;
  status: StudentStatus;
  joinedAt: string;
}

export type ClassTab =
  | "Overview"
  | "Students"
  | "Materials"
  | "Assessments"
  | "Attendance"
  | "Gradebook";
