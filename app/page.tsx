import Image from "next/image";
import {
  ArrowDown, ArrowRight, ArrowUpRight, BookOpen, BrainCircuit, Check,
  Compass, Dna, HeartPulse, Leaf, MapPin, MessageCircle, MoveUpRight, Sparkles
} from "lucide-react";
import SiteHeader from "@/components/site-header";
import ContactForm from "@/components/contact-form";
import { getSiteUrl, getWhatsAppUrl } from "@/lib/site";

const lectures = [
  {
    index: "01",
    id: "jornada-em-busca-da-cura",
    kind: "SAÚDE · CONSCIÊNCIA · PREVENÇÃO",
    title: "A Jornada em Busca da Cura",
    short: "Ciência, prevenção e as escolhas que transformam nossa saúde.",
    intro: "A ciência explica os fatores que influenciam nossa saúde. Conhecer esses fatores nos permite fazer escolhas mais conscientes ao longo da vida.",
    topics: ["Genética e epigenética", "Prevenção e fatores de risco", "Hábitos, ambiente e saúde", "Ciência aplicada ao cotidiano"],
    audience: "SIPATs, campanhas de conscientização, semanas de saúde e encontros institucionais.",
    interest: "jornada",
    theme: "lecture-journey",
    icon: HeartPulse
  },
  {
    index: "02",
    id: "longevidade",
    kind: "LONGEVIDADE · VIDA · EQUILÍBRIO",
    title: "A Ciência da Longevidade",
    short: "Como construir uma vida mais longa, saudável e com qualidade.",
    intro: "Uma abordagem científica e acessível sobre envelhecimento saudável e os fatores que influenciam nosso bem-estar em todas as fases da vida.",
    topics: ["Envelhecimento e metabolismo", "Sono e recuperação", "Alimentação e movimento", "Hábitos sustentáveis"],
    audience: "Programas corporativos de qualidade de vida, eventos de RH e encontros de lideranças.",
    interest: "longevidade",
    theme: "lecture-longevity",
    icon: Leaf
  },
  {
    index: "03",
    id: "futuro-da-saude",
    kind: "CIÊNCIA · INOVAÇÃO · FUTURO",
    title: "O Futuro da Saúde",
    short: "Genética, inteligência artificial e as novas fronteiras da medicina.",
    intro: "As descobertas e tecnologias que estão mudando a maneira como entendemos a prevenção, o diagnóstico e o desenvolvimento de novos tratamentos.",
    topics: ["Inteligência artificial na saúde", "Medicina de precisão", "Genética e novas tecnologias", "Pesquisa e inovação"],
    audience: "Congressos, universidades, hospitais, empresas de tecnologia e eventos científicos.",
    interest: "futuro",
    theme: "lecture-future",
    icon: BrainCircuit
  },
];

const itinerary = [
  { moment: "MANHÃ", title: "Conhecimento que provoca novas perguntas", description: "Recepção, café de boas-vindas e palestras conduzidas por André Brunetto, com possibilidade de especialistas convidados." },
  { moment: "ALMOÇO", title: "Gastronomia e conversas que conectam", description: "Uma pausa para compartilhar ideias, experiências e relações, envolvida pela natureza e pela atmosfera do Esphera." },
  { moment: "TARDE", title: "Vivência, troca e reflexão", description: "Workshops, atividades participativas e experiências planejadas de acordo com os objetivos da organização." },
];

const schema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "André Brunetto",
  jobTitle: ["Médico oncologista", "Pesquisador", "Escritor", "Palestrante"],
  description: "Palestrante e pesquisador em saúde, prevenção, longevidade e inovação.",
  url: getSiteUrl(),
  worksFor: { "@type": "Organization", name: "Instituto do Câncer Infantil" },
  knowsAbout: ["Prevenção", "Oncologia", "Longevidade", "Genética", "Epigenética", "Medicina de precisão"],
};

