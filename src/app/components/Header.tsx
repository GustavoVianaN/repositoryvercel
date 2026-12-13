"use client";
import { useState, useRef } from "react";
import { whatsapp } from "../office";
const links = [
  ["inicio", "Início"],
  ["areas", "Áreas de atuação"],
  ["sobre", "O escritório"],
  ["eventos", "Eventos"],
  ["contato", "Contato"],
];
export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
    >
      <div className="wrap bar">
        <a href="#inicio" className="brand" onClick={() => setOpen(false)}>
          <span>
            Glauber Queiroz<small>Advocacia</small>
          </span>
        </a>
        <nav className={open ? "show" : ""}>
          {links.map(([id, label]) => (
            <a key={id} href={"#" + id} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
        </nav>
        <a className="outline" href={whatsapp()}>
          <i className="bi bi-whatsapp" />
          Fale conosco
        </a>
        <button
          className="toggle"
          aria-label="Menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <i className={"bi bi-" + (open ? "x-lg" : "list")} />
        </button>
      </div>
    </header>
  );
}
export function Video() {
  const modal = useRef<HTMLDialogElement>(null);
  const player = useRef<HTMLVideoElement>(null);
  return (
    <>
      <button
        className="watch"
        onClick={() => {
          modal.current?.showModal();
          player.current?.play().catch(() => {
            // O vídeo pode ser fechado antes do início ou exigir reprodução manual.
          });
        }}
      >
        <i className="bi bi-play-fill" />
        Conheça o escritório
      </button>
      <dialog
        ref={modal}
        aria-label="Vídeo do escritório"
        onClose={() => player.current?.pause()}
      >
        <button
          aria-label="Fechar vídeo"
          onClick={() => modal.current?.close()}
        >
          ×
        </button>
        <video
          ref={player}
          controls
          playsInline
          preload="none"
          src="/assets/movies/movie-1.mp4"
        />
      </dialog>
    </>
  );
}
