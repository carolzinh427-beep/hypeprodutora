"use client";

import { useState } from "react";
import { SiteConfig } from "@/types/site";
import { WhatsAppIcon } from "../SocialIcons";
import Reveal from "../Reveal";

interface BookingSectionProps {
  config: SiteConfig;
}

export default function BookingSection({ config }: BookingSectionProps) {
  const { booking } = config;
  const [selectedContactId, setSelectedContactId] = useState(
    booking.contacts[0]?.id || ""
  );
  const [nome, setNome] = useState("");
  const [cidade, setCidade] = useState("");
  const [dataEvento, setDataEvento] = useState("");
  const [tipoEvento, setTipoEvento] = useState("Show / Casa Noturna");

  const activeContact =
    booking.contacts.find((c) => c.id === selectedContactId) ||
    booking.contacts[0];

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeContact) return;

    const lines = [
      `Olá ${activeContact.name}! Vim pelo site oficial do DJ CR Sheik.`,
      nome ? `Nome / Produtora: ${nome}` : null,
      cidade ? `Cidade / Estado: ${cidade}` : null,
      dataEvento ? `Data prevista: ${dataEvento}` : null,
      `Tipo de evento: ${tipoEvento}`,
      "Gostaria de consultar disponibilidade e condições para contratação.",
    ].filter(Boolean);

    const url = `${activeContact.whatsappUrl}?text=${encodeURIComponent(
      lines.join("\n")
    )}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="contrate"
      className="py-16 sm:py-24 bg-sheik-black border-t border-sheik-purple/25 relative overflow-hidden"
    >
      <div className="animate-glow-breathe absolute -bottom-24 left-1/2 -translate-x-1/2 w-[540px] h-[280px] rounded-full bg-sheik-purple/20 blur-[140px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-sheik-gradient">
              {booking.title}
            </h2>
            <p className="text-sm sm:text-base text-sheik-muted leading-relaxed">
              {booking.subtitle}
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contatos Diretos WhatsApp: Bruno Mineiro & Hugo Santos */}
          <div className="lg:col-span-6 space-y-4">
            {booking.contacts.map((contact, idx) => {
              const directUrl = `${contact.whatsappUrl}?text=${encodeURIComponent(
                contact.defaultMessage
              )}`;
              return (
                <Reveal key={contact.id} delayMs={idx * 100} direction="left">
                  <div className="relative p-6 rounded-3xl bg-sheik-card border border-sheik-purple/45 hover:border-sheik-cyan hover:-translate-y-1 hover:shadow-glow transition-all duration-300 space-y-4 overflow-hidden">
                    <span className="absolute left-0 inset-y-5 w-1.5 rounded-r-full bg-sheik-cyan" />

                    <div className="flex items-start justify-between gap-4 pl-2">
                      <div>
                        <h3 className="text-xl sm:text-2xl font-black uppercase text-sheik-text">
                          {contact.name}
                        </h3>
                        <p className="text-xs text-sheik-muted mt-0.5">
                          {contact.role}
                        </p>
                        <p className="text-sm font-mono text-sheik-mint mt-1.5">
                          {contact.phoneDisplay}
                        </p>
                      </div>
                      <span className="w-12 h-12 rounded-2xl bg-sheik-mint/15 border border-sheik-mint/35 text-sheik-mint flex items-center justify-center shrink-0">
                        <WhatsAppIcon className="w-6 h-6" />
                      </span>
                    </div>

                    <a
                      href={directUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2.5 py-3.5 px-5 rounded-full bg-sheik-mint text-sheik-black text-xs font-extrabold uppercase tracking-widest hover:bg-sheik-cyan transition-colors duration-300 shadow-glow-mint"
                    >
                      <WhatsAppIcon className="w-4 h-4" />
                      <span>Chamar {contact.name} no WhatsApp</span>
                    </a>
                  </div>
                </Reveal>
              );
            })}
          </div>

          {/* Formulário Rápido que Envia Proposta Direto no WhatsApp */}
          <Reveal direction="right" delayMs={140} className="lg:col-span-6">
            <div className="p-6 sm:p-8 rounded-3xl bg-sheik-card border border-sheik-purple/45 shadow-glow-purple space-y-5">
              <div className="h-1 w-16 rounded-full bg-sheik-mint" />
              <div>
                <h3 className="text-xl font-extrabold uppercase text-sheik-text">
                  Enviar Dados do Evento
                </h3>
                <p className="text-xs text-sheik-muted mt-1">
                  Preencha os dados básicos e abra o WhatsApp já com a mensagem pronta para agilizar o atendimento.
                </p>
              </div>

              <form onSubmit={handleWhatsAppSubmit} className="space-y-4">
                <div>
                  <span className="block text-[11px] font-mono uppercase tracking-wider text-sheik-muted mb-2">
                    Enviar para
                  </span>
                  <div className="grid grid-cols-2 gap-2.5">
                    {booking.contacts.map((contact) => (
                      <button
                        key={contact.id}
                        type="button"
                        onClick={() => setSelectedContactId(contact.id)}
                        className={`py-2.5 px-3 rounded-xl text-xs font-bold uppercase tracking-wider border transition-all duration-200 ${
                          selectedContactId === contact.id
                            ? "bg-sheik-gradient text-sheik-black border-transparent shadow-glow"
                            : "bg-sheik-black border-sheik-purple/40 text-sheik-muted hover:text-sheik-text hover:border-sheik-cyan/50"
                        }`}
                      >
                        {contact.name}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="booking-nome"
                      className="block text-[11px] font-mono uppercase tracking-wider text-sheik-muted mb-1"
                    >
                      Seu Nome / Produtora
                    </label>
                    <input
                      id="booking-nome"
                      type="text"
                      required
                      value={nome}
                      onChange={(e) => setNome(e.target.value)}
                      placeholder="Ex: João / Produtora"
                      className="w-full px-3.5 py-3 rounded-xl bg-sheik-black border border-sheik-purple/40 text-sm text-sheik-text placeholder:text-sheik-subtle focus-visible:outline-sheik-cyan"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="booking-cidade"
                      className="block text-[11px] font-mono uppercase tracking-wider text-sheik-muted mb-1"
                    >
                      Cidade / UF
                    </label>
                    <input
                      id="booking-cidade"
                      type="text"
                      required
                      value={cidade}
                      onChange={(e) => setCidade(e.target.value)}
                      placeholder="Ex: Vitória - ES"
                      className="w-full px-3.5 py-3 rounded-xl bg-sheik-black border border-sheik-purple/40 text-sm text-sheik-text placeholder:text-sheik-subtle focus-visible:outline-sheik-cyan"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="booking-data"
                      className="block text-[11px] font-mono uppercase tracking-wider text-sheik-muted mb-1"
                    >
                      Data Prevista
                    </label>
                    <input
                      id="booking-data"
                      type="date"
                      value={dataEvento}
                      onChange={(e) => setDataEvento(e.target.value)}
                      className="w-full px-3.5 py-3 rounded-xl bg-sheik-black border border-sheik-purple/40 text-sm text-sheik-text focus-visible:outline-sheik-cyan"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="booking-tipo"
                      className="block text-[11px] font-mono uppercase tracking-wider text-sheik-muted mb-1"
                    >
                      Tipo de Evento
                    </label>
                    <select
                      id="booking-tipo"
                      value={tipoEvento}
                      onChange={(e) => setTipoEvento(e.target.value)}
                      className="w-full px-3.5 py-3 rounded-xl bg-sheik-black border border-sheik-purple/40 text-sm text-sheik-text focus-visible:outline-sheik-cyan"
                    >
                      <option value="Show / Casa Noturna">Show / Casa Noturna</option>
                      <option value="Festival / Evento Open Air">Festival / Evento Open Air</option>
                      <option value="Formatura / Festa Privada">Formatura / Festa Privada</option>
                      <option value="Publicidade / Campanha">Publicidade / Campanha</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 py-4 px-6 rounded-full bg-sheik-gradient text-sheik-black text-xs font-extrabold uppercase tracking-widest hover:scale-[1.01] transition-all duration-300 shadow-glow"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Enviar Proposta no WhatsApp</span>
                </button>
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
