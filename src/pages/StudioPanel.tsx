import { useCallback, useEffect, useMemo, useState, type FormEvent, type ReactNode } from "react";
import SEO from "@/components/SEO";
import { inputCls, labelCls, primaryBtn, secondaryBtn } from "@/components/studio/styles";
import { cn } from "@/lib/utils";
import { ApiError, studioGet, studioPost } from "@/lib/studioApi";
import {
  CLOSE_HOUR,
  HOLD_HOURS,
  OPEN_HOUR,
  formatEuros,
  formatTimes,
  helsinkiToday,
  occurrences,
  type PanelBooking,
  type Repeat,
  type Times,
} from "@/lib/studioBooking";

type PanelData = { online: boolean; googleConnected: boolean; bookings: PanelBooking[] };
type Tab = "open" | "confirmed" | "closed";

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const when = (t: Times) => cap(formatTimes(t, "es"));

const TAGS = {
  new: ["Nueva", "bg-[#d92632] text-white"],
  talking: ["En conversación", "bg-foreground/10"],
  awaiting_payment: ["Espera pago", "bg-[#ffe08a] text-black"],
  confirmed: ["Confirmada", "bg-foreground text-background"],
  rejected: ["Rechazada", "border border-border"],
  cancelled: ["Cancelada", "border border-border"],
} as const;

const tagOf = (b: PanelBooking): readonly [string, string] => {
  if (b.proposal) return ["Cambio propuesto", "bg-[#ffe08a] text-black"];
  if (b.holdExpired) return ["Venció el pago", "bg-[#d92632] text-white"];
  if (b.status === "confirmed" && !b.paid) return ["Falta cobrar", "bg-[#ffe08a] text-black"];
  return TAGS[b.status];
};

const tabOf = (b: PanelBooking): Tab =>
  b.status === "confirmed" ? "confirmed" : ["rejected", "cancelled"].includes(b.status) ? "closed" : "open";

const errorText = (e: unknown) => {
  const { code, detail } = e instanceof ApiError ? e : { code: "", detail: "" };
  switch (code) {
    case "taken": return `Ese horario se cruza con otra reserva${detail ? `: ${detail}` : ""}.`;
    case "calendar_clash": return `En tu Google Calendar ya hay algo a esa hora: ${detail}.`;
    case "calendar_unreadable": return "No pude leer tu Google Calendar, así que no sé si el horario está libre.";
    case "invalid": return "Revisá los datos: el horario tiene que ser futuro, terminar antes de medianoche y, si se repite, tener una fecha final posterior.";
    case "changed": return "La reserva cambió mientras tanto. Ya actualicé los datos: revisalos antes de seguir.";
    case "signed_out": return "Se cerró tu sesión. Volvé a entrar.";
    default: return "No se pudo guardar. Probá de nuevo.";
  }
};

const TEMPLATES = {
  en: [
    ["Está libre", (n: string, w: string) => `Hi ${n}! The studio is free: ${w}. Shall we book it for you?`],
    ["Pedir más datos", (n: string) => `Hi ${n}! Could you tell us a little more about your plans, and whether you need tables, chairs or music equipment?`],
    ["Recordar el pago", (n: string, w: string) => `Hi ${n}! A friendly reminder that we are waiting for your payment for ${w}.`],
    ["No disponible", (n: string, w: string) => `Hi ${n}, unfortunately we cannot offer ${w}. Would another day work for you?`],
  ],
  fi: [
    ["Está libre", (n: string, w: string) => `Hei ${n}! Studio on vapaana: ${w}. Varataanko aika sinulle?`],
    ["Pedir más datos", (n: string) => `Hei ${n}! Kertoisitko hieman lisää suunnitelmistasi ja siitä, tarvitsetko pöytiä, tuoleja tai äänentoistoa?`],
    ["Recordar el pago", (n: string, w: string) => `Hei ${n}! Ystävällinen muistutus: odotamme vielä maksuasi varauksesta ${w}.`],
    ["No disponible", (n: string, w: string) => `Hei ${n}, valitettavasti emme voi tarjota tätä aikaa: ${w}. Sopisiko jokin toinen päivä?`],
  ],
} as const;

