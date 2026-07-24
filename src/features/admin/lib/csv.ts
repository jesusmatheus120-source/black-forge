// Gerador de CSV simples, sem dependências novas. Escapa aspas e vírgulas
// conforme RFC 4180 — sempre entre aspas duplas para evitar problemas com
// separador decimal/lista em Excel PT.
function escapeCsvValue(value: unknown): string {
  if (value === null || value === undefined) return "";
  const str = String(value);
  return `"${str.replace(/"/g, '""')}"`;
}

export function buildCsv<T extends Record<string, unknown>>(rows: T[], columns: { key: keyof T; label: string }[]): string {
  const header = columns.map((c) => escapeCsvValue(c.label)).join(",");
  const lines = rows.map((row) => columns.map((c) => escapeCsvValue(row[c.key])).join(","));
  return [header, ...lines].join("\r\n");
}

export function csvResponse(csv: string, filename: string): Response {
  // BOM UTF-8 no início — sem isto o Excel no Windows mostra acentos
  // errados (é o caso mais comum de quem vai abrir isto: PT).
  const bom = "﻿";
  return new Response(bom + csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="${filename}"`,
    },
  });
}
