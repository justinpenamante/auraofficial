import { useState } from "react";
import type { ReactNode } from "react";

import { TemplateContext } from "./template-context";

import type {
  InstructionalTemplate,
  TemplateSection,
} from "./template-context";

interface TemplateProviderProps {
  children: ReactNode;
}

function createSections(
  titles: string[]
): TemplateSection[] {
  return titles.map((title, index) => ({
    id: `section-${index + 1}`,
    title,
    instructions: `Provide appropriate content for ${title.toLowerCase()}.`,
  }));
}

const initialTemplates: InstructionalTemplate[] = [
  {
    id: "builtin-1",
    name: "Standard Lesson Plan",
    description:
      "A structured lesson plan for classroom instruction.",
    type: "Lesson Plan",
    ownership: "Built-in",
    sections: createSections([
      "Learning Objectives",
      "Subject Matter",
      "Learning Resources",
      "Introduction",
      "Lesson Discussion",
      "Learning Activities",
      "Assessment",
      "Assignment",
    ]),
    formatting: "Academic",
    alignment: "Automatic",
    cognitiveLevels: [],
    updatedAt: "System template",
  },
  {
    id: "builtin-2",
    name: "Academic Presentation",
    description:
      "A professional presentation structure for classroom lectures.",
    type: "Presentation",
    ownership: "Built-in",
    sections: createSections([
      "Title Slide",
      "Learning Objectives",
      "Introduction",
      "Main Discussion",
      "Examples",
      "Summary",
      "References",
    ]),
    formatting: "Academic",
    alignment: "Automatic",
    cognitiveLevels: [],
    updatedAt: "System template",
  },
  {
    id: "builtin-3",
    name: "Instructional Handout",
    description:
      "Supplementary learning resources for classroom discussions.",
    type: "Teaching Aid",
    ownership: "Built-in",
    sections: createSections([
      "Topic Overview",
      "Key Concepts",
      "Examples",
      "Practice Exercises",
      "Summary",
    ]),
    formatting: "Standard",
    alignment: "Automatic",
    cognitiveLevels: [],
    updatedAt: "System template",
  },
  {
    id: "builtin-4",
    name: "Classroom Activity",
    description:
      "A structured template for individual or group activities.",
    type: "Activity",
    ownership: "Built-in",
    sections: createSections([
      "Activity Title",
      "Learning Objectives",
      "Instructions",
      "Required Materials",
      "Activity Procedure",
      "Assessment Criteria",
    ]),
    formatting: "Standard",
    alignment: "Automatic",
    cognitiveLevels: [],
    updatedAt: "System template",
  },
  {
    id: "builtin-5",
    name: "Standard Quiz",
    description:
      "An organized assessment template with scoring guidelines.",
    type: "Quiz",
    ownership: "Built-in",
    sections: createSections([
      "Quiz Title",
      "General Instructions",
      "Assessment Questions",
      "Answer Key",
      "Scoring Guidelines",
    ]),
    formatting: "Academic",
    alignment: "Automatic",
    cognitiveLevels: [],
    updatedAt: "System template",
  },
  {
    id: "builtin-6",
    name: "Outcome-Based Lesson Plan",
    description:
      "A lesson plan focused on intended learning outcomes.",
    type: "Lesson Plan",
    ownership: "Built-in",
    sections: createSections([
      "Intended Learning Outcomes",
      "Learning Content",
      "Teaching Strategies",
      "Learning Activities",
      "Assessment Methods",
      "Reflection",
    ]),
    formatting: "Academic",
    alignment: "Automatic",
    cognitiveLevels: [],
    updatedAt: "System template",
  },
  {
    id: "private-1",
    name: "My Custom Lesson Plan",
    description:
      "A sample personalized template for daily lessons.",
    type: "Lesson Plan",
    ownership: "Private",
    sections: createSections([
      "Objectives",
      "Discussion",
      "Classroom Activity",
      "Evaluation",
    ]),
    formatting: "Standard",
    alignment: "Manual",
    cognitiveLevels: ["Understand", "Apply"],
    updatedAt: "Sample template",
  },
];

export function TemplateProvider({
  children,
}: TemplateProviderProps) {
  const [templates, setTemplates] =
    useState<InstructionalTemplate[]>(
      initialTemplates
    );

  return (
    <TemplateContext.Provider
      value={{
        templates,
        setTemplates,
      }}
    >
      {children}
    </TemplateContext.Provider>
  );
}