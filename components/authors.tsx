import { siteProfile } from "@/lib/site";

/** Byline as printed in the source, with the site owner's name in bold. */
export function Authors({ names }: { names: string }) {
  const own = siteProfile.publicationName;
  const parts = names.replace(/\.$/, "").split(own);
  return (
    <p className="record-authors">
      {parts.map((part, index) => (
        <span key={index}>
          {index > 0 && <strong>{own}</strong>}
          {part}
        </span>
      ))}
      .
    </p>
  );
}
