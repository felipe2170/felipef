"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowIcon } from "@/components/arrow-icon";
import { Authors } from "@/components/authors";
import { StatusTag } from "@/components/status-tag";
import {
  groupTitles,
  recordGroups,
  type Locale,
  type ResearchRecord,
} from "@/lib/research-records";

const filters = [
  "all",
  "manuscripts",
  "accepted",
  "presented",
  "studies",
] as const;
type Filter = (typeof filters)[number];
const labels: Record<Locale, Record<Filter, string>> = {
  en: {
    all: "All work",
    manuscripts: "Manuscripts",
    accepted: "Accepted for 2027",
    presented: "Abstracts and posters",
    studies: "Registered reviews",
  },
  "pt-BR": {
    all: "Todos os trabalhos",
    manuscripts: "Manuscritos",
    accepted: "Aceitos para 2027",
    presented: "Resumos e pôsteres",
    studies: "Revisões registradas",
  },
};
const normalize = (text: string) =>
  text
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();

export function ResearchExplorer({
  records,
  locale = "en",
}: {
  records: ResearchRecord[];
  locale?: Locale;
}) {
  const t = (en: string, pt: string) => (locale === "en" ? en : pt);
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  useEffect(() => {
    const sync = () => {
      const params = new URLSearchParams(window.location.search);
      const f = params.get("type");
      setFilter(filters.includes(f as Filter) ? (f as Filter) : "all");
      setQuery(params.get("q") ?? "");
    };
    sync();
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);
  function update(q: string, f: Filter, replace = false) {
    setQuery(q);
    setFilter(f);
    const url = new URL(window.location.href);
    q ? url.searchParams.set("q", q) : url.searchParams.delete("q");
    f === "all"
      ? url.searchParams.delete("type")
      : url.searchParams.set("type", f);
    window.history[replace ? "replaceState" : "pushState"]({}, "", url);
    window.dispatchEvent(new Event("research-query-change"));
  }
  const matching = records.filter((r) =>
    normalize(
      `${r.title} ${r.authors ?? ""} ${r.detail} ${r.registration ?? ""} ${r.stage} ${r.tags}`,
    ).includes(normalize(query.trim())),
  );
  const count = (f: Filter) =>
    f === "all" ? matching.length : matching.filter((r) => r.kind === f).length;
  const visible = matching.filter((r) => filter === "all" || r.kind === filter);
  const groups = recordGroups
    .map((group) => ({
      group,
      items: visible.filter((r) => r.group === group),
    }))
    .filter(({ items }) => items.length > 0);
  return (
    <div className="research-explorer">
      <div className="research-toolbar">
        <label className="research-search">
          <span>{t("Search research", "Buscar trabalhos")}</span>
          <input
            type="search"
            value={query}
            onChange={(e) => update(e.target.value, filter, true)}
            placeholder={t(
              "Topic, author, or registration number",
              "Tema, autor ou número de registro",
            )}
          />
        </label>
        <div
          className="research-filters"
          role="group"
          aria-label={t(
            "Filter research by type",
            "Filtrar trabalhos por tipo",
          )}
        >
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              onClick={() => update(query, f)}
            >
              {labels[locale][f]}{" "}
              <span className="research-filters__count">{count(f)}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="research-results-meta">
        <p role="status" aria-atomic="true">
          {visible.length}{" "}
          {visible.length === 1
            ? t("record", "registro")
            : t("records", "registros")}
        </p>
        {(query || filter !== "all") && (
          <button type="button" onClick={() => update("", "all")}>
            {t("Clear filters", "Limpar filtros")}
          </button>
        )}
      </div>
      {groups.length ? (
        groups.map(({ group, items }) => (
          <section
            className="research-group"
            key={group}
            id={group === "studies" ? "primary-studies" : `group-${group}`}
            aria-labelledby={`heading-${group}`}
          >
            <h3 id={`heading-${group}`}>{groupTitles[group][locale]}</h3>
            <ul className="research-records">
              {items.map((r) => (
                <li key={r.id} id={`record-${r.id}`}>
                  <p>
                    <StatusTag group={r.group}>{r.stage}</StatusTag>
                  </p>
                  <div>
                    <h4 lang="en">
                      {r.path ? (
                        <Link
                          href={r.path}
                          hrefLang={locale === "en" ? undefined : "en"}
                        >
                          {r.title}
                        </Link>
                      ) : (
                        r.title
                      )}
                    </h4>
                    {r.authors && <Authors names={r.authors} />}
                    {(r.detail || r.url) && (
                      <p className="record-meta">
                        {r.detail && <span>{r.detail}</span>}
                        {r.url && (
                          <a href={r.url}>
                            {r.registration}
                            <ArrowIcon direction="diagonal" inline />
                          </a>
                        )}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))
      ) : (
        <div className="research-empty">
          <h3>{t("No matching work", "Nenhum trabalho encontrado")}</h3>
          <p>
            {t(
              "Try a broader topic or clear the filters.",
              "Tente um tema mais amplo ou limpe os filtros.",
            )}
          </p>
          <button
            type="button"
            className="button-link"
            onClick={() => update("", "all")}
          >
            {t("Show all research", "Mostrar todos os trabalhos")}
          </button>
        </div>
      )}
    </div>
  );
}
