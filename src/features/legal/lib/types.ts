export interface LegalSectionData {
  id: string;
  title: string;
  body: string[];
  bullets?: string[];
}

export interface LegalTableData {
  headers: string[];
  rows: string[][];
}