const HourSelect = ({ value, onChange, id }: { value: number; onChange: (n: number) => void; id: string }) => (
  <label className={labelCls}>Desde
    <select id={id} className={inputCls} value={value} onChange={(e) => onChange(Number(e.target.value))}>
      {Array.from({ length: CLOSE_HOUR - OPEN_HOUR }, (_, i) => OPEN_HOUR + i).map((h) => <option key={h} value={h}>{h}:00</option>)}
    </select>
  </label>
);
const DurationSelect = ({ value, onChange, id }: { value: number; onChange: (n: number) => void; id: string }) => (
  <label className={labelCls}>Duración
    <select id={id} className={inputCls} value={value} onChange={(e) => onChange(Number(e.target.value))}>
      {Array.from({ length: CLOSE_HOUR - OPEN_HOUR }, (_, i) => i + 1).map((h) => <option key={h} value={h}>{h} h</option>)}
    </select>
  </label>
);

/** A problem saving. For clashes with the club's own calendar it can be forced. */
const Problem = ({ error, onForce }: { error: unknown; onForce: () => void }) => {
  if (!error) return null;
  const canForce = error instanceof ApiError && error.code.startsWith("calendar_");
  return (
    <div role="alert" className="rounded-lg bg-[#d92632]/15 p-4 text-[1.5rem] space-y-3">
      <p className="font-medium">{errorText(error)}</p>
      {canForce && <button type="button" className={secondaryBtn} onClick={onForce}>Guardar igual</button>}
    </div>
  );
};

