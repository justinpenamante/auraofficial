import MaterialEditor from "@/components/ai/MaterialEditor";
import { useContext, useRef, useState } from "react";
import { TemplateContext } from "@/context/template-context";
import type { TemplateType } from "@/context/template-context";
import {
  Sparkles,
  BookOpen,
  Presentation,
  FileText,
  ClipboardList,
  ListChecks,
  MessageSquare,
  ArrowRight,
  ArrowLeft,
  Clock,
  Send,
  User,
  Paperclip,
  X,
  Plus,
  WandSparkles,
  CheckCircle2,
  Info,
  History,
  Layers,
} from "lucide-react";

type GeneratorType =
  | "lesson"
  | "presentation"
  | "teaching-aid"
  | "activity"
  | "quiz";

type Workspace = "home" | "generator" | "chat";

type Message = {
  id: number;
  role: "user" | "assistant";
  content: string;
};

type Generation = {
  id: number;
  title: string;
  type: string;
  date: string;
  status: "Draft" | "Approved";
  content: string;
};

const generationTools = [
  {
    id: "lesson" as const,
    title: "Lesson Plan",
    description:
      "Create structured lesson plans aligned with learning objectives.",
    icon: BookOpen,
    color: "bg-violet-100 text-violet-600",
  },
  {
    id: "presentation" as const,
    title: "Presentation",
    description:
      "Generate instructional slides for classroom discussions.",
    icon: Presentation,
    color: "bg-blue-100 text-blue-600",
  },
  {
    id: "teaching-aid" as const,
    title: "Teaching Aid",
    description:
      "Create supplementary instructional resources and handouts.",
    icon: FileText,
    color: "bg-emerald-100 text-emerald-600",
  },
  {
    id: "activity" as const,
    title: "Activity",
    description:
      "Develop engaging classroom activities and exercises.",
    icon: ClipboardList,
    color: "bg-orange-100 text-orange-600",
  },
  {
    id: "quiz" as const,
    title: "Quiz",
    description:
      "Generate assessment questions based on learning objectives.",
    icon: ListChecks,
    color: "bg-pink-100 text-pink-600",
  },
];

const bloomLevels = [
  {
    name: "Remember",
    description: "Recall facts and basic concepts.",
  },
  {
    name: "Understand",
    description: "Explain ideas and concepts.",
  },
  {
    name: "Apply",
    description: "Use knowledge in different situations.",
  },
  {
    name: "Analyze",
    description: "Identify relationships and examine information.",
  },
  {
    name: "Evaluate",
    description: "Make judgments using established criteria.",
  },
  {
    name: "Create",
    description: "Produce new ideas or original work.",
  },
];

const questionTypes = [
  "Multiple Choice",
  "True or False",
  "Identification",
  "Enumeration",
  "Essay",
  "Short Explanatory",
];

const generatorTemplateTypes: Record<GeneratorType, TemplateType> = {
  lesson: "Lesson Plan",
  presentation: "Presentation",
  "teaching-aid": "Teaching Aid",
  activity: "Activity",
  quiz: "Quiz",
};

function useTemplateData() {
  const context = useContext(TemplateContext);

  if (!context) {
    throw new Error("TemplateProvider is required.");
  }

  return context;
}

const initialGenerations: Generation[] = [
  {
    id: 1,
    title: "Introduction to Programming",
    type: "Lesson Plan",
    date: "Sample draft",
    status: "Draft",
    content:
      "Sample lesson plan preview.\n\nTopic: Introduction to Programming\n\nLearning Objectives:\nExplain fundamental programming concepts.\n\nThis sample requires teacher review.",
  },
  {
    id: 2,
    title: "Database Management Systems",
    type: "Presentation",
    date: "Sample draft",
    status: "Draft",
    content:
      "Sample presentation preview.\n\nSlide 1: Introduction\nSlide 2: Database Concepts\nSlide 3: Database Applications",
  },
  {
    id: 3,
    title: "Computer Networks Fundamentals",
    type: "Quiz",
    date: "Sample draft",
    status: "Draft",
    content:
      "Sample quiz preview.\n\nTopic: Computer Networks Fundamentals\n\nAssessment questions will be generated through the backend AI service.",
  },
];

const inputClass =
  "w-full rounded-xl border bg-background px-4 py-3 text-sm outline-none transition focus:border-violet-400 focus:ring-2 focus:ring-violet-100";

const labelClass =
  "mb-2 block text-sm font-medium";

