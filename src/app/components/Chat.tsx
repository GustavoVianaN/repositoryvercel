"use client";
import { useEffect, useRef, useState } from "react";
import { address, areas, whatsapp } from "../office";
const choices = [
  "Agendar consulta",
  "Áreas de atuação",
  "Onde fica o escritório?",
  "Falar com a equipe",
];
function answer(input: string) {
  const q = input
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
  if (/onde|endereco|local|fica|curitiba/.test(q))
    return (
      "Estamos na " +
      address +
      ". Combine sua visita com a equipe pelo WhatsApp."
    );
  if (/preco|valor|custo|quanto|honorario/.test(q))
    return "A equipe informa os valores conforme o tipo de atendimento. Você pode pedir uma estimativa pelo WhatsApp.";
  if (/horario|agend|consulta|marcar/.test(q))
    return "Para agendar, envie pelo WhatsApp o assunto e os melhores dias e horários para você. A equipe vai confirmar a disponibilidade.";
  if (/equipe|pessoa|humano|advogado|whats|telefone/.test(q))
    return "Toque em “Falar pelo WhatsApp” para conversar diretamente com a equipe.";
  if (/area|atuacao|servico/.test(q))
    return (
      "Atuamos em " +
      areas.map((a) => a[1]).join(", ") +
      ". Qual dessas áreas você procura?"
    );
  const area = areas.find((a) => new RegExp(a[3]).test(q));
  if (area)
    return (
      area[1] + " — " + area[2] + " Quer agendar uma conversa com o advogado?"
    );
  if (/^(oi|ola|bom dia|boa tarde|boa noite)/.test(q))
    return "Olá! Posso ajudar com as áreas de atuação, localização e agendamento. O que você procura?";
  return "Para essa pergunta, recomendo falar com a equipe pelo WhatsApp. Posso ajudar aqui com agendamento, localização ou áreas de atuação.";
}
export default function Chat() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<string[]>([]);
  const pending = messages.length % 2 === 1;
  const log = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
    if (!pending) return;
    const timer = setTimeout(
      () => setMessages([...messages, answer(messages[messages.length - 1])]),
      650,
    );
    return () => clearTimeout(timer);
  }, [messages, pending, open]);
  function send(value: string) {
    if (value.trim() && !pending) setMessages([...messages, value.trim()]);
  }
  function close() {
    setOpen(false);
    trigger.current?.focus();
  }
  return (
    <>
      <button
        className="launcher"
        aria-label="Abrir atendimento"
        ref={trigger}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        <i className={"bi bi-" + (open ? "chevron-down" : "chat-dots")} />
      </button>
      {open && (
        <aside
          role="dialog"
          aria-label="Atendimento virtual"
          onKeyDown={(e) => {
            if (e.key === "Escape") close();
          }}
        >
          <div className="chatTitle">
            Assistente virtual
            <button aria-label="Fechar atendimento" onClick={close}>
              ×
            </button>
          </div>
          <div ref={log} className="log">
            <div role="log">
              <p>
                Olá! Sou o assistente virtual da Glauber Queiroz Advocacia. Como
                posso ajudar? Evite enviar dados pessoais aqui.
              </p>
              {messages.map((m, i) => (
                <p key={i} className={i % 2 ? "" : "mine"}>
                  {m}
                </p>
              ))}
              {pending && <p>Digitando…</p>}
            </div>
            {choices.map((c) => (
              <button key={c} disabled={pending} onClick={() => send(c)}>
                {c}
              </button>
            ))}
          </div>
          <a href={whatsapp("Olá! Gostaria de falar com a equipe.")}>
            <i className="bi bi-whatsapp" /> Falar pelo WhatsApp
          </a>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (pending) return;
              const field = e.currentTarget.elements.namedItem(
                "question",
              ) as HTMLInputElement;
              send(field.value);
              field.value = "";
            }}
          >
            <input
              autoFocus
              name="question"
              aria-label="Mensagem"
              placeholder="Digite sua mensagem…"
              maxLength={500}
            />
            <button disabled={pending} aria-label="Enviar">
              <i className="bi bi-send" />
            </button>
          </form>
        </aside>
      )}
    </>
  );
}
