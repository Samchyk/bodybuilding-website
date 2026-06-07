"use client"

import { useState } from "react"
import { SITE } from "@/lib/site"

type Status = "idle" | "submitting" | "success"

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle")
  const [values, setValues] = useState({ name: "", email: "", topic: "Általános", message: "" })

  const update = (field: keyof typeof values) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setValues((v) => ({ ...v, [field]: e.target.value }))

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setStatus("submitting")
    // Demonstrációs célú űrlap: a beküldést helyben szimuláljuk, nem küldünk adatot szerverre.
    setTimeout(() => setStatus("success"), 700)
  }

  if (status === "success") {
    return (
      <div className="flex h-full flex-col justify-center border border-border/60 bg-card p-10">
        <p className="font-mono text-xs uppercase tracking-[0.28em] text-bronze">Köszönjük</p>
        <h3 className="mt-4 font-heading text-3xl font-600 uppercase leading-tight tracking-tight text-balance">
          Üzeneted megérkezett
        </h3>
        <p className="mt-4 max-w-md text-pretty leading-relaxed text-muted-foreground">
          Ez egy bemutató űrlap, ezért valódi üzenet nem kerül elküldésre. Közvetlen elérésért írj a{" "}
          <a href={`mailto:${SITE.email}`} className="text-bronze transition-colors hover:text-gold">
            {SITE.email}
          </a>{" "}
          címre.
        </p>
        <button
          type="button"
          onClick={() => {
            setValues({ name: "", email: "", topic: "Általános", message: "" })
            setStatus("idle")
          }}
          className="mt-8 w-fit border border-border bg-transparent px-6 py-3 font-heading text-sm uppercase tracking-[0.18em] text-foreground transition-colors hover:bg-secondary"
        >
          Új üzenet
        </button>
      </div>
    )
  }

  const fieldClass =
    "w-full border border-border bg-input px-4 py-3 text-foreground outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-bronze"

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5 border border-border/60 bg-card p-7 md:p-10">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="flex flex-col gap-2">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">Név</span>
          <input
            required
            type="text"
            value={values.name}
            onChange={update("name")}
            placeholder="Teljes neved"
            className={fieldClass}
          />
        </label>
        <label className="flex flex-col gap-2">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">E-mail</span>
          <input
            required
            type="email"
            value={values.email}
            onChange={update("email")}
            placeholder="te@example.com"
            className={fieldClass}
          />
        </label>
      </div>

      <label className="flex flex-col gap-2">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">Téma</span>
        <select value={values.topic} onChange={update("topic")} className={fieldClass}>
          <option>Általános</option>
          <option>Tartalmi javaslat</option>
          <option>Együttműködés</option>
          <option>Visszajelzés</option>
        </select>
      </label>

      <label className="flex flex-col gap-2">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">Üzenet</span>
        <textarea
          required
          rows={5}
          value={values.message}
          onChange={update("message")}
          placeholder="Írd le, miben segíthetünk…"
          className={`${fieldClass} resize-none`}
        />
      </label>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="mt-2 w-fit bg-bronze px-8 py-3.5 font-heading text-sm uppercase tracking-[0.2em] text-primary-foreground transition-colors hover:bg-gold disabled:opacity-60"
      >
        {status === "submitting" ? "Küldés…" : "Üzenet küldése"}
      </button>
      <p className="text-xs leading-relaxed text-muted-foreground">
        Az űrlap kizárólag bemutató célt szolgál, az adatokat nem tároljuk és nem továbbítjuk.
      </p>
    </form>
  )
}
