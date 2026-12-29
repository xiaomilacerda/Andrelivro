import Measurement from "@/components/measurement";
import Image from "next/image";
import { ArrowUpRight, ArrowRight, MessageCircle } from "lucide-react";
import SiteHeader from "@/components/site-header";
import ContactForm from "@/components/contact-form";
import { Gallery, Reading } from "@/components/experience";
import { getSiteUrl, getWhatsAppUrl } from "@/lib/site";

const talks = [
  {
    id: "jornada-em-busca-da-cura",
    interest: "jornada",
    title: "A Jornada em Busca da Cura",
    image: "2",
    alt: "Plateia durante uma apresentação no Esphera",
    audience: "Para SIPATs e campanhas de prevenção",
    text: "O que herdamos e o que podemos mudar? A partir de histórias do livro, mostro como genes, ambiente e hábitos se relacionam. A equipe aprende a distinguir fatores de risco de certezas.",
    more: "Uma conversa sobre prevenção e epigenética que pode ser adaptada ao Setembro Dourado, Outubro Rosa ou Novembro Azul.",
  },
  {
    id: "longevidade",
    interest: "longevidade",
    title: "A Ciência da Longevidade",
    image: "1",
    alt: "Atividade em grupo em meio à natureza no Esphera",
    audience: "Para RH e equipes de qualidade de vida",
    text: "Como cuidar do sono, da alimentação e do movimento quando o trabalho ocupa boa parte do dia? Cada pessoa escolhe um hábito para rever e pensa em como encaixá-lo na rotina.",
    more: "Falamos sobre envelhecimento, metabolismo e recuperação. O grupo discute o que facilita ou dificulta manter uma escolha ao longo do tempo.",
  },
  {
    id: "futuro-da-saude",
    interest: "futuro",
    title: "O Futuro da Saúde",
    image: "14",
    alt: "André Brunetto em retrato de estúdio",
    audience: "Para congressos, universidades e lideranças",
    text: "O que já mudou com a inteligência artificial e a medicina de precisão? Casos da pesquisa em oncologia ajudam a plateia a separar aplicações atuais de hipóteses ainda em estudo.",
    more: "Da descoberta de um marcador genético aos estudos clínicos, acompanhamos as perguntas que uma equipe precisa responder para avaliar uma nova tecnologia.",
  },
];

const testimonials = [
  [
    "Joana K",
    "2020",
    "Excelente profissional, muito empático e com especial cuidado de explicar de uma maneira que o paciente entenda todos os protocolos que indica, passando assim confiança no seu conhecimento.",
  ],
  [
    "Vicente",
    "2021",
    "O dr se mostrou um excelente médico entendendo todos os aspectos da vida e não somente doença. Indicaria fácil ele.",
  ],
  [
    "Alexandre Remião Franciosi",
    "2019",
    "Consulta superou as expectativas. Acompanhamento da saúde e não só tratamento da doença. Um novo paradigma está sendo proposto e é muito bem vindo.",
  ],
];

const sources = [
  ["PubMed", "https://pubmed.ncbi.nlm.nih.gov/?term=Brunetto+AT%5BAuthor%5D"],
  ["Currículo Lattes", "https://lattes.cnpq.br/3092151856113795"],
  [
    "Unisinos",
    "https://www.unisinos.br/pos/component/content/article/andre-brunetto?catid=11&Itemid=101",
  ],
  ["Pesquisa no ICI", "https://ici.ong/pesquisa/"],
  [
    "Estudo sobre sarcoma de Ewing",
    "https://pubmed.ncbi.nlm.nih.gov/40223183/",
  ],
  [
    "Aula com a Unisinos",
    "https://www.acistsl.com.br/noticia/unisinos-e-instituto-do-cancer-infantil-promovem-aula-experiencia-sobre-oncologia-pediatrica",
  ],
];
const schema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "André Brunetto",
  jobTitle: ["Médico oncologista", "Pesquisador", "Escritor", "Palestrante"],
  description:
    "Palestrante e pesquisador em saúde, prevenção, longevidade e inovação.",
  url: getSiteUrl(),
  worksFor: { "@type": "Organization", name: "Instituto do Câncer Infantil" },
  knowsAbout: [
    "Prevenção",
    "Oncologia",
    "Longevidade",
    "Genética",
    "Epigenética",
    "Medicina de precisão",
  ],
};

