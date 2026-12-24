export type SubjectId = 'coa' | 'ds' | 'de' | 'dstl' | 'python' | 'math1';

export type PriorityKey = 'P1' | 'P2' | 'P3' | 'P4';

export interface RoadmapTopic {
  id: string;
  title: string;
  unit: string;
  detail: string;
  examNote: string;
  yieldLabel: 'Very High' | 'High' | 'High ROI' | 'Section A';
}

export interface PriorityStage {
  key: PriorityKey;
  label: string;
  timeShare: string;
  focusArea: string;
  summary: string;
  topics: RoadmapTopic[];
}

export interface LowYieldUnit {
  unit: string;
  topics: string;
}

export interface PyqUnitRow {
  unit: string;
  lectures: string;
  syllabusScope: string;
  archetypes: string[];
  examYield: string;
}

export interface FormulaItem {
  topic: string;
  unit: string;
  lines: string[];
}

export interface ReferenceTable {
  title: string;
  headers: string[];
  rows: string[][];
  footnote?: string;
}

export interface CodeTemplate {
  title: string;
  unit: string;
  language: string;
  code: string;
}

export interface CourseOutcome {
  code: string;
  level: string;
  description: string;
}

export interface SubjectRoadmap {
  id: SubjectId;
  code: string;
  shortName: string;
  title: string;
  subtitle: string;
  creditsLine: string;
  accentHex: string;
  darkAccentHex: string;
  pdfPath: string;
  pdfFileName: string;
  executiveSummary: string;
  scoringPrincipleTitle: string;
  scoringPrincipleBody: string;
  stages: PriorityStage[];
  lowYield: LowYieldUnit[];
  pyqMatrix: PyqUnitRow[];
  formulas: FormulaItem[];
  referenceTables: ReferenceTable[];
  codeTemplates: CodeTemplate[];
  examTactics: { title: string; body: string }[];
  courseOutcomes: CourseOutcome[];
  textbooks: string[];
}
