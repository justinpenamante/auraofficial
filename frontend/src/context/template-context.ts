import { createContext } from "react";
import type { Dispatch, SetStateAction } from "react";

export type TemplateType =
  | "Lesson Plan"
  | "Presentation"
  | "Teaching Aid"
  | "Activity"
  | "Quiz";

export type TemplateSection = {
  id: string;
  title: string;
  instructions: string;
};

export type InstructionalTemplate = {
  id: string;
  name: string;
  description: string;
  type: TemplateType;
  ownership: "Built-in" | "Private";
  sections: TemplateSection[];
  formatting: string;
  alignment: "Automatic" | "Manual";
  cognitiveLevels: string[];
  updatedAt: string;
};

export interface TemplateContextValue {
  templates: InstructionalTemplate[];

  setTemplates: Dispatch<
    SetStateAction<InstructionalTemplate[]>
  >;
}

export const TemplateContext =
  createContext<TemplateContextValue | undefined>(
    undefined
  );