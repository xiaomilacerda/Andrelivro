import { ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <main className="not-found-screen">
      <div>
        <span className="section-kicker">PÁGINA NÃO ENCONTRADA · 404</span>
        <h1>Nem toda jornada segue uma linha reta.</h1>
        <p>O endereço que você procura não está disponível. Continue descobrindo novas perspectivas na página inicial.</p>
        <a className="button button-dark" href="/">Voltar ao início <ArrowUpRight size={18}/></a>
      </div>
    </main>
  );
}
