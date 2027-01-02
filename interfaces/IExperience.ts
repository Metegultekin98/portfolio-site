export interface WorkGroup {
  title?: string;
  highlights: string[];
  link?: {
    label: string;
    href: string;
  };
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  summary: string;
  work?: WorkGroup[];
}