export default function AIAssistant() {
  const { templates } = useTemplateData();
  const [workspace, setWorkspace] =
    useState<Workspace>("home");

  const [generator, setGenerator] =
    useState<GeneratorType>("lesson");

  const [topic, setTopic] = useState("");
  const [subject, setSubject] = useState("");
  const [objectives, setObjectives] = useState("");
  const [template, setTemplate] = useState("");
  const [instructions, setInstructions] = useState("");

  const [alignment, setAlignment] =
    useState<"automatic" | "manual">("automatic");

  const [selectedLevels, setSelectedLevels] =
    useState<string[]>([]);

  const [selectedQuestionTypes, setSelectedQuestionTypes] =
    useState<string[]>(["Multiple Choice"]);

  const [questionCount, setQuestionCount] = useState(10);
  const [slideCount, setSlideCount] = useState(10);
  const [duration, setDuration] = useState(60);

  const [generations, setGenerations] =
    useState<Generation[]>(initialGenerations);

  const [activeDraft, setActiveDraft] =
    useState<Generation | null>(null);

  const [formError, setFormError] = useState("");

  const [prompt, setPrompt] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [attachment, setAttachment] =
    useState<File | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const selectedTool = generationTools.find(
    (tool) => tool.id === generator
  )!;

  const isAssessment =
    generator === "quiz" || generator === "activity";

  const availableTemplates = templates.filter(
    (item) => item.type === generatorTemplateTypes[generator]
  );

  const selectedTemplate = availableTemplates.find(
    (item) => item.id === template
  );

  function applyTemplate(templateId: string) {
    setTemplate(templateId);

    const item = templates.find(
      (entry) => entry.id === templateId
    );

    setAlignment(
      item?.alignment === "Manual" ? "manual" : "automatic"
    );

    setSelectedLevels(
      item?.alignment === "Manual"
        ? [...item.cognitiveLevels]
        : []
    );
  }

  function openGenerator(type: GeneratorType) {
    setGenerator(type);
    setTopic("");
    setSubject("");
    setObjectives("");
    const matchingTemplates = templates.filter(
      (item) => item.type === generatorTemplateTypes[type]
    );

    const defaultTemplate =
      matchingTemplates.find(
        (item) => item.ownership === "Built-in"
      ) ?? matchingTemplates[0];
    setInstructions("");
    applyTemplate(defaultTemplate?.id ?? "");
    setSelectedQuestionTypes(["Multiple Choice"]);
    setQuestionCount(10);
    setSlideCount(10);
    setDuration(60);
    setActiveDraft(null);
    setFormError("");
    setWorkspace("generator");
  }

  function toggleLevel(level: string) {
    setSelectedLevels((previous) =>
      previous.includes(level)
        ? previous.filter((item) => item !== level)
        : [...previous, level]
    );
  }

  function toggleQuestionType(type: string) {
    setSelectedQuestionTypes((previous) =>
      previous.includes(type)
        ? previous.filter((item) => item !== type)
        : [...previous, type]
    );
  }

  function handleGenerate() {
    if (!selectedTemplate) {
      setFormError("Please select an instructional template.");
      return;
    }
    setFormError("");

    if (!topic.trim() || !objectives.trim()) {
      setFormError(
        "Please provide a topic and learning objectives."
      );
      return;
    }

    if (
      alignment === "manual" &&
      selectedLevels.length === 0
    ) {
      setFormError(
        "Please select at least one cognitive level."
      );
      return;
    }

    if (
      isAssessment &&
      selectedQuestionTypes.length === 0
    ) {
      setFormError(
        "Please select at least one question type."
      );
      return;
    }

    if (
      isAssessment &&
      (!Number.isInteger(questionCount) ||
        questionCount < 1 ||
        questionCount > 100)
    ) {
      setFormError(
        "The number of questions must be between 1 and 100."
      );
      return;
    }

    if (
      generator === "presentation" &&
      (!Number.isInteger(slideCount) ||
        slideCount < 1 ||
        slideCount > 50)
    ) {
      setFormError(
        "The number of slides must be between 1 and 50."
      );
      return;
    }

    if (
      generator === "lesson" &&
      (!Number.isInteger(duration) ||
        duration < 1 ||
        duration > 480)
    ) {
      setFormError(
        "Lesson duration must be between 1 and 480 minutes."
      );
      return;
    }

    const cognitiveAlignment =
      alignment === "automatic"
        ? "Automatic alignment (pending AI integration)"
        : selectedLevels.join(", ");

    const content = [
      `${selectedTool.title.toUpperCase()}`,
      "",
      `Topic: ${topic.trim()}`,
      `Subject: ${subject.trim() || "Not specified"}`,
      `Template: ${selectedTemplate.name}`,
      `Formatting Style: ${selectedTemplate.formatting}`,
      "",
      "LEARNING OBJECTIVES",
      objectives.trim(),
      "",
      "COGNITIVE ALIGNMENT",
      cognitiveAlignment,
      "",
      generator === "lesson"
        ? `Lesson Duration: ${duration} minutes`
        : "",
      generator === "presentation"
        ? `Number of Slides: ${slideCount}`
        : "",
      isAssessment
        ? `Number of Questions: ${questionCount}`
        : "",
      isAssessment
        ? `Question Types: ${selectedQuestionTypes.join(", ")}`
        : "",
      "",
      "ADDITIONAL INSTRUCTIONS",
      instructions.trim() || "None",
      "",
      "TEMPLATE STRUCTURE",
      ...selectedTemplate.sections.map(
        (section, index) =>
          `${index + 1}. ${section.title}\n${section.instructions || "No additional instructions."}`
      ),
      "",
      "CONTENT PREVIEW",
      "This is a sample draft based on the selected configuration. Actual instructional content will be generated after backend AI integration.",
      "",
      "TEACHER REVIEW",
      "Review and modify generated content before approval, publication, or export.",
    ].join("\n");

    const newDraft: Generation = {
      id: Math.max(0, ...generations.map((item) => item.id)) + 1,
      title: topic.trim(),
      type: selectedTool.title,
      date: new Date().toLocaleDateString(),
      status: "Draft",
      content,
    };

    setActiveDraft(newDraft);
  }

  function handleSend() {
    if (!prompt.trim() && !attachment) return;

    const timestamp = Date.now();

    const content = [
      prompt.trim(),
      attachment
        ? `Attached file: ${attachment.name}`
        : "",
    ]
      .filter(Boolean)
      .join("\n");

    setMessages((previous) => [
      ...previous,
      {
        id: timestamp,
        role: "user",
        content,
      },
      {
        id: timestamp + 1,
        role: "assistant",
        content:
          "This is a frontend preview of AURA AI Chat. Actual AI responses will be available after backend integration.",
      },
    ]);

    setPrompt("");
    setAttachment(null);
  }

  return (
    <div className="space-y-6">

      {/* Page Header */}

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            AI Assistant
          </h1>

          <p className="mt-1 text-sm text-muted-foreground">
            Create instructional resources and assessments
            with AURA.
          </p>
        </div>

        <span className="flex items-center gap-2 rounded-full bg-violet-100 px-4 py-2 text-xs font-medium text-violet-700">
          <Sparkles size={14} />
          Preview Mode
        </span>
      </div>

      {/* Home Workspace */}

      {workspace === "home" && (
        <>
          <div className="relative overflow-hidden rounded-2xl bg-linear-to-r from-violet-700 to-purple-600 p-7 text-white sm:p-9">

            <div className="relative z-10 max-w-2xl">

              <div className="mb-4 flex items-center gap-2 text-sm text-violet-200">
                <Sparkles size={18} />
                AURA Intelligent Workspace
              </div>

              <h2 className="text-2xl font-bold sm:text-3xl">
                What would you like to create today?
              </h2>

              <p className="mt-3 max-w-xl text-sm leading-relaxed text-violet-100">
                Generate lesson plans, presentations,
                teaching resources, and assessments aligned
                with your learning objectives.
              </p>

              <button
                type="button"
                onClick={() => setWorkspace("chat")}
                className="mt-6 flex items-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-semibold text-violet-700 transition hover:bg-violet-50"
              >
                <MessageSquare size={17} />
                Open AI Chat
                <ArrowRight size={16} />
              </button>

            </div>

            <Sparkles
              size={200}
              className="pointer-events-none absolute -right-5 -top-8 text-white/10"
            />
          </div>

          {/* Generation Tools */}

          <section>
            <div className="mb-4">
              <h2 className="text-xl font-semibold">
                Content Generation Tools
              </h2>

              <p className="mt-1 text-sm text-muted-foreground">
                Select a tool to begin creating instructional
                content.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">

              {generationTools.map((tool) => {
                const Icon = tool.icon;

                return (
                  <button
                    type="button"
                    key={tool.id}
                    onClick={() => openGenerator(tool.id)}
                    className="group rounded-2xl border bg-card p-5 text-left shadow-sm transition hover:border-violet-300 hover:shadow-md"
                  >
                    <div className="mb-4 flex items-center justify-between">

                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-xl ${tool.color}`}
                      >
                        <Icon size={24} />
                      </div>

                      <ArrowRight
                        size={18}
                        className="text-muted-foreground transition group-hover:translate-x-1 group-hover:text-violet-600"
                      />

                    </div>

                    <h3 className="font-semibold">
                      {tool.title}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {tool.description}
                    </p>

                    <div className="mt-5 flex items-center gap-2 text-xs font-medium text-violet-600">
                      <Sparkles size={14} />
                      AI-assisted generation
                    </div>

                  </button>
                );
              })}

              {/* AI Chat Card */}

              <button
                type="button"
                onClick={() => setWorkspace("chat")}
                className="group rounded-2xl border bg-card p-5 text-left shadow-sm transition hover:border-violet-300 hover:shadow-md"
              >
                <div className="mb-4 flex items-center justify-between">

                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-100 text-cyan-600">
                    <MessageSquare size={24} />
                  </div>

                  <ArrowRight
                    size={18}
                    className="text-muted-foreground transition group-hover:translate-x-1 group-hover:text-violet-600"
                  />

                </div>

                <h3 className="font-semibold">
                  AI Chat
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Ask questions, explore teaching strategies,
                  and receive instructional assistance.
                </p>

                <div className="mt-5 flex items-center gap-2 text-xs font-medium text-violet-600">
                  <MessageSquare size={14} />
                  Conversational assistance
                </div>

              </button>

            </div>
          </section>

          {/* Recent Generations */}

          <section className="rounded-2xl border bg-card shadow-sm">

            <div className="flex items-center justify-between border-b p-5">

              <div className="flex items-center gap-3">

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-100 text-violet-600">
                  <History size={20} />
                </div>

                <div>
                  <h2 className="font-semibold">
                    Recent Generations
                  </h2>

                  <p className="text-xs text-muted-foreground">
                    Review and manage your generated materials.
                  </p>
                </div>

              </div>

              <span className="text-xs text-muted-foreground">
                {generations.length} materials
              </span>

            </div>

            <div className="divide-y">

              {generations.map((item) => (
                <button
                  type="button"
                  key={item.id}
                  onClick={() => setActiveDraft(item)}
                  className="flex w-full items-center gap-4 p-5 text-left transition hover:bg-muted/40"
                >

                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                    <FileText size={21} />
                  </div>

                  <div className="min-w-0 flex-1">

                    <h3 className="truncate text-sm font-medium">
                      {item.title}
                    </h3>

                    <p className="mt-1 flex items-center gap-2 text-xs text-muted-foreground">
                      {item.type}
                      <span>&bull;</span>
                      <Clock size={12} />
                      {item.date}
                    </p>

                  </div>

                  <span className={`rounded-full px-3 py-1 text-xs font-medium ${
  item.status === "Approved"
    ? "bg-emerald-50 text-emerald-700"
    : "bg-amber-50 text-amber-700"
}`}>
                    {item.status}
                  </span>

                  <ArrowRight
                    size={17}
                    className="shrink-0 text-muted-foreground"
                  />

                </button>
              ))}

            </div>

          </section>

          {/* Human Oversight */}

          <div className="flex items-start gap-3 rounded-xl border border-violet-200 bg-violet-50 p-4">

            <Info
              size={20}
              className="mt-0.5 shrink-0 text-violet-600"
            />

            <div>
              <h3 className="text-sm font-semibold text-violet-800">
                Teacher-controlled AI
              </h3>

              <p className="mt-1 text-sm leading-relaxed text-violet-700">
                AI-generated materials remain drafts until
                reviewed and approved by the teacher.
                Teachers retain final authority over all
                instructional content.
              </p>
            </div>

          </div>
        </>
      )}

      {/* Generator Workspace */}

      {workspace === "generator" && (
        <>

          <button
            type="button"
            onClick={() => setWorkspace("home")}
            className="flex items-center gap-2 text-sm font-medium text-muted-foreground transition hover:text-violet-600"
          >
            <ArrowLeft size={17} />
            Back to AI Workspace
          </button>

          <div className="grid items-start gap-6 xl:grid-cols-3">

            {/* Generator Form */}

            <div className="space-y-6 xl:col-span-2">

              <section className="rounded-2xl border bg-card shadow-sm">

                <div className="flex items-center gap-4 border-b p-6">

                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl ${selectedTool.color}`}
                  >
                    <selectedTool.icon size={25} />
                  </div>

                  <div>
                    <h2 className="text-xl font-semibold">
                      {selectedTool.title} Generator
                    </h2>

                    <p className="mt-1 text-sm text-muted-foreground">
                      Configure your instructional content.
                    </p>
                  </div>

                </div>

                <div className="space-y-5 p-6">

                  <div className="grid gap-5 sm:grid-cols-2">

                    <div>
                      <label
                        htmlFor="generator-topic"
                        className={labelClass}
                      >
                        Topic *
                      </label>

                      <input
                        id="generator-topic"
                        value={topic}
                        onChange={(event) =>
                          setTopic(event.target.value)
                        }
                        placeholder="e.g. Database Normalization"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="generator-subject"
                        className={labelClass}
                      >
                        Subject
                      </label>

                      <input
                        id="generator-subject"
                        value={subject}
                        onChange={(event) =>
                          setSubject(event.target.value)
                        }
                        placeholder="e.g. Database Management"
                        className={inputClass}
                      />
                    </div>

                  </div>

                  <div>
                    <label
                      htmlFor="generator-objectives"
                      className={labelClass}
                    >
                      Learning Objectives *
                    </label>

                    <textarea
                      id="generator-objectives"
                      value={objectives}
                      onChange={(event) =>
                        setObjectives(event.target.value)
                      }
                      rows={5}
                      placeholder="Describe what students should be able to accomplish after the lesson or assessment."
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="generator-template"
                      className={labelClass}
                    >
                      Instructional Template
                    </label>

                    <select
                      id="generator-template"
                      value={template}
                      onChange={(event) =>
                        applyTemplate(event.target.value)
                      }
                      className={inputClass}
                    >
                      <option value="" disabled>
                        Select a template
                      </option>

                      {availableTemplates.map((item) => (
                        <option key={item.id} value={item.id}>
                          {item.name} ({item.ownership})
                        </option>
                      ))}
                    </select>
                  </div>

                  {generator === "lesson" && (
                    <div>
                      <label
                        htmlFor="lesson-duration"
                        className={labelClass}
                      >
                        Lesson Duration (minutes)
                      </label>

                      <input
                        id="lesson-duration"
                        type="number"
                        min={1}
                        max={480}
                        value={duration}
                        onChange={(event) =>
                          setDuration(
                            Number(event.target.value)
                          )
                        }
                        className={inputClass}
                      />
                    </div>
                  )}

                  {generator === "presentation" && (
                    <div>
                      <label
                        htmlFor="slide-count"
                        className={labelClass}
                      >
                        Number of Slides
                      </label>

                      <input
                        id="slide-count"
                        type="number"
                        min={1}
                        max={50}
                        value={slideCount}
                        onChange={(event) =>
                          setSlideCount(
                            Number(event.target.value)
                          )
                        }
                        className={inputClass}
                      />
                    </div>
                  )}

                  {isAssessment && (
                    <div className="space-y-5">

                      <div>
                        <label
                          htmlFor="question-count"
                          className={labelClass}
                        >
                          Number of Questions
                        </label>

                        <input
                          id="question-count"
                          type="number"
                          min={1}
                          max={100}
                          value={questionCount}
                          onChange={(event) =>
                            setQuestionCount(
                              Number(event.target.value)
                            )
                          }
                          className={inputClass}
                        />
                      </div>

                      <div>
                        <p className={labelClass}>
                          Question Types
                        </p>

                        <div className="grid gap-3 sm:grid-cols-2">

                          {questionTypes.map((type) => (
                            <label
                              key={type}
                              className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3 text-sm transition ${
                                selectedQuestionTypes.includes(
                                  type
                                )
                                  ? "border-violet-400 bg-violet-50"
                                  : "hover:bg-muted/40"
                              }`}
                            >
                              <input
                                type="checkbox"
                                checked={selectedQuestionTypes.includes(
                                  type
                                )}
                                onChange={() =>
                                  toggleQuestionType(type)
                                }
                                className="h-4 w-4 accent-violet-600"
                              />

                              {type}

                            </label>
                          ))}

                        </div>
                      </div>

                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="generator-instructions"
                      className={labelClass}
                    >
                      Additional Instructions
                    </label>

                    <textarea
                      id="generator-instructions"
                      value={instructions}
                      onChange={(event) =>
                        setInstructions(event.target.value)
                      }
                      rows={4}
                      placeholder="Specify preferred formatting, examples, teaching strategies, or other requirements."
                      className={inputClass}
                    />
                  </div>

                </div>

              </section>

              {/* Bloom's Taxonomy */}

              <section className="rounded-2xl border bg-card shadow-sm">

                <div className="flex items-center gap-3 border-b p-6">

                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-100 text-violet-600">
                    <Layers size={22} />
                  </div>

                  <div>
                    <h2 className="font-semibold">
                      Cognitive-Level Alignment
                    </h2>

                    <p className="mt-1 text-xs text-muted-foreground">
                      Revised Bloom's Taxonomy
                    </p>
                  </div>

                </div>

                <div className="space-y-5 p-6">

                  <div className="grid gap-3 sm:grid-cols-2">

                    <button
                      type="button"
                      aria-pressed={alignment === "automatic"}
                      onClick={() =>
                        setAlignment("automatic")
                      }
                      className={`rounded-xl border p-4 text-left transition ${
                        alignment === "automatic"
                          ? "border-violet-500 bg-violet-50"
                          : "hover:bg-muted/40"
                      }`}
                    >
                      <div className="flex items-center gap-2 font-medium">
                        <Sparkles
                          size={18}
                          className="text-violet-600"
                        />
                        Automatic Alignment
                      </div>

                      <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                        Let AURA determine appropriate
                        cognitive levels from your objectives.
                      </p>
                    </button>

                    <button
                      type="button"
                      aria-pressed={alignment === "manual"}
                      onClick={() =>
                        setAlignment("manual")
                      }
                      className={`rounded-xl border p-4 text-left transition ${
                        alignment === "manual"
                          ? "border-violet-500 bg-violet-50"
                          : "hover:bg-muted/40"
                      }`}
                    >
                      <div className="flex items-center gap-2 font-medium">
                        <CheckCircle2
                          size={18}
                          className="text-violet-600"
                        />
                        Manual Alignment
                      </div>

                      <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                        Select the cognitive levels that
                        match your instructional goals.
                      </p>
                    </button>

                  </div>

                  {alignment === "manual" && (
                    <div className="grid gap-3 sm:grid-cols-2">

                      {bloomLevels.map((level) => (
                        <label
                          key={level.name}
                          className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition ${
                            selectedLevels.includes(level.name)
                              ? "border-violet-400 bg-violet-50"
                              : "hover:bg-muted/40"
                          }`}
                        >

                          <input
                            type="checkbox"
                            checked={selectedLevels.includes(
                              level.name
                            )}
                            onChange={() =>
                              toggleLevel(level.name)
                            }
                            className="mt-1 h-4 w-4 accent-violet-600"
                          />

                          <div>
                            <p className="text-sm font-semibold">
                              {level.name}
                            </p>

                            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                              {level.description}
                            </p>
                          </div>

                        </label>
                      ))}

                    </div>
                  )}

                </div>

              </section>

              {/* Generate Button */}

              {formError && (
                <div
                  role="alert"
                  className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
                >
                  {formError}
                </div>
              )}

              <div className="flex flex-wrap justify-end gap-3">

                <button
                  type="button"
                  onClick={() => setWorkspace("home")}
                  className="rounded-xl border bg-card px-5 py-3 text-sm font-medium transition hover:bg-muted"
                >
                  Cancel
                </button>

                <button
                  type="button"
                  onClick={handleGenerate}
                  className="flex items-center gap-2 rounded-xl bg-violet-600 px-6 py-3 text-sm font-medium text-white transition hover:bg-violet-700"
                >
                  <WandSparkles size={18} />
                  Generate Preview
                </button>

              </div>

            </div>

            {/* Generator Information */}

            <aside className="space-y-5">

              <div className="rounded-2xl border bg-card p-5 shadow-sm">

                <h3 className="flex items-center gap-2 font-semibold">
                  <Sparkles
                    size={19}
                    className="text-violet-600"
                  />
                  Generation Summary
                </h3>

                <div className="mt-5 space-y-4 text-sm">

                  <div>
                    <p className="text-xs text-muted-foreground">
                      Content Type
                    </p>

                    <p className="mt-1 font-medium">
                      {selectedTool.title}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-muted-foreground">
                      Topic
                    </p>

                    <p className="mt-1 wrap-break-word font-medium">
                      {topic || "Not specified"}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-muted-foreground">
                      Template
                    </p>

                    <p className="mt-1 font-medium">
                      {selectedTemplate?.name ?? "Not selected"}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-muted-foreground">
                      Cognitive Alignment
                    </p>

                    <p className="mt-1 font-medium capitalize">
                      {alignment}
                    </p>
                  </div>

                  {alignment === "manual" && (
                    <div className="flex flex-wrap gap-2">

                      {selectedLevels.length === 0 && (
                        <p className="text-xs text-muted-foreground">
                          No cognitive levels selected.
                        </p>
                      )}

                      {selectedLevels.map((level) => (
                        <span
                          key={level}
                          className="rounded-full bg-violet-100 px-3 py-1 text-xs text-violet-700"
                        >
                          {level}
                        </span>
                      ))}

                    </div>
                  )}

                </div>

              </div>

              <div className="rounded-2xl border border-violet-200 bg-violet-50 p-5">

                <h3 className="flex items-center gap-2 text-sm font-semibold text-violet-800">
                  <Info size={18} />
                  Human Oversight
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-violet-700">
                  Generated content will remain a draft.
                  Teachers must review and approve all
                  materials before publication.
                </p>

              </div>

              <div className="rounded-2xl border bg-card p-5">

                <h3 className="text-sm font-semibold">
                  Generation Workflow
                </h3>

                <div className="mt-4 space-y-4">

                  {[
                    "Configure content",
                    "Generate draft",
                    "Review and edit",
                    "Approve material",
                    "Publish or export",
                  ].map((step, index) => (
                    <div
                      key={step}
                      className="flex items-center gap-3"
                    >
                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${
                          index === 0
                            ? "bg-violet-600 text-white"
                            : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {index + 1}
                      </span>

                      <span className="text-sm">
                        {step}
                      </span>
                    </div>
                  ))}

                </div>

              </div>

            </aside>

          </div>

        </>
      )}

      {/* AI Chat Workspace */}

      {workspace === "chat" && (
        <>

          <button
            type="button"
            onClick={() => setWorkspace("home")}
            className="flex items-center gap-2 text-sm font-medium text-muted-foreground transition hover:text-violet-600"
          >
            <ArrowLeft size={17} />
            Back to AI Workspace
          </button>

          <div className="flex min-h-150 flex-col overflow-hidden rounded-2xl border bg-card shadow-sm lg:h-180">

            {/* Chat Header */}

            <div className="flex flex-wrap items-center justify-between gap-3 border-b p-5">

              <div className="flex items-center gap-3">

                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-100 text-violet-600">
                  <Sparkles size={23} />
                </div>

                <div>
                  <h2 className="font-semibold">
                    AURA AI Chat
                  </h2>

                  <p className="text-xs text-muted-foreground">
                    Instructional assistance
                  </p>
                </div>

              </div>

              <button
                type="button"
                onClick={() => {
                  setMessages([]);
                  setPrompt("");
                  setAttachment(null);
                }}
                className="flex items-center gap-2 rounded-lg border px-3 py-2 text-sm transition hover:bg-muted"
              >
                <Plus size={16} />
                New Conversation
              </button>

            </div>

            {/* Chat Messages */}

            <div className="min-h-0 flex-1 overflow-y-auto p-6">

              {messages.length === 0 ? (
                <div className="flex min-h-full flex-col items-center justify-center py-12 text-center">

                  <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-100 text-violet-600">
                    <Sparkles size={32} />
                  </div>

                  <h2 className="text-2xl font-bold">
                    How can I help you teach today?
                  </h2>

                  <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
                    Ask for teaching strategies, explanations,
                    resource improvements, or instructional
                    assistance.
                  </p>

                  <div className="mt-6 grid w-full max-w-xl gap-3 sm:grid-cols-2">

                    {[
                      "Suggest classroom activities",
                      "Explain a difficult concept",
                      "Improve my teaching materials",
                      "Suggest teaching strategies",
                    ].map((suggestion) => (
                      <button
                        type="button"
                        key={suggestion}
                        onClick={() =>
                          setPrompt(suggestion)
                        }
                        className="rounded-xl border p-4 text-left text-sm transition hover:border-violet-400 hover:bg-violet-50"
                      >
                        {suggestion}
                      </button>
                    ))}

                  </div>

                </div>
              ) : (
                <div className="mx-auto max-w-3xl space-y-5">

                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex items-start gap-3 ${
                        message.role === "user"
                          ? "flex-row-reverse"
                          : ""
                      }`}
                    >

                      <div
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                          message.role === "user"
                            ? "bg-slate-100 text-slate-600"
                            : "bg-violet-100 text-violet-600"
                        }`}
                      >
                        {message.role === "user" ? (
                          <User size={18} />
                        ) : (
                          <Sparkles size={18} />
                        )}
                      </div>

                      <div
                        className={`max-w-[85%] rounded-2xl px-4 py-3 ${
                          message.role === "user"
                            ? "bg-violet-600 text-white"
                            : "border bg-muted/40"
                        }`}
                      >
                        <p className="mb-1 text-xs font-semibold opacity-80">
                          {message.role === "user"
                            ? "You"
                            : "AURA Assistant"}
                        </p>

                        <p className="whitespace-pre-wrap wrap-break-word text-sm leading-relaxed">
                          {message.content}
                        </p>
                      </div>

                    </div>
                  ))}

                </div>
              )}

            </div>

            {/* Chat Input */}

            <div className="border-t p-5">

              <div className="mx-auto max-w-3xl rounded-2xl border bg-muted/40 p-4 focus-within:border-violet-400">

                {attachment && (
                  <div className="mb-3 flex items-center gap-2 rounded-lg border bg-card p-3 text-sm">

                    <FileText
                      size={17}
                      className="shrink-0 text-violet-600"
                    />

                    <span className="flex-1 truncate">
                      {attachment.name}
                    </span>

                    <button
                      type="button"
                      aria-label="Remove attachment"
                      onClick={() => setAttachment(null)}
                    >
                      <X size={17} />
                    </button>

                  </div>
                )}

                <textarea
                  aria-label="Chat message"
                  value={prompt}
                  onChange={(event) =>
                    setPrompt(event.target.value)
                  }
                  onKeyDown={(event) => {
                    if (
                      event.key === "Enter" &&
                      !event.shiftKey &&
                      !event.nativeEvent.isComposing
                    ) {
                      event.preventDefault();
                      handleSend();
                    }
                  }}
                  placeholder="Ask AURA anything about teaching..."
                  rows={3}
                  className="w-full resize-none bg-transparent text-sm outline-none"
                />

                <div className="mt-3 flex items-center justify-between">

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".pdf,.docx,.pptx,.txt,.png,.jpg,.jpeg"
                    className="hidden"
                    onChange={(event) => {
                      setAttachment(
                        event.target.files?.[0] ?? null
                      );

                      event.target.value = "";
                    }}
                  />

                  <button
                    type="button"
                    onClick={() =>
                      fileInputRef.current?.click()
                    }
                    className="flex items-center gap-2 text-xs text-muted-foreground hover:text-violet-600"
                  >
                    <Paperclip size={18} />
                    Attach supporting files
                  </button>

                  <button
                    type="button"
                    aria-label="Send message"
                    disabled={!prompt.trim() && !attachment}
                    onClick={handleSend}
                    className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-600 text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <Send size={18} />
                  </button>

                </div>

              </div>

              <p className="mt-3 text-center text-xs text-muted-foreground">
                AURA AI Chat &mdash; Frontend Preview
              </p>

            </div>

          </div>

        </>
      )}

      {/* Material Editor */}

      {activeDraft && (
        <MaterialEditor
          key={`${activeDraft.id}-${activeDraft.status}`}
          title={activeDraft.title}
          content={activeDraft.content}
          type={activeDraft.type}
          status={activeDraft.status}
          onApprove={(title, content) => {
            const approved: Generation = {
              ...activeDraft,
              title,
              content,
              status: "Approved",
            };

            setGenerations((previous) => [
              approved,
              ...previous.filter(
                (item) => item.id !== approved.id
              ),
            ]);

            setActiveDraft(approved);
            setWorkspace("home");
          }}
          onReturnToDraft={() => {
            const draft: Generation = {
              ...activeDraft,
              status: "Draft",
            };

            setGenerations((previous) => [
              draft,
              ...previous.filter(
                (item) => item.id !== draft.id
              ),
            ]);

            setActiveDraft(draft);
          }}
          onClose={() => setActiveDraft(null)}
          onSave={(title, content) => {
            const updatedDraft = {
              ...activeDraft,
              title,
              content,
            };

            setGenerations((previous) => [
              updatedDraft,
              ...previous.filter(
                (item) => item.id !== updatedDraft.id
              ),
            ]);

            setActiveDraft(null);
            setWorkspace("home");
          }}
        />
      )}
    </div>
  );
}

