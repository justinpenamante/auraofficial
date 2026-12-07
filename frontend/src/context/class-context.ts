
import { createContext } from "react";

import type {
  Dispatch,
  SetStateAction,
} from "react";

import type {
  ClassItem,
  Student,
} from "@/types/class";

export interface ClassContextType {
  classes: ClassItem[];
  setClasses: Dispatch<SetStateAction<ClassItem[]>>;
  students: Student[];
  setStudents: Dispatch<SetStateAction<Student[]>>;
}

export const ClassContext =
  createContext<ClassContextType | undefined>(
    undefined
  );