export default function Home() {
  const whatsapp = getWhatsAppUrl(
    "Olá! Gostaria de saber mais sobre as palestras e experiências corporativas de André Brunetto.",
  );
  const bookUrl =
    process.env.NEXT_PUBLIC_BOOK_URL?.trim() || "https://a.co/d/03D13Mr5";
  const book = {
    "@context": "https://schema.org",
    "@type": "Book",
    name: "A Jornada em Busca da Cura: desvendando os mistérios do câncer e sua prevenção",
    author: { "@type": "Person", name: schema.name },
    publisher: { "@type": "Organization", name: "Buqui" },
    isbn: "9788583387718",
    inLanguage: "pt-BR",
    datePublished: "2025",
    numberOfPages: 142,
    url: getSiteUrl() + "/#livro",
  };
  return (
    <>
      <a className="skip" href="#principal">
        Ir para o conteúdo
      </a>
      <SiteHeader />
      <main id="principal">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify([schema, book]) }}
        />
        <section id="inicio" className="opening">
          <div className="container intro">
            <div className="welcome">
              <p className="byline">André Brunetto</p>
              <h1>
                A ciência nos ajuda a<br className="wide" /> compreender{" "}
                <em>a vida.</em>
              </h1>
              <p className="thought">Nossas escolhas ajudam a transformá-la.</p>
              <p className="lead">
                Sou médico oncologista, pesquisador, escritor e palestrante.
                Levo a ciência para o dia a dia de pessoas e equipes em
                conversas sobre prevenção, longevidade e o futuro da saúde.
              </p>
              <div className="actions">
                <a className="button" href="#palestras">
                  Conheça as palestras <ArrowRight size={19} />
                </a>
                <a className="link" href="#imersao-esphera">
                  Imersão corporativa <ArrowUpRight size={17} />
                </a>
              </div>
            </div>
            <div className="portrait">
              <Image
                priority
                fill
                sizes="(max-width:760px) 76vw, 42vw"
                src="/art/andre.webp"
                alt="André Brunetto sorrindo, de camisa azul e jaleco branco"
              />
              <Image
                className="flower"
                width={500}
                height={680}
                unoptimized
                src="/art/flor.webp"
                alt=""
              />
              {[0, 1, 2].map((n) => (
                <svg
                  key={n}
                  className={"seed s" + n}
                  aria-hidden="true"
                  viewBox="0 0 50 60"
                  fill="none"
                  stroke="currentColor"
                >
                  <path d="M26 20Q25 43 15 51" />
                  <ellipse
                    cx="15"
                    cy="51"
                    rx="1.2"
                    ry="5"
                    transform="rotate(29 15 51)"
                    fill="currentColor"
                  />
                  {Array.from({ length: 17 }, (_, j) => (
                    <path
                      key={j}
                      transform={"rotate(" + (j - 8) * 10 + " 26 20)"}
                      d="M26 20Q24 10 26 3"
                    />
                  ))}
                </svg>
              ))}
            </div>
          </div>
          <div className="container facts">
            <div>
              <strong>20+ anos</strong>de medicina e pesquisa
            </div>
            <div>
              <strong>5 anos em Londres</strong>Royal Marsden e Institute of
              Cancer Research
            </div>
            <div>
              <strong>50+ publicações</strong>em revistas científicas
            </div>
            <div>
              <strong>1.000+ citações</strong>
              <a
                href="https://www.rankless.org/authors/andre-tesainer-brunetto"
                target="_blank"
                rel="noopener noreferrer"
              >
                Fonte · Rankless ↗
              </a>
            </div>
          </div>
        </section>
        <section className="container pair space" id="sobre">
          <div className="photo reveal">
            <Image
              fill
              sizes="(max-width:760px) 90vw, 38vw"
              src="/art/7.webp"
              alt="André Brunetto em preto e branco"
            />
          </div>
          <div className="reveal">
            <small>Trajetória profissional e científica</small>
            <h2>
              Antes de explicar, <em>ouvir.</em>
            </h2>
            <p>
              Depois de anos de prática clínica em oncologia no Brasil e na
              Inglaterra, desde 2021 dedico-me integralmente à pesquisa, ao
              ensino e às palestras — levando para empresas, universidades e
              eventos o que aprendi sobre ciência, saúde e, principalmente,
              sobre pessoas.
            </p>
            <p>
              Hoje sou superintendente de Ensino e Pesquisa do Instituto do
              Câncer Infantil, em Porto Alegre. Também sou autor de{" "}
              <a href="#livro">A Jornada em Busca da Cura</a>.
            </p>
            <details>
              <summary>Minha pesquisa e formação</summary>
              <p>
                Sou mestre em Oncologia pela Universidade de Londres e doutor em
                Ciências Médicas pela UFRGS. Em Londres, estudei o
                desenvolvimento de novos medicamentos contra o câncer. Hoje,
                parte do meu trabalho envolve a oncologia pediátrica e o estudo
                do sarcoma de Ewing.
              </p>
              <div className="sources">
                {sources.map(([label, url]) => (
                  <a
                    key={url}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {label} <ArrowUpRight size={15} />
                  </a>
                ))}
              </div>
            </details>
          </div>
        </section>
        <section id="palestras" className="space container">
          <h2>
            Palestras para <em>sua equipe</em>
          </h2>
          <div className="three">
            {talks.map((t) => (
              <article key={t.id} className="reveal" id={t.id}>
                <div className="scene">
                  <Image
                    fill
                    src={"/art/" + t.image + ".webp"}
                    alt={t.alt}
                    sizes="(max-width:760px) 90vw, 31vw"
                  />
                </div>
                <div className="copy">
                  <small>{t.audience}</small>
                  <h3>{t.title}</h3>
                  <p>{t.text}</p>
                  <details>
                    <summary>Temas da conversa</summary>
                    <p>{t.more}</p>
                    {t.interest === "jornada" && (
                      <a href="#livro">Conheça o livro</a>
                    )}
                  </details>
                  <a
                    className="link"
                    data-interest={t.interest}
                    href="#contato"
                  >
                    Solicitar proposta <ArrowUpRight size={18} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section id="imersao-esphera">
          <div className="vista">
            <Image
              fill
              src="/art/4.webp"
              sizes="100vw"
              alt="Domos do Esphera Glamping entre as colinas de Gravataí ao entardecer"
            />
            <p className="reveal">
              Às vezes, para pensar diferente, precisamos{" "}
              <em>sair do lugar de sempre.</em>
            </p>
          </div>
          <div className="container pair space">
            <div className="reveal">
              <small>Gravataí, RS · Encontro presencial</small>
              <h2>
                Imersão Corporativa <em>Esphera</em>
              </h2>
              <p>
                Sou um dos idealizadores do Esphera Glamping. Aqui, conduzo um
                dia de atividades que planejamos juntos, de acordo com os
                objetivos da sua equipe.
              </p>
              <dl>
                <dt>Manhã</dt>
                <dd>
                  Café de boas-vindas e duas palestras. A segunda pode incluir
                  um especialista convidado.
                </dd>
                <dt>Almoço</dt>
                <dd>
                  Uma pausa à mesa para conversar sobre as ideias da manhã.
                </dd>
                <dt>Tarde</dt>
                <dd>
                  Workshop, integração na natureza e uma conversa sobre o que
                  levar de volta ao trabalho.
                </dd>
              </dl>
              <a className="button" data-interest="imersao" href="#contato">
                Planejar a imersão da minha empresa <ArrowUpRight size={18} />
              </a>
            </div>
            <Gallery />
          </div>
        </section>
        <section id="depoimentos" className="container voices reveal">
          <small>Depoimentos e reconhecimento profissional</small>
          <h2>
            O olhar dos <em>pacientes</em>
          </h2>
          <p>
            Depoimentos registrados na Doctoralia durante meus anos de prática
            clínica.
          </p>
          <div className="three">
            {testimonials.map(([name, year, quote]) => (
              <figure key={name}>
                <span aria-hidden="true">“</span>
                <blockquote>{quote}</blockquote>
                <figcaption>
                  {name}
                  <br />
                  via Doctoralia, {year}
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="preface">
            <h3>
              Nos prefácios <em>do livro</em>
            </h3>
            <p>
              A jornalista Rosane de Oliveira escreve sobre a experiência de
              receber um diagnóstico de câncer. O cirurgião e escritor J.J.
              Camargo relembra a influência do meu pai na minha escolha pela
              oncologia.
            </p>
          </div>
        </section>
        <section id="livro" className="container pair space">
          <div className="paper reveal">
            <Image
              width={650}
              height={975}
              sizes="(max-width:760px) 52vw, 305px"
              src="/art/rosto.webp"
              alt="Folha de rosto original de A Jornada em Busca da Cura"
            />
            <Image
              unoptimized
              src="/art/flor.webp"
              alt=""
              width={500}
              height={680}
            />
          </div>
          <div className="reveal">
            <small>O livro · Buqui, 2025 · 142 páginas</small>
            <h2>
              A Jornada em Busca <em>da Cura</em>
            </h2>
            <p>
              A história do meu tio Boromeu me fez perguntar quanto do nosso
              destino está escrito nos genes. Neste livro, conto histórias de
              pacientes e de pesquisa para explicar como o câncer surge e o que
              sabemos sobre prevenção.
            </p>

            <div className="actions">
              <a
                className="button"
                data-channel="amazon"
                href={bookUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Comprar na Amazon <ArrowUpRight size={18} />
              </a>
              <a
                className="link"
                href="https://www.instagram.com/jornadaembuscadacura/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Instagram do livro <ArrowUpRight size={17} />
              </a>
              <a className="link" href="#jornada-em-busca-da-cura">
                Conheça a palestra <ArrowRight size={17} />
              </a>
            </div>
            <Reading />
          </div>
        </section>
        <section id="valores">
          <div className="container space values-layout">
            <div className="values-intro">
              <small>Além da trajetória profissional</small>
              <h2>
                Escolhas que <em>traduzem valores</em>
              </h2>
              <p>
                A maneira como escolhemos viver diz muito sobre aquilo em que
                acreditamos.
              </p>
            </div>
            <div>
              <p>
                Para além da minha trajetória na medicina e na ciência, existem
                escolhas pessoais que ajudam a definir quem sou.
              </p>
              <p>
                Ao lado da minha esposa, Roberta, escolhi viver no campo e criar
                nossos três filhos em contato com a natureza. Valorizamos a
                convivência familiar, a boa alimentação e o incentivo à prática
                esportiva desde a infância.
              </p>
            </div>
            <div className="swim">
              <Image
                className="swim-action"
                src="/art/andre-borboleta.webp"
                width={1600}
                height={1052}
                sizes="(max-width: 760px) 88vw, (max-width: 1400px) 60vw, 830px"
                alt="André Brunetto de braços abertos durante o nado borboleta"
              />
              <div className="swim-story">
                <h3>
                  Dentro <em>da água</em>
                </h3>
                <p>
                  Desde a infância, a natação é uma das minhas grandes paixões.
                  Fui atleta federado e hoje disputo provas de natação máster no
                  Brasil e no exterior. O surfe é outra paixão, que reúne
                  movimento e liberdade.
                </p>
                <p>
                  Em 2019, representando a Associação Leopoldina Juvenil, venci
                  os 50 metros peito na faixa dos 40 anos no Campeonato Estadual
                  Máster de Verão.
                </p>
                <a
                  className="link"
                  href="https://www.juvenil.com.br/portal/imgs/arquivos/campeonato-estadual-master-de-vera771o-2019-resultado-final.pdf#page=14"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Resultado oficial · 34,18 s (PDF) <ArrowUpRight size={16} />
                </a>
              </div>
              <Image
                className="swim-portrait"
                src="/art/andre-raia.webp"
                width={1067}
                height={1600}
                sizes="(max-width: 760px) 65vw, (max-width: 1400px) 27vw, 360px"
                alt="Retrato em preto e branco de André na borda da piscina, com a touca da ALJ"
              />
            </div>
            <div className="values-close">
              <p>
                Dessa mesma filosofia de vida nasceu o Esphera Glamping, um
                projeto familiar que valoriza o tempo, a simplicidade e as
                experiências compartilhadas.
              </p>
              <p>
                Acredito que a saúde é construída, em grande parte, nas escolhas
                que fazemos diariamente: nos nossos hábitos, nas relações que
                cultivamos e no ambiente em que vivemos.
              </p>
            </div>
            <div className="values-end">
              <p className="signature">
                Mais do que transmitir esses princípios, procuro vivê-los e
                compartilhá-los com meus filhos.
              </p>
              <Image
                src="/art/sementes.webp"
                width={400}
                height={214}
                alt=""
                unoptimized
              />
            </div>
          </div>
        </section>
        <section id="contato" className="space">
          <div className="container pair">
            <div>
              <h2>
                Vamos <em>conversar?</em>
              </h2>
              <p>
                Conte um pouco sobre sua equipe e o encontro que você imagina.
                Minha equipe retorna com uma proposta personalizada.
              </p>
              {whatsapp && (
                <a
                  className="link"
                  data-channel="whatsapp"
                  href={whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle size={18} /> Conversar pelo WhatsApp
                </a>
              )}
            </div>
            <ContactForm />
          </div>
        </section>
      </main>
      <footer className="container">
        <span>André Brunetto · Ciência, Saúde e Desenvolvimento Humano</span>
        <Measurement />
        <a href="#inicio">Voltar ao início ↑</a>
      </footer>
    </>
  );
}