const SignIn = ({ onDone }: { onDone: () => void }) => {
  const [token, setToken] = useState(() => window.location.hash.match(/^#entrar=([\w-]+)$/)?.[1] ?? "");
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"" | "sent" | "expired" | "error">("");
  const [working, setWorking] = useState(false);

  // The link opens this button instead of signing in by itself: mail filters
  // open links too, and would use up the single sign-in.
  const enter = async () => {
    setWorking(true);
    try {
      await studioPost("admin", { action: "enter", token });
      history.replaceState(null, "", "/panel");
      onDone();
    } catch (e) {
      history.replaceState(null, "", "/panel");
      setToken("");
      setState(e instanceof ApiError && e.code === "link_expired" ? "expired" : "error");
    } finally {
      setWorking(false);
    }
  };
  const ask = async (e: FormEvent) => {
    e.preventDefault();
    setWorking(true);
    try {
      await studioPost("admin", { action: "login", email });
      setState("sent");
    } catch {
      setState("error");
    } finally {
      setWorking(false);
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-[42rem] rounded-3xl border border-border bg-card p-8 space-y-6 text-[1.6rem]">
        <h1 className="font-serif text-[3.4rem] leading-tight">Reservas del estudio</h1>
        {token ? (
          <button className={cn(primaryBtn, "w-full")} disabled={working} onClick={enter}>Entrar al panel</button>
        ) : state === "sent" ? (
          <p role="status">Si ese email tiene acceso, en un momento te llega un enlace para entrar. Vence en 15 minutos.</p>
        ) : (
          <form onSubmit={ask} className="space-y-5">
            {state === "expired" && <p role="alert" className="font-medium">Ese enlace ya se usó o venció. Pedí uno nuevo.</p>}
            {state === "error" && <p role="alert" className="font-medium">Algo falló. Probá de nuevo en un momento.</p>}
            <label className={labelCls}>Tu email<input id="panel-email" className={inputCls} type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} /></label>
            <button className={cn(primaryBtn, "w-full")} disabled={working}>Enviarme el enlace</button>
          </form>
        )}
      </div>
    </main>
  );
};

type Run = (body: Record<string, unknown>) => Promise<unknown>;

const AddForm = ({ run, onSaved, onClose }: { run: Run; onSaved: (id: string) => void; onClose: () => void }) => {
  const [f, setF] = useState({
    name: "", email: "", phone: "", activity: "", people: "", lang: "en",
    repeat: "once" as Repeat, day: helsinkiToday(), until: "", startHour: 18, hours: 2, price: "", paid: "no",
  });
  const [error, setError] = useState<unknown>(null);
  const [working, setWorking] = useState(false);
  const set = (k: keyof typeof f) => (e: { target: { value: string } }) => { setF((x) => ({ ...x, [k]: e.target.value })); setError(null); };
  const times: Times = { day: f.day, startHour: f.startHour, hours: f.hours, repeat: f.repeat, until: f.repeat === "once" ? null : f.until || null };
  const complete = !!f.day && (f.repeat === "once" || f.until > f.day);

  const save = async (force: boolean) => {
    setWorking(true);
    setError(null);
    try {
      const { id } = (await run({
        action: "add", name: f.name, email: f.email, phone: f.phone, activity: f.activity,
        people: f.people ? Number(f.people) : null, lang: f.lang, ...times,
        priceCents: Math.round(Number(f.price) * 100), paid: f.paid === "yes", force,
      })) as { id: string };
      onSaved(id);
    } catch (e) {
      setError(e);
    } finally {
      setWorking(false);
    }
  };
  const input = (k: keyof typeof f, label: string, props: Record<string, unknown> = {}) => (
    <label className={labelCls}>{label}<input id={`add-${k}`} className={inputCls} value={f[k]} onChange={set(k)} {...props} /></label>
  );
  const grid = "grid gap-4 sm:grid-cols-2 xl:grid-cols-3";

  return (
    <form onSubmit={(e) => { e.preventDefault(); save(false); }} className="p-6 md:p-10 max-w-[90rem] space-y-7 text-[1.6rem]">
      <div>
        <h2 className="font-serif text-[3rem] leading-tight">Agregar reserva</h2>
        <p className="text-muted-foreground">Para lo que arreglaste por email o en persona. El horario queda ocupado en la web.</p>
      </div>
      <div className={grid}>
        {input("name", "Nombre", { required: true, maxLength: 100 })}
        {input("email", "Email (opcional)", { type: "email", maxLength: 200 })}
        {input("phone", "Teléfono (opcional)", { type: "tel", maxLength: 40 })}
        {input("activity", "Actividad", { required: true, maxLength: 80 })}
        {input("people", "Personas (opcional)", { type: "number", min: 1, max: 100 })}
        <label className={labelCls}>Idioma del cliente
          <select id="add-lang" className={inputCls} value={f.lang} onChange={set("lang")}><option value="en">Inglés</option><option value="fi">Finés</option></select>
        </label>
      </div>
      <div className={grid}>
        <label className={labelCls}>Repetición
          <select id="add-repeat" className={inputCls} value={f.repeat} onChange={set("repeat")}>
            <option value="once">Una sola vez</option><option value="week">Todas las semanas</option><option value="days">Varios días seguidos</option>
          </select>
        </label>
        {input("day", "Fecha", { type: "date", required: true })}
        {f.repeat !== "once" && input("until", "Hasta", { type: "date", required: true, min: f.day })}
        <HourSelect id="add-start" value={f.startHour} onChange={(startHour) => setF({ ...f, startHour })} />
        <DurationSelect id="add-hours" value={f.hours} onChange={(hours) => setF({ ...f, hours })} />
      </div>
      <div className={grid}>
        {input("price", "Precio total en euros", { type: "number", min: 0, step: "0.01", required: true })}
        <label className={labelCls}>Pago
          <select id="add-paid" className={inputCls} value={f.paid} onChange={set("paid")}><option value="no">Falta cobrar</option><option value="yes">Ya está pagada</option></select>
        </label>
      </div>
      {complete && (
        <p className="rounded-lg bg-foreground/10 p-4 font-medium">
          {when(times)}{f.repeat !== "once" && ` (${occurrences(times).length} fechas)`}
        </p>
      )}
      {f.email && <p className="text-muted-foreground">Al guardar, le enviamos la confirmación por email.</p>}
      <Problem error={error} onForce={() => save(true)} />
      <div className="flex flex-wrap gap-3">
        <button className={primaryBtn} disabled={working}>Guardar reserva</button>
        <button type="button" className={secondaryBtn} onClick={onClose}>Cancelar</button>
      </div>
    </form>
  );
};

const Details = ({ b, run }: { b: PanelBooking; run: Run }) => {
  const [price, setPrice] = useState(b.priceCents === null ? "" : String(b.priceCents / 100));
  const [error, setError] = useState<unknown>(null);
  const [last, setLast] = useState<Record<string, unknown>>({});
  const [working, setWorking] = useState(false);
  const [mode, setMode] = useState<"" | "propose" | "reject" | "delete">("");
  const [to, setTo] = useState({ day: b.times.day, startHour: b.times.startHour, hours: b.times.hours });

  const act = async (body: Record<string, unknown>) => {
    setWorking(true);
    setError(null);
    setLast(body);
    try {
      await run({ id: b.id, ...body });
      setMode("");
    } catch (e) {
      setError(e);
    } finally {
      setWorking(false);
    }
  };

  const open = tabOf(b) === "open";
  const closed = tabOf(b) === "closed";
  const held = b.status === "awaiting_payment" && !b.holdExpired;
  const priceCents = Math.round(Number(price) * 100);
  const noPrice = price === "" || !(priceCents >= 0);
  const past = occurrences(b.times).at(-1)!.end.getTime() <= Date.now();
  const btn = (label: string, body: Record<string, unknown>, main = false, disabled = false) => (
    <button className={cn(main ? primaryBtn : secondaryBtn, "w-full")} disabled={working || disabled} onClick={() => act(body)}>{label}</button>
  );
  const note = (children: ReactNode, tone = "bg-foreground/10") => <p className={cn("rounded-lg p-4", tone)}>{children}</p>;

  return (
    <div className="space-y-6 text-[1.5rem]">
      <div>
        <h3 className="font-serif text-[2.4rem] leading-tight">{when(b.times)}</h3>
        <p>{[b.activity, b.people && `${b.people} personas`].filter(Boolean).join(", ")}</p>
        <p className="text-muted-foreground">{b.code}{b.manual && ", cargada a mano"}</p>
      </div>
      <div className="break-words">
        <strong className="block">Contacto</strong>
        {b.email && <a className="block underline underline-offset-4" href={`mailto:${b.email}`}>{b.email}</a>}
        {b.phone && <a className="block underline underline-offset-4" href={`tel:${b.phone.replace(/[^\d+]/g, "")}`}>{b.phone}</a>}
        {!b.email && !b.phone && <span className="text-muted-foreground">Sin datos de contacto</span>}
      </div>

      {open && !b.proposal && !held ? (
        <label className={labelCls}>Precio total en euros
          <input id="panel-price" className={cn(inputCls, "text-[2rem] font-semibold")} type="number" min={0} step="0.01" placeholder="A convenir" value={price} onChange={(e) => setPrice(e.target.value)} />
        </label>
      ) : (
        b.priceCents !== null && <p><strong className="text-[2.4rem]">{formatEuros(b.priceCents, "es")}</strong> {b.paid ? "pagado" : "sin pagar"}</p>
      )}

      {b.proposal && note(<>Propusiste <strong>{when(b.proposal)}</strong>. Esperando respuesta. Los horarios quedan guardados mientras tanto.</>, "bg-[#ffe9a8] text-black")}
      {b.proposal && btn("Retirar propuesta", { action: "withdraw" })}

      {open && !b.proposal && mode === "" && (
        <div className="space-y-3">
          {held ? note(`Fecha guardada hasta el ${new Intl.DateTimeFormat("es-ES", { timeZone: "Europe/Helsinki", day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" }).format(new Date(b.holdUntil!))}. Ya tiene los datos de pago.`, "bg-[#ffe9a8] text-black")
            : b.holdExpired ? note("Pasó el plazo de pago y el horario volvió a quedar libre. Podés guardarlo de nuevo o rechazar la solicitud.")
            : note(noPrice ? "Poné un precio para poder aceptar." : `Al aceptar, el horario se guarda ${HOLD_HOURS} horas y le enviamos los datos de pago.`)}
          {held
            ? btn("El pago llegó, confirmar", { action: "confirm", priceCents: b.priceCents, paid: true }, true)
            : btn(b.holdExpired ? "Guardar de nuevo y pedir el pago" : "Aceptar y pedir el pago", { action: "accept", priceCents }, true, noPrice)}
          {b.holdExpired && btn("El pago llegó, confirmar", { action: "confirm", priceCents, paid: true }, false, noPrice)}
          {btn("Confirmar ahora, paga después", { action: "confirm", priceCents: held ? b.priceCents : priceCents, paid: false }, false, !held && noPrice)}
        </div>
      )}

      {b.status === "confirmed" && !b.proposal && mode === "" && (
        <div className="space-y-3">
          {note(b.paid ? "Confirmada y pagada. El horario figura ocupado en la web." : "Confirmada. El horario figura ocupado en la web y falta el pago.")}
          {!b.paid && btn("Marcar como pagada", { action: "paid" }, true)}
        </div>
      )}
      {closed && note(b.status === "rejected" ? "Rechazada. Avisamos al cliente." : b.paid ? "Cancelada, y ya había pagado. Revisá si hay que devolver el dinero." : "Cancelada. El horario quedó libre.")}
      {closed && btn("Volver a abrir", { action: "reopen" })}

      {!closed && !b.proposal && !past && b.times.repeat === "once" && mode === "" && (
        <button className={cn(secondaryBtn, "w-full")} onClick={() => { setMode("propose"); setError(null); }}>Proponer otro horario</button>
      )}
      {mode === "propose" && (
        <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); act({ action: "propose", ...to }); }}>
          <strong className="block text-[1.8rem]">Proponer otro horario</strong>
          <label className={labelCls}>Fecha nueva<input id="move-day" className={inputCls} type="date" required min={helsinkiToday()} value={to.day} onChange={(e) => setTo({ ...to, day: e.target.value })} /></label>
          <div className="grid grid-cols-2 gap-3">
            <HourSelect id="move-start" value={to.startHour} onChange={(startHour) => setTo({ ...to, startHour })} />
            <DurationSelect id="move-hours" value={to.hours} onChange={(hours) => setTo({ ...to, hours })} />
          </div>
          <p className="text-muted-foreground">La reserva original no cambia hasta que la persona acepte.</p>
          <button className={cn(primaryBtn, "w-full")} disabled={working || (to.day === b.times.day && to.startHour === b.times.startHour && to.hours === b.times.hours)}>Enviar propuesta</button>
          <button type="button" className={cn(secondaryBtn, "w-full")} onClick={() => { setMode(""); setError(null); }}>Volver</button>
        </form>
      )}

      {!closed && mode === "" && (
        <button className={cn(secondaryBtn, "w-full")} onClick={() => setMode("reject")}>
          {b.status === "confirmed" || held ? "Cancelar la reserva" : "Rechazar"}
        </button>
      )}
      {mode === "reject" && (
        <div className="space-y-3">
          <p className="font-medium">{b.status === "confirmed" || held ? "Se libera el horario y le avisamos por email. ¿Cancelar la reserva?" : "Le avisamos por email. ¿Rechazar la solicitud?"}</p>
          {btn(b.status === "confirmed" || held ? "Sí, cancelar" : "Sí, rechazar", { action: "reject" }, true)}
          <button className={cn(secondaryBtn, "w-full")} onClick={() => setMode("")}>Volver</button>
        </div>
      )}
      {closed && mode === "" && <button className={cn(secondaryBtn, "w-full")} onClick={() => setMode("delete")}>Borrar los datos</button>}
      {mode === "delete" && (
        <div className="space-y-3">
          <p className="font-medium">Se borran la reserva, los mensajes y los datos de contacto. No se puede deshacer.</p>
          {btn("Sí, borrar todo", { action: "delete" }, true)}
          <button className={cn(secondaryBtn, "w-full")} onClick={() => setMode("")}>Volver</button>
        </div>
      )}
      <Problem error={error} onForce={() => act({ ...last, force: true })} />
    </div>
  );
};

