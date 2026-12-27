import Link from "next/link";
import { ArrowIcon } from "@/components/arrow-icon";

export default function NotFound() {
  return (
    <section className="not-found page-frame">
      <h1>Page not found</h1>
      <p>The address may have changed. These pages can help:</p>
      <div className="hero-actions">
        <Link className="button-link" href="/">
          Home <ArrowIcon />
        </Link>
        <Link className="text-link" href="/research">
          Research <ArrowIcon />
        </Link>
        <Link className="text-link" href="/cv">
          CV <ArrowIcon />
        </Link>
      </div>
    </section>
  );
}
