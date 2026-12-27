import Link from "next/link";
import { ArrowIcon } from "@/components/arrow-icon";

export default function NotFound() {
  return (
    <section className="not-found page-frame">
      <h1>Página não encontrada</h1>
      <p>O endereço pode ter mudado. Estas páginas podem ajudar:</p>
      <div className="hero-actions">
        <Link className="button-link" href="/pt-br">
          Início <ArrowIcon />
        </Link>
        <Link className="text-link" href="/pt-br/research">
          Pesquisa <ArrowIcon />
        </Link>
        <Link className="text-link" href="/pt-br/cv">
          Currículo <ArrowIcon />
        </Link>
      </div>
    </section>
  );
}