const Chat = ({ b, run }: { b: PanelBooking; run: Run }) => {
  const [draft, setDraft] = useState("");
  const [error, setError] = useState<unknown>(null);
  const [working, setWorking] = useState(false);
  const send = async (e: FormEvent) => {
    e.preventDefault();
    if (!draft.trim()) return;
    setWorking(true);
    setError(null);
    try {
      await run({ action: "message", id: b.id, body: draft });
      setDraft("");
    } catch (err) {
      setError(err);
    } finally {
      setWorking(false);
    }
  };
  return (
    <>
      <div className="flex-1 space-y-4 p-6 text-[1.6rem]">
        {b.messages.length === 0 && <p className="text-muted-foreground">Todavía no hay mensajes.</p>}
        {b.messages.map((m, i) => (
          <div key={i} className={cn("w-fit max-w-[85%] rounded-2xl px-5 py-3 whitespace-pre-line break-words", m.author === "club" ? "ml-auto bg-foreground text-background" : "bg-card border border-border")}>
            <span className="sr-only">{m.author === "club" ? "Vos" : b.name}: </span>{m.body}
            <time className="block text-[1.2rem] opacity-70" dateTime={m.createdAt}>
              {new Intl.DateTimeFormat("es-ES", { timeZone: "Europe/Helsinki", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }).format(new Date(m.createdAt))}
            </time>
          </div>
        ))}
      </div>
      {b.email && (
        <form onSubmit={send} className="p-6 pt-0 space-y-4">
          <div className="flex flex-wrap gap-2">
            {TEMPLATES[b.lang].map(([label, text]) => (
              <button key={label} type="button" className={cn(secondaryBtn, "px-4 text-[1.4rem]")} onClick={() => setDraft(text(b.name.split(" ")[0], formatTimes(b.times, b.lang)))}>{label}</button>
            ))}
          </div>
          <textarea id="panel-message" aria-label="Mensaje" rows={4} maxLength={2000} className={cn(inputCls, "h-auto py-3")} placeholder="Escribí un mensaje o elegí una plantilla" value={draft} onChange={(e) => setDraft(e.target.value)} />
          <Problem error={error} onForce={() => {}} />
          <div className="flex justify-end"><button className={primaryBtn} disabled={working || !draft.trim()}>Enviar</button></div>
        </form>
      )}
    </>
  );
};

