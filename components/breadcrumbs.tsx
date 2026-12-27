import Link from "next/link";
import { JsonLd } from "./json-ld";
import { localizedPath, type Locale } from "@/lib/locale";
import { breadcrumbList } from "@/lib/structured-data";

type Breadcrumb = {
  label: string;
  href?: string;
};

export function Breadcrumbs({
  items,
  locale = "en",
}: {
  items: Breadcrumb[];
  locale?: Locale;
}) {
  const home = localizedPath("/", locale);
  const allItems: Breadcrumb[] = [
    { label: locale === "en" ? "Home" : "Início", href: home },
    ...items,
  ];

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          ...breadcrumbList(
            allItems.map((item) => ({ name: item.label, path: item.href })),
          ),
        }}
      />
      <nav
        className="breadcrumbs"
        aria-label={locale === "en" ? "Breadcrumb" : "Navegação estrutural"}
      >
        <ol>
          {allItems.map((item, index) => (
            <li key={item.label}>
              {item.href && index < allItems.length - 1 ? (
                <Link href={item.href}>{item.label}</Link>
              ) : (
                <span aria-current="page">{item.label}</span>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
