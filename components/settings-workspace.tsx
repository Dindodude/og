"use client";

import { useMemo, useState } from "react";
import type { AppSnapshot, Category } from "@/lib/types";

function classifyText(input: string, categories: Category[]) {
  const lower = input.toLowerCase();
  const match = categories.find((category) => category.rules.some((rule) => lower.includes(rule.toLowerCase())));
  return match?.name ?? "Unmatched";
}

function parseCsv(text: string) {
  const [headerLine, ...rows] = text.split(/\r?\n/).filter(Boolean);
  if (!headerLine) return { headers: [] as string[], rows: [] as string[][] };
  const headers = headerLine.split(",").map((item) => item.trim());
  return {
    headers,
    rows: rows.slice(0, 5).map((row) => row.split(",").map((item) => item.trim()))
  };
}

export function SettingsWorkspace({ snapshot }: { snapshot: AppSnapshot }) {
  const [categories, setCategories] = useState(snapshot.categories);
  const [importText, setImportText] = useState("");
  const [csvText, setCsvText] = useState("title,phone,city,categoryName\nShane's Northern Tire,+1 204-201-3340,Kenora,Tire Shop");
  const [testText, setTestText] = useState("Mobile tire and alignment shop");
  const [newCategory, setNewCategory] = useState({ name: "", color: "#68aefc", rules: "" });

  const csvPreview = useMemo(() => parseCsv(csvText), [csvText]);
  const detectedCategory = useMemo(() => classifyText(testText, categories), [testText, categories]);

  return (
    <div className="stack">
      <section className="card">
        <div className="section-head">
          <div>
            <div className="eyebrow">Backup and import</div>
            <h2>Keep the old safety nets</h2>
          </div>
        </div>
        <div className="button-row">
          <button
            className="ghost-button primary"
            type="button"
            onClick={() => {
              const blob = new Blob([JSON.stringify(snapshot, null, 2)], { type: "application/json" });
              const url = URL.createObjectURL(blob);
              const link = document.createElement("a");
              link.href = url;
              link.download = "leados-backup.json";
              link.click();
              URL.revokeObjectURL(url);
            }}
          >
            Export Backup
          </button>
          <button className="tiny-button" type="button">Import Backup</button>
        </div>
        <textarea
          className="notes-box"
          value={importText}
          onChange={(event) => setImportText(event.target.value)}
          placeholder="Paste a backup JSON here to validate the import structure."
        />
        <div className="text-list-item">
          {importText
            ? (() => {
                try {
                  const parsed = JSON.parse(importText);
                  return `Import looks valid at a glance. Keys found: ${Object.keys(parsed).join(", ")}`;
                } catch {
                  return "Import JSON is not valid yet.";
                }
              })()
            : "Paste a backup snapshot here to validate it before wiring persistence."}
        </div>
      </section>

      <section className="card">
        <div className="section-head">
          <div>
            <div className="eyebrow">CSV import</div>
            <h2>Mapping and category preview</h2>
          </div>
        </div>
        <textarea className="notes-box" value={csvText} onChange={(event) => setCsvText(event.target.value)} />
        <div className="mini-grid">
          <div className="mini-card">
            <strong>Headers</strong>
            <p>{csvPreview.headers.join(", ") || "No headers found"}</p>
          </div>
          <div className="mini-card">
            <strong>Auto-category check</strong>
            <p>{csvPreview.rows[0]?.join(" | ") ?? "No row preview yet"}</p>
          </div>
        </div>
      </section>

      <section className="card">
        <div className="section-head">
          <div>
            <div className="eyebrow">Categories</div>
            <h2>Category rules and auto-categorization</h2>
          </div>
        </div>
        <div className="toolbar-grid four-up">
          <input className="control-input" placeholder="Category name" value={newCategory.name} onChange={(event) => setNewCategory((current) => ({ ...current, name: event.target.value }))} />
          <input className="control-input" placeholder="Color" value={newCategory.color} onChange={(event) => setNewCategory((current) => ({ ...current, color: event.target.value }))} />
          <input className="control-input" placeholder="Rules: comma separated" value={newCategory.rules} onChange={(event) => setNewCategory((current) => ({ ...current, rules: event.target.value }))} />
          <button
            className="ghost-button primary"
            type="button"
            onClick={() => {
              if (!newCategory.name.trim()) return;
              setCategories((current) => [
                ...current,
                {
                  id: `cat-${Date.now()}`,
                  name: newCategory.name.trim(),
                  color: newCategory.color,
                  rules: newCategory.rules.split(",").map((rule) => rule.trim()).filter(Boolean)
                }
              ]);
              setNewCategory({ name: "", color: "#68aefc", rules: "" });
            }}
          >
            Add Category
          </button>
        </div>
        <div className="text-list">
          {categories.map((category) => (
            <div key={category.id} className="text-list-item">
              <strong>{category.name}</strong>
              <br />
              Rules: {category.rules.join(", ")}
            </div>
          ))}
        </div>
        <div className="mini-grid">
          <div className="mini-card">
            <strong>Test text</strong>
            <textarea className="notes-box compact-textarea" value={testText} onChange={(event) => setTestText(event.target.value)} />
          </div>
          <div className="mini-card">
            <strong>Detected category</strong>
            <p>{detectedCategory}</p>
          </div>
        </div>
      </section>
    </div>
  );
}