const StudioPanel = () => {
  const [data, setData] = useState<PanelData | null>(null);
  const [state, setState] = useState<"loading" | "signedOut" | "off" | "error" | "ready">("loading");
  const [missing, setMissing] = useState<string[]>([]);
  const [tab, setTab] = useState<Tab>("open");
  const [selected, setSelected] = useState("");
  const [adding, setAdding] = useState(false);
  const [notice, setNotice] = useState("");

  const load = useCallback(async () => {
    try {
      const response = await fetch("/api/studio/admin");
      const body = await response.json();
      if (response.status === 401) return setState("signedOut");
      if (response.status === 503) {
        setMissing(body.missing ?? []);
        return setState("off");
      }
      if (!response.ok) throw new Error();
      setData(body);
      setState("ready");
    } catch {
      setState((s) => (s === "ready" ? s : "error"));
    }
  }, []);

  useEffect(() => {
    load();
    const refresh = () => document.visibilityState === "visible" && load();
    const timer = setInterval(refresh, 60_000);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [load]);

  const run: Run = async (body) => {
    setNotice("");
    try {
      const result = await studioPost<{ googleOk?: boolean; emailOk?: boolean }>("admin", body);
      setNotice(
        [
          result.emailOk === false && "Quedó guardado, pero el email al cliente no salió. Avisale por otro medio.",
          result.googleOk === false && "Quedó guardado, pero no pude actualizar Google Calendar. Corregilo ahí a mano.",
        ].filter(Boolean).join(" "),
      );
      return result;
    } finally {
      await load();
    }
  };

  const bookings = useMemo(() => data?.bookings ?? [], [data]);
  const list = useMemo(() => {
    const rows = bookings.filter((b) => tabOf(b) === tab);
    // What comes next is on top of the confirmed list.
    if (tab !== "confirmed") return rows;
    const next = (b: PanelBooking) => occurrences(b.times).find((o) => o.end.getTime() > Date.now())?.start.getTime() ?? Infinity;
    return [...rows].sort((a, b) => next(a) - next(b));
  }, [bookings, tab]);
  const current = bookings.find((b) => b.id === selected);

  const month = helsinkiToday().slice(0, 7);
  const thisMonth = bookings.filter((b) => b.status === "confirmed" && b.times.day.startsWith(month));
  const sum = (rows: PanelBooking[]) => formatEuros(rows.reduce((n, b) => n + (b.priceCents ?? 0), 0), "es");
  const due = bookings.filter((b) => !b.paid && (b.status === "confirmed" || (b.status === "awaiting_payment" && !b.holdExpired)));

  const seo = <SEO title="Panel de reservas — Tango Club Helsinki" description="Panel privado." path="/panel" noIndex />;
  if (state === "signedOut") return <>{seo}<SignIn onDone={() => { setState("loading"); load(); }} /></>;
  if (state !== "ready")
    return (
      <main className="min-h-screen flex items-center justify-center p-8 text-[1.7rem]">
        {seo}
        <div role="status" className="max-w-[60rem] space-y-4">
          {state === "loading" && "Cargando…"}
          {state === "error" && <><p>No se pudo cargar el panel.</p><button className={secondaryBtn} onClick={load}>Probar de nuevo</button></>}
          {state === "off" && <><p>Falta configurar el sistema de reservas. Estos datos se cargan en Vercel:</p><ul className="list-disc pl-6 font-medium">{missing.map((m) => <li key={m}>{m}</li>)}</ul></>}
        </div>
      </main>
    );

  const tabs: [Tab, string][] = [["open", "Pendientes"], ["confirmed", "Confirmadas"], ["closed", "Cerradas"]];
  const showRight = adding || !!current;

  return (
    <div className="min-h-screen flex flex-col bg-background" lang="es">
      {seo}
      <header className="bg-[#0b0e13] text-[#e9eaee] px-6 py-4 flex flex-wrap items-center justify-between gap-x-8 gap-y-2 text-[1.5rem]">
        <h1 className="font-serif text-[2.6rem]">Reservas del estudio</h1>
        <div className="flex flex-wrap items-center gap-x-7 gap-y-1">
          <span>Este mes: <strong>{thisMonth.length}</strong> confirmadas, <strong>{sum(thisMonth.filter((b) => b.paid))}</strong> cobrado</span>
          <span>Por cobrar: <strong>{sum(due)}</strong></span>
          <button className="underline underline-offset-4 min-h-[44px]" onClick={async () => { await studioPost("admin", { action: "logout" }); setData(null); setState("signedOut"); }}>Salir</button>
        </div>
      </header>
      {!data!.online && <p className="px-6 py-3 bg-[#ffe9a8] text-black text-[1.5rem]">La web todavía muestra el formulario de Tally. Para activar este sistema, poné STUDIO_BOOKING_ENABLED en true en Vercel.</p>}
      {!data!.googleConnected && <p className="px-6 py-3 bg-foreground/10 text-[1.5rem]">Google Calendar no está conectado: las reservas confirmadas se bloquean en la web, pero no aparecen solas en tu calendario.</p>}
      {notice && <p role="alert" className="px-6 py-3 bg-[#d92632]/15 text-[1.5rem] font-medium">{notice}</p>}

      <div className="flex-1 lg:grid lg:grid-cols-[34rem_minmax(0,1fr)]">
        <nav aria-label="Reservas" className={cn("lg:border-r border-border bg-card", showRight && "hidden lg:block")}>
          <div className="p-5 space-y-4">
            <div className="flex flex-wrap gap-2">
              {tabs.map(([id, label]) => (
                <button key={id} aria-pressed={tab === id} onClick={() => setTab(id)} className={cn(secondaryBtn, "px-4 text-[1.4rem]", tab === id && "bg-foreground text-background")}>
                  {label} ({bookings.filter((b) => tabOf(b) === id).length})
                </button>
              ))}
            </div>
            <button className={cn(secondaryBtn, "w-full")} onClick={() => { setAdding(true); setSelected(""); }}>Agregar reserva</button>
          </div>
          <ul>
            {list.map((b) => {
              const [label, tone] = tagOf(b);
              return (
                <li key={b.id}>
                  <button aria-current={b.id === selected || undefined} onClick={() => { setSelected(b.id); setAdding(false); }}
                    className={cn("w-full text-left border-t border-border px-5 py-4 text-[1.5rem] hover:bg-foreground/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-foreground", b.id === selected && "bg-foreground/10")}>
                    <span className="flex items-center justify-between gap-3">
                      <strong className="text-[1.7rem] break-words min-w-0">{b.name}</strong>
                      <span className={cn("shrink-0 rounded-full px-3 py-1 text-[1.2rem] font-semibold", tone)}>{label}</span>
                    </span>
                    <span className="block">{when(b.times)}</span>
                    <span className="block text-muted-foreground truncate">{b.activity}</span>
                  </button>
                </li>
              );
            })}
          </ul>
          {!list.length && <p className="p-5 text-[1.5rem] text-muted-foreground">No hay reservas acá.</p>}
        </nav>

        <div className={cn("min-w-0", !showRight && "hidden lg:block")}>
          <button className="lg:hidden m-5 mb-0 underline underline-offset-4 text-[1.5rem] min-h-[44px]" onClick={() => { setSelected(""); setAdding(false); }}>Volver a la lista</button>
          {adding ? (
            <AddForm run={run} onClose={() => setAdding(false)} onSaved={(id) => { setAdding(false); setTab("confirmed"); setSelected(id); }} />
          ) : current ? (
            <div className="xl:grid xl:grid-cols-[minmax(0,1fr)_36rem] h-full flex flex-col-reverse">
              <section aria-label="Conversación" className="flex flex-col min-w-0">
                <div className="px-6 py-5 border-b border-border">
                  <h2 className="font-serif text-[2.6rem] leading-tight break-words">{current.name}</h2>
                  <p className="text-[1.4rem] text-muted-foreground">
                    {current.email ? `Tus respuestas le llegan por email, en ${current.lang === "fi" ? "finés" : "inglés"}, y quedan en su página de reserva.` : "Esta reserva no tiene email, así que no podés escribirle desde acá."}
                  </p>
                </div>
                <Chat key={current.id} b={current} run={run} />
              </section>
              <aside aria-label="Datos de la reserva" className="xl:border-l border-b xl:border-b-0 border-border bg-card p-6">
                <Details key={`${current.id}-${current.status}-${!!current.proposal}`} b={current} run={run} />
              </aside>
            </div>
          ) : (
            <p className="p-10 text-[1.7rem] text-muted-foreground">Elegí una reserva de la lista.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default StudioPanel;
