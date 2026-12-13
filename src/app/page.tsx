import Image from "next/image";
import Header, { Video } from "./components/Header";
import Chat from "./components/Chat";
import { areas, phone, number, address, whatsapp } from "./office";
import { testimonials, events } from "./data/data";
export default function Home() {
  return (
    <>
      <div id="inicio">
        <Image
          className="justice"
          priority
          fill
          sizes="100vw"
          src="/assets/images/about-bg.jpg"
          alt=""
        />
        <Header />
        <main className="wrap hero">
          <div className="label">Advocacia em Curitiba, PR</div>
          <h1>
            Advocacia com
            <br />
            <em>estratégia e ética.</em>
          </h1>
          <p>
            Orientação jurídica personalizada para pessoas e empresas, com
            clareza e compromisso em cada etapa.
          </p>
          <div className="actions">
            <a className="gold" href={whatsapp()}>
              <i className="bi bi-whatsapp" />
              Agendar consulta
            </a>
            <Video />
          </div>
        </main>
      </div>
      <section id="areas" className="wrap">
        <div className="label">Nossos serviços</div>
        <h2>Áreas de atuação</h2>
        <div className="grid">
          {areas.map(([icon, title, description]) => (
            <a
              key={title}
              href={whatsapp("Olá! Gostaria de atendimento em " + title + ".")}
            >
              <i className={"bi bi-" + icon} />
              <i className="bi bi-arrow-up-right" />
              <h3>{title}</h3>
              <p>{description}</p>
            </a>
          ))}
        </div>
      </section>
      <section id="sobre">
        <div className="wrap split">
          <Image
            src="/assets/images/chefs/chefs-1.jpg"
            alt="Dr. Glauber Queiroz"
            width={430}
            height={510}
          />
          <div>
            <div className="label">O escritório</div>
            <h2>Dr. Glauber Queiroz</h2>
            <p>
              À frente do escritório em Curitiba, o advogado fundador Glauber
              Queiroz atende trabalhadores, famílias e empresas. A primeira
              conversa é dedicada a entender o que aconteceu e quais são suas
              prioridades.
            </p>
            <p>
              Da análise de documentos à negociação de acordos e à defesa em
              juízo, explicamos as opções e os próximos passos em linguagem
              simples.
            </p>
            <a className="gold" href="#contato">
              Entrar em contato <i className="bi bi-arrow-down" />
            </a>
          </div>
        </div>
      </section>
      <section className="wrap" id="eventos">
        <div className="label">Eventos</div>
        <h2>Palestras e treinamentos</h2>
        <div className="three">
          {events.map(({ title, image }) => (
            <a
              key={title}
              href={whatsapp("Olá! Quero saber mais sobre " + title + ".")}
            >
              <Image
                src={image.replace(/^\./, "")}
                alt=""
                width={480}
                height={260}
              />
              <h3>{title} ↗</h3>
            </a>
          ))}
        </div>
        <div id="galeria" className="three">
          {[1, 2, 3].map((i) => (
            <Image
              key={i}
              src={"/assets/images/gallery/gallery-" + i + ".jpg"}
              alt={
                [
                  "Balança da Justiça",
                  "Acordo entre profissionais",
                  "Símbolos do Direito",
                ][i - 1]
              }
              width={480}
              height={260}
            />
          ))}
        </div>
        <h2>Depoimentos</h2>
        <div className="three">
          {testimonials.slice(0, 3).map((t) => (
            <blockquote key={t.id}>
              “{t.content}”<strong>{t.client}</strong>
            </blockquote>
          ))}
        </div>
      </section>
      <footer id="contato">
        <div className="wrap">
          <div className="label">Contato</div>
          <h2>Fale com o escritório</h2>
          <a href={"https://maps.google.com/?q=" + encodeURIComponent(address)}>
            {address} ↗
          </a>
          <p>
            <a href={"tel:+" + number}>{phone}</a>
          </p>
          <a className="gold" href={whatsapp()}>
            Conversar pelo WhatsApp <i className="bi bi-whatsapp" />
          </a>
        </div>
      </footer>
      <Chat />
    </>
  );
}
