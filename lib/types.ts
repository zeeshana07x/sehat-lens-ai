export type Lang = "en" | "ur" | "sd";
export type Flag = "low" | "high" | "normal" | "unknown";
export interface Test { name: string; value: string; unit: string; range: string; flag: Flag; explain: Record<Lang, string> }
export interface ReportResult { labName: string; legible: boolean; warning: string; tests: Test[] }
export type Verdict = "supported" | "contradicted" | "context_dependent" | "insufficient";
export interface Source { id: string; org: string; title: string; url: string; excerpt: string; checked?: string }
export interface CheckResult { verdict: Verdict; explanation: string; sources: Source[] }
