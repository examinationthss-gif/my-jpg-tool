export type ToolCategory = 'convert' | 'compress' | 'edit' | 'metadata' | 'effects';

export interface FAQItem {
  question: string;
  answer: string;
}

export interface ToolMetadata {
  id: string;
  name: string;
  title: string;
  description: string;
  longDescription: string;
  icon: string;
  category: ToolCategory;
  acceptedFileTypes: string; // e.g. "image/jpeg,image/png"
  inputLabel: string;
  instructions: string[];
  faqs: FAQItem[];
  metaKeywords: string[];
}

export interface ActiveToolState {
  file: File | null;
  previewUrl: string | null;
  processing: boolean;
  error: string | null;
  completed: boolean;
  resultUrl: string | null;
  resultSize: number | null;
  resultName: string | null;
}

export interface Breadcrumb {
  label: string;
  view: string;
}