export default function Home() {
  const whatsapp = getWhatsAppUrl("Olá! Gostaria de saber mais sobre as palestras e experiências corporativas de André Brunetto.");
  const bookUrl = process.env.NEXT_PUBLIC_BOOK_URL?.trim();

  return (
    <>
      <SiteHeader />
      <main>
        <section className="hero" id="inicio" aria-labelledby="hero-heading">
          <div className="hero-grain" aria-hidden="true" />
          <div className="container hero-grid">
            <div className="hero-text">
              <div className="eyebrow"><span className="eyebrow-line" /> CIÊNCIA · SAÚDE · DESENVOLVIMENTO HUMANO</div>
              <div className="hero-wordmark">ANDRÉ BRUNETTO</div>
              <h1 id="hero-heading">A ciência amplia o que sabemos.<br/><em>O conhecimento transforma</em> como vivemos.</h1>
              <p className="hero-description">Médico oncologista, pesquisador, escritor e palestrante. Palestras e experiências que aproximam o conhecimento científico das pessoas e das organizações.</p>
              <div className="hero-actions">
                <a href="#palestras" className="button button-dark">Conheça as palestras <ArrowUpRight size={19} /></a>
                <a href="#imersao-esphera" className="text-link">Imersão corporativa <ArrowRight size={19} /></a>
              </div>
              <div className="hero-footnote"><span className="mini-sun" aria-hidden="true">✳</span> Conhecimento com profundidade. Uma perspectiva humana.</div>
            </div>
            <div className="hero-visual">
              <div className="hero-visual-backdrop" aria-hidden="true" />
              <div className="hero-image-frame">
                <Image src="/images/andre-hero.jpg" alt="Retrato profissional de André Brunetto, vestindo blazer claro" fill priority fetchPriority="high" sizes="(max-width: 900px) 92vw, 42vw" className="object-position-hero" />
              </div>
              <div className="hero-side-caption"><span>01 / 04</span> CIÊNCIA & HUMANIDADE</div>
              <div className="hero-seal" aria-hidden="true"><span>CONHECIMENTO<br/>É TRANSFORMAÇÃO</span><Sparkles size={24} strokeWidth={1.2}/></div>
            </div>
          </div>
          <a href="#sobre" className="scroll-hint" aria-label="Continuar para conhecer André"><ArrowDown size={17}/> DESCUBRA</a>
        </section>

        <section className="credential-bar" aria-label="Trajetória de André">
          <div className="container credential-grid">
            <div><span>FORMAÇÃO INTERNACIONAL</span><strong>Universidade de Londres</strong></div>
            <div><span>DOUTORADO EM CIÊNCIAS MÉDICAS</span><strong>UFRGS</strong></div>
            <div><span>ENSINO E PESQUISA</span><strong>Instituto do Câncer Infantil</strong></div>
            <div><span>CIÊNCIA E REFLEXÃO</span><strong>Autor de A Jornada em Busca da Cura</strong></div>
          </div>
        </section>

        <section className="about section" id="sobre" aria-labelledby="about-title">
          <div className="container about-grid">
            <div className="about-visual">
              <div className="about-portrait">
                <Image src="/images/andre-editorial.jpg" alt="Retrato editorial em preto e branco de André Brunetto" fill sizes="(max-width: 900px) 88vw, 41vw" />
              </div>
              <div className="about-side-note">PESQUISAR. COMPREENDER. COMPARTILHAR.</div>
              <div className="about-image-caption"><span>André Brunetto</span><span>Ciência e visão humana</span></div>
            </div>
            <div className="about-copy">
              <span className="section-kicker"><span>01</span> QUEM É ANDRÉ</span>
              <h2 id="about-title" className="section-title">Uma trajetória entre a <em>ciência</em> e as grandes perguntas da vida.</h2>
              <p className="lead">A curiosidade científica pode transformar descobertas em conhecimento acessível, relevante e humano.</p>
              <p>André Brunetto é médico oncologista, pesquisador, escritor e palestrante. Possui mestrado em Oncologia pela Universidade de Londres e doutorado em Ciências Médicas pela UFRGS, com experiência em centros de referência internacional como o Institute of Cancer Research e o Royal Marsden Hospital.</p>
              <p>Atua como Superintendente de Ensino e Pesquisa do Instituto do Câncer Infantil, em Porto Alegre, conectando investigação científica, formação profissional e inovação em saúde.</p>
              <p>É autor de <em>A Jornada em Busca da Cura</em> e um dos idealizadores do Esphera Glamping. Em suas palestras, une ciência, experiência e reflexões sobre prevenção, longevidade e qualidade de vida.</p>
              <div className="about-signature"><span>Transformar conhecimento em novas perspectivas.</span><a href="#contato" className="round-arrow" aria-label="Entre em contato"><ArrowUpRight size={23}/></a></div>
            </div>
          </div>
        </section>

        <section className="statement-section" aria-label="Manifesto de André Brunetto">
          <div className="container statement-inner">
            <span className="statement-star" aria-hidden="true">✳</span>
            <span className="statement-overline">UM CONVITE A OLHAR MAIS LONGE</span>
            <blockquote>“A ciência nos ajuda a compreender a vida. <em>Nossas escolhas ajudam a transformá-la.</em>”</blockquote>
            <span className="statement-credit">ANDRÉ BRUNETTO</span>
          </div>
        </section>

        <section className="lectures section" id="palestras" aria-labelledby="talks-heading">
          <div className="container">
            <div className="section-head">
              <div><span className="section-kicker"><span>02</span> PALESTRAS & CONHECIMENTO</span><h2 className="section-title" id="talks-heading">Ideias que <em>conectam.</em><br/>Conhecimento que permanece.</h2></div>
              <p>Três temas, diferentes perspectivas. Palestras desenvolvidas para ampliar repertórios, estimular reflexão e levar ciência relevante para organizações e eventos.</p>
            </div>
            <div className="lecture-list">
              {lectures.map((talk) => {
                const Icon = talk.icon;
                return (
                  <article className={"lecture-card " + talk.theme} id={talk.id} key={talk.id}>
                    <div className="lecture-visual" aria-hidden="true">
                      <span className="lecture-visual-index">{talk.index}</span>
                      <div className="lecture-orbit"><span className="orbit-one"/><span className="orbit-two"/><Icon size={88} strokeWidth={0.9}/></div>
                      <span className="lecture-visual-caption">ANDRÉ BRUNETTO / PALESTRAS</span>
                    </div>
                    <div className="lecture-copy">
                      <span className="lecture-type">{talk.kind}</span>
                      <h3>{talk.title}</h3>
                      <p className="lecture-subtitle">{talk.short}</p>
                      <p className="lecture-intro">{talk.intro}</p>
                      <div className="lecture-topics">{talk.topics.map((topic) => <span key={topic}><Check size={15}/>{topic}</span>)}</div>
                      <p className="lecture-audience"><strong>Ideal para:</strong> {talk.audience}</p>
                      <a className="link-arrow" href={"/?interesse=" + talk.interest + "#contato"}>Solicitar proposta <ArrowUpRight size={19}/></a>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="mid-visual" aria-label="Ciência e natureza">
          <div className="mid-visual-image"><Image src="/images/esphera-landscape.jpg" alt="Paisagem do Esphera Glamping com domos geodésicos e natureza ao entardecer" fill sizes="100vw" /></div>
          <div className="mid-visual-overlay"><div className="container"><span>OLHAR PARA FORA. OLHAR PARA DENTRO.</span><p>Às vezes, para pensar diferente, <em>precisamos sair do lugar de sempre.</em></p></div></div>
        </section>

        <section className="immersion section" id="imersao-esphera" aria-labelledby="immersion-title">
          <div className="container">
            <div className="immersion-intro">
              <div><span className="section-kicker"><span>03</span> EXPERIÊNCIA CORPORATIVA</span><h2 className="section-title" id="immersion-title">Imersão Corporativa <em>Esphera.</em></h2></div>
              <div><p>Um dia fora do ambiente habitual para ampliar perspectivas e conectar pessoas por meio do conhecimento, da convivência e de experiências significativas.</p><a href="/?interesse=imersao#contato" className="button button-outline-dark">Solicitar proposta para minha empresa <ArrowUpRight size={18}/></a></div>
            </div>
            <div className="immersion-gallery">
              <div className="gallery-item gallery-main">
                <Image src="/images/esphera-interior.jpg" alt="Interior aconchegante do Esphera Glamping, com arquitetura em madeira e vegetação" fill sizes="(max-width: 900px) 100vw, 60vw" />
                <span className="gallery-label">UM ESPAÇO PARA NOVAS IDEIAS <MoveUpRight size={19}/></span>
              </div>
              <div className="gallery-item gallery-secondary">
                <Image src="/images/esphera-dining.jpg" alt="Ambiente gastronômico preparado para encontro corporativo no Esphera" fill sizes="(max-width: 900px) 100vw, 38vw" />
                <span className="gallery-label">ENCONTROS QUE APROXIMAM <MoveUpRight size={19}/></span>
              </div>
            </div>
            <div className="immersion-bottom">
              <div className="immersion-benefits">
                <span className="small-kicker">A EXPERIÊNCIA</span>
                <h3>Ciência, natureza e <em>conexão.</em></h3>
                <p>O Esphera oferece o ambiente. André Brunetto oferece o conhecimento. A programação é construída de acordo com os objetivos de cada empresa, com possibilidade de convidados especializados.</p>
                <div className="benefit-tags"><span><Compass size={17}/> Programa personalizado</span><span><Sparkles size={17}/> Experiência exclusiva</span><span><Leaf size={17}/> Natureza e gastronomia</span></div>
              </div>
              <div className="immersion-itinerary">
                <div className="itinerary-title">UMA JORNADA DE UM DIA <span>PROGRAMA SUGERIDO</span></div>
                {itinerary.map((item, i) => <div className="itinerary-row" key={item.moment}><span className="itinerary-count">0{i + 1}</span><div><span className="itinerary-moment">{item.moment}</span><h4>{item.title}</h4><p>{item.description}</p></div></div>)}
                <a href="/?interesse=imersao#contato" className="link-arrow">Criar uma experiência para minha equipe <ArrowUpRight size={18}/></a>
              </div>
            </div>
          </div>
        </section>

        <section className="book-section section" id="livro" aria-labelledby="book-heading">
          <div className="container book-layout">
            <div className="book-scene">
              <div className="book-halo" aria-hidden="true"/>
              <div className="book-object">
                <Image src="/images/book-cover.svg" alt="Representação gráfica provisória de A Jornada em Busca da Cura, de André Brunetto" width={640} height={900} sizes="(max-width: 900px) 65vw, 350px"/>
              </div>
              <p className="book-image-note">Imagem ilustrativa. Capa definitiva em atualização.</p>
            </div>
            <div className="book-copy">
              <span className="section-kicker"><span>04</span> O LIVRO</span>
              <h2 className="section-title" id="book-heading">A Jornada em Busca da <em>Cura.</em></h2>
              <p className="book-subtitle">Desvendando os mistérios do câncer e sua prevenção.</p>
              <p>Uma obra que reúne ciência, vivência profissional e reflexão sobre o que influencia nossa saúde. André explora os caminhos da medicina, da genética, da prevenção e das escolhas cotidianas, sempre com um olhar humano.</p>
              <div className="book-themes"><span>Prevenção</span><span>Genética e epigenética</span><span>Estilo de vida</span><span>Longevidade</span></div>
              <blockquote>“O conhecimento é o primeiro passo para escolhas mais conscientes.”</blockquote>
              {bookUrl ? <a className="button button-light" href={bookUrl} target="_blank" rel="noopener noreferrer">Conheça o livro <ArrowUpRight size={18}/></a> : <a className="button button-light" href="/?interesse=jornada#contato">Conheça a palestra inspirada no livro <ArrowUpRight size={18}/></a>}
              <div className="book-footnote"><BookOpen size={17} /> Autor: André Brunetto · Editora Buqui · 2025</div>
            </div>
          </div>
        </section>

        <section className="contact section" id="contato" aria-labelledby="contact-heading">
          <div className="container contact-grid">
            <div className="contact-copy">
              <span className="section-kicker"><span>05</span> VAMOS CONVERSAR</span>
              <h2 className="section-title" id="contact-heading">Conhecimento que chega <em>mais longe.</em></h2>
              <p>Leve ciência, novas perspectivas e experiências relevantes para sua organização. Conte um pouco sobre o que procura e solicite uma proposta personalizada.</p>
              <div className="contact-note"><span><Dna size={25} strokeWidth={1.2}/></span><p>Palestras, convenções, programas de desenvolvimento e encontros corporativos pensados para cada público.</p></div>
              {whatsapp && <a href={whatsapp} className="whatsapp-link" target="_blank" rel="noopener noreferrer"><MessageCircle size={20}/> Prefere conversar pelo WhatsApp? <ArrowUpRight size={17}/></a>}
              <div className="contact-location"><MapPin size={18}/> Porto Alegre e Gravataí, Rio Grande do Sul · Eventos em outras localidades sob consulta.</div>
            </div>
            <div className="contact-form-panel"><div className="form-heading"><span>CONTATO COMERCIAL</span><h3>Solicite uma proposta</h3><p>Preencha os campos abaixo para que possamos conhecer sua ideia.</p></div><ContactForm/></div>
          </div>
        </section>
      </main>
      <footer className="footer">
        <div className="container footer-top">
          <div><a href="#inicio" className="footer-wordmark">ANDRÉ BRUNETTO</a><span>CIÊNCIA · SAÚDE · DESENVOLVIMENTO HUMANO</span></div>
          <a className="footer-back" href="#inicio">Voltar ao início <ArrowUpRight size={18}/></a>
        </div>
        <div className="container footer-bottom"><span>© {new Date().getFullYear()} André Brunetto. Todos os direitos reservados.</span><span>Conteúdo educativo. Palestras e experiências, sem atendimento médico pelo site.</span></div>
      </footer>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
    </>
  );
}
