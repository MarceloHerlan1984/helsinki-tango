import { useCallback, useEffect, useState, type FormEvent } from "react";
import { Link, useParams } from "react-router-dom";
import AddToCalendarMenu from "@/components/AddToCalendarMenu";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import SEO from "@/components/SEO";
import { inputCls, primaryBtn, secondaryBtn } from "@/components/studio/styles";
import { cn } from "@/lib/utils";
import { ApiError, studioPost } from "@/lib/studioApi";
import {
  CLUB_EMAIL,
  FREE_CANCEL_HOURS,
  HOLD_HOURS,
  STUDIO_ADDRESS,
  formatEuros,
  formatTimes,
  occurrences,
  type ClientBooking,
} from "@/lib/studioBooking";
import FooterFI from "./FI/FooterFI";
import HeaderFI from "./FI/HeaderFI";

const TEXT = {
  en: {
    loading: "Loading your booking…",
    missing: "We could not find this booking",
    missingText: "Please check that you used the whole link from our email.",
    failed: "Your booking could not be loaded right now. Please try again later.",
    title: {
      new: "We have your request", talking: "We are looking at your request",
      awaiting_payment: "Accepted, waiting for payment", confirmed: "Your booking is confirmed",
      rejected: "We could not offer this time", cancelled: "This booking is cancelled",
    },
    text: {
      new: "It is not confirmed yet. We will reply by email.",
      talking: "It is not confirmed yet. You can write to us below.",
      awaiting_payment: "We are holding this time for you until",
      confirmed: "See you at the studio!",
      rejected: "You are welcome to request another time.", cancelled: "The time is no longer reserved for you.",
    },
    expired: `The ${HOLD_HOURS}-hour hold has ended, so the time may no longer be free. Please write to us before you pay.`,
    steps: ["Requested", "Accepted", "Payment", "Confirmed"], progress: "Progress",
    people: "people", onRequest: "Price on request", paid: "Paid",
    move: "Could we move your booking?",
    moveText: "Nothing changes until you answer. If neither time works, write to us below.",
    current: "Your current time", proposed: "Suggested new time",
    accept: "Accept the new time", decline: "It does not work for me",
    pay: "Pay by bank transfer", recipient: "Recipient", iban: "IBAN", bic: "BIC", message: "Message",
    messages: "Messages", you: "You", club: "Tango Club Helsinki", write: "Write a message", send: "Send",
    cancel: "Cancel my booking", keep: "Keep my booking", cancelSure: "Yes, cancel it",
    cancelFree: "Do you want to cancel? It is free of charge.",
    cancelLate: `The booking starts in less than ${FREE_CANCEL_HOURS} hours, so it is charged in full even if you cancel. Do you want to cancel?`,
    rule: "Free cancellation up to 24 hours before. Later cancellations are charged in full.",
    again: "Choose another time",
    error: `That did not work. Please reload the page and try again, or email us at ${CLUB_EMAIL}.`,
    event: "Tango Club Helsinki studio",
  },
  fi: {
    loading: "Ladataan varaustasi…",
    missing: "Varausta ei löytynyt",
    missingText: "Tarkista, että käytit sähköpostimme linkkiä kokonaisuudessaan.",
    failed: "Varaustasi ei voitu ladata juuri nyt. Yritä myöhemmin uudelleen.",
    title: {
      new: "Olemme saaneet pyyntösi", talking: "Käsittelemme pyyntöäsi",
      awaiting_payment: "Hyväksytty, odottaa maksua", confirmed: "Varauksesi on vahvistettu",
      rejected: "Emme voineet tarjota tätä aikaa", cancelled: "Tämä varaus on peruttu",
    },
    text: {
      new: "Varausta ei ole vielä vahvistettu. Vastaamme sähköpostilla.",
      talking: "Varausta ei ole vielä vahvistettu. Voit kirjoittaa meille alla.",
      awaiting_payment: "Pidämme ajan sinulle varattuna tähän asti:",
      confirmed: "Nähdään studiolla!",
      rejected: "Voit halutessasi pyytää toista aikaa.", cancelled: "Aika ei ole enää varattuna sinulle.",
    },
    expired: `${HOLD_HOURS} tunnin määräaika on päättynyt, joten aika ei ehkä ole enää vapaana. Kirjoita meille ennen kuin maksat.`,
    steps: ["Pyydetty", "Hyväksytty", "Maksu", "Vahvistettu"], progress: "Varauksen vaihe",
    people: "henkilöä", onRequest: "Hinta pyynnöstä", paid: "Maksettu",
    move: "Voisimmeko siirtää varaustasi?",
    moveText: "Mikään ei muutu ennen vastaustasi. Jos kumpikaan aika ei sovi, kirjoita meille alla.",
    current: "Nykyinen aikasi", proposed: "Ehdotettu uusi aika",
    accept: "Hyväksy uusi aika", decline: "Aika ei sovi minulle",
    pay: "Maksa tilisiirrolla", recipient: "Saaja", iban: "IBAN", bic: "BIC", message: "Viesti",
    messages: "Viestit", you: "Sinä", club: "Tango Club Helsinki", write: "Kirjoita viesti", send: "Lähetä",
    cancel: "Peru varaukseni", keep: "Pidä varaukseni", cancelSure: "Kyllä, peru varaus",
    cancelFree: "Haluatko perua varauksen? Peruutus on maksuton.",
    cancelLate: `Varauksen alkuun on alle ${FREE_CANCEL_HOURS} tuntia, joten siitä veloitetaan täysi hinta, vaikka perut sen. Haluatko perua?`,
    rule: "Maksuton peruutus viimeistään 24 tuntia ennen. Myöhemmistä peruutuksista veloitetaan täysi hinta.",
    again: "Valitse toinen aika",
    error: `Toiminto ei onnistunut. Lataa sivu uudelleen ja yritä uudestaan tai kirjoita osoitteeseen ${CLUB_EMAIL}.`,
    event: "Tango Club Helsinki -studio",
  },
} as const;

/** A customer's private page for one rental. The link itself is the key. */
const RentalBooking = () => {
  const { token = "" } = useParams();
  const [booking, setBooking] = useState<ClientBooking | null>(null);
  const [problem, setProblem] = useState<"" | "missing" | "failed">("");
  const [draft, setDraft] = useState("");
  const [working, setWorking] = useState(false);
  const [failedAction, setFailedAction] = useState(false);
  const [cancelling, setCancelling] = useState(false);

  const load = useCallback(
    () =>
      studioPost<ClientBooking>("booking", { action: "view", token }).then(
        setBooking,
        (e) => setProblem(e instanceof ApiError && e.code === "not_found" ? "missing" : "failed"),
      ),
    [token],
  );
  useEffect(() => {
    load();
    const onShow = () => document.visibilityState === "visible" && load();
    document.addEventListener("visibilitychange", onShow);
    return () => document.removeEventListener("visibilitychange", onShow);
  }, [load]);

  const act = async (action: string, extra: Record<string, unknown> = {}) => {
    setWorking(true);
    setFailedAction(false);
    try {
      setBooking(await studioPost<ClientBooking>("booking", { action, token, ...extra }));
      return true;
    } catch {
      setFailedAction(true);
      return false;
    } finally {
      setWorking(false);
    }
  };

  const sendMessage = async (e: FormEvent) => {
    e.preventDefault();
    if (draft.trim() && (await act("message", { body: draft }))) setDraft("");
  };

  const lang = booking?.lang ?? "en";
  const t = TEXT[lang];
  const Top = lang === "fi" ? HeaderFI : Header;
  const Bottom = lang === "fi" ? FooterFI : Footer;
  const rentPath = lang === "fi" ? "/fi/studion-vuokraus#saatavuus" : "/rent#availability";

  const body = () => {
    if (problem && !booking)
      return (
        <div className="space-y-5 text-[1.7rem]">
          <h1 className="font-serif text-[4rem] leading-tight">{problem === "missing" ? t.missing : t.failed}</h1>
          <p>{problem === "missing" ? t.missingText : <a className="underline" href={`mailto:${CLUB_EMAIL}`}>{CLUB_EMAIL}</a>}</p>
        </div>
      );
    if (!booking) return <p role="status" className="text-[1.7rem]">{t.loading}</p>;

    const b = booking;
    const all = occurrences(b.times);
    const first = all[0];
    const closed = b.status === "rejected" || b.status === "cancelled";
    const started = first.start.getTime() <= Date.now();
    const late = first.start.getTime() - Date.now() < FREE_CANCEL_HOURS * 3_600_000;
    const step = { new: 0, talking: 0, awaiting_payment: 2, confirmed: b.paid ? 4 : 3 }[b.status as string] ?? 0;
    const until =
      b.holdUntil &&
      new Intl.DateTimeFormat(lang === "fi" ? "fi-FI" : "en-GB", {
        timeZone: "Europe/Helsinki", weekday: "long", day: "numeric", month: "long", hour: "2-digit", minute: "2-digit",
      }).format(new Date(b.holdUntil));

    return (
      <div className="space-y-9 text-[1.6rem] leading-relaxed">
        <div className="space-y-3">
          <h1 className="font-serif text-[4rem] md:text-[5rem] leading-[1.08]">{t.title[b.status]}</h1>
          <p className="text-muted-foreground">
            {b.holdExpired ? t.expired : t.text[b.status]}
            {b.status === "awaiting_payment" && !b.holdExpired && ` ${until}.`}
          </p>
        </div>

        {!closed && (
          <ol aria-label={t.progress} className="grid grid-cols-4 gap-2 text-[1.3rem]">
            {t.steps.map((s, i) => (
              <li key={s} aria-current={i === step ? "step" : undefined}
                className={cn("border-t-4 pt-2", i === step ? "border-[#d92632] font-semibold" : i < step ? "border-foreground" : "border-border text-muted-foreground")}>
                {s}
              </li>
            ))}
          </ol>
        )}

        {b.proposal && !closed && (
          <section className="rounded-2xl border-2 border-[#d92632] p-6 space-y-5">
            <h2 className="font-serif text-[2.8rem] leading-tight">{t.move}</h2>
            <div><div className="text-muted-foreground">{t.current}</div><div className="font-medium">{formatTimes(b.times, lang)}</div></div>
            <div><div className="text-muted-foreground">{t.proposed}</div><div className="text-[2rem] font-semibold">{formatTimes(b.proposal, lang)}</div></div>
            <div className="flex flex-wrap gap-3">
              <button className={primaryBtn} disabled={working} onClick={() => act("accept_proposal")}>{t.accept}</button>
              <button className={secondaryBtn} disabled={working} onClick={() => act("decline_proposal")}>{t.decline}</button>
            </div>
            <p className="text-muted-foreground">{t.moveText}</p>
          </section>
        )}

        <section className="rounded-2xl border border-border bg-card p-6 space-y-2">
          <h2 className="text-[2rem] font-semibold">{formatTimes(b.times, lang)}</h2>
          <p>
            {[b.people && `${b.people} ${t.people}`, b.priceCents === null ? t.onRequest : formatEuros(b.priceCents, lang), b.paid && t.paid].filter(Boolean).join(", ")}
          </p>
          <p className="text-muted-foreground">{lang === "fi" ? STUDIO_ADDRESS.replace("2nd floor", "2. krs") : STUDIO_ADDRESS}</p>
          <p className="text-muted-foreground">{b.code}</p>
          {b.status === "confirmed" && b.times.repeat !== "days" && (
            <div className="pt-3">
              <AddToCalendarMenu className="h-[48px] text-[1.5rem]"
                event={{ title: t.event, location: STUDIO_ADDRESS, start: first.start, end: first.end, weeklyCount: b.times.repeat === "week" ? all.length : undefined }} />
            </div>
          )}
        </section>

        {b.payment && (
          <section className="rounded-2xl bg-foreground text-background p-6">
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="text-[2rem] font-semibold">{t.pay}</h2>
              <strong className="text-[2.6rem]">{formatEuros(b.priceCents ?? 0, lang)}</strong>
            </div>
            <dl className="mt-3 grid grid-cols-[9rem_minmax(0,1fr)] gap-x-4 gap-y-2">
              {([[t.recipient, b.payment.recipient], [t.iban, b.payment.iban], [t.bic, b.payment.bic], [t.message, b.payment.message]] as const)
                .filter(([, v]) => v)
                .map(([k, v]) => (
                  <div key={k} className="contents"><dt className="opacity-75">{k}</dt><dd className="font-semibold break-words select-all">{v}</dd></div>
                ))}
            </dl>
          </section>
        )}

        <section className="space-y-4">
          <h2 className="text-[2rem] font-semibold">{t.messages}</h2>
          {b.messages.map((m, i) => (
            <div key={i} className={cn("max-w-[85%] w-fit rounded-2xl px-5 py-3 whitespace-pre-line break-words", m.author === "client" ? "ml-auto bg-foreground text-background" : "bg-foreground/10")}>
              <span className="sr-only">{m.author === "client" ? t.you : t.club}: </span>{m.body}
            </div>
          ))}
          <form onSubmit={sendMessage} className="flex flex-col sm:flex-row sm:items-end gap-3">
            <textarea id="booking-message" aria-label={t.write} placeholder={t.write} rows={2} maxLength={2000} value={draft} onChange={(e) => setDraft(e.target.value)} className={cn(inputCls, "h-auto py-3")} />
            <button className={primaryBtn} disabled={working || !draft.trim()}>{t.send}</button>
          </form>
          {failedAction && <p role="alert" className="rounded-lg bg-[#d92632]/15 p-4 font-medium">{t.error}</p>}
        </section>

        {closed ? (
          <Link to={rentPath} className={secondaryBtn}>{t.again}</Link>
        ) : (
          b.times.repeat === "once" && !started && (
            <section className="space-y-4 border-t border-border pt-6">
              {cancelling ? (
                <>
                  <p className="font-medium">{late && b.status === "confirmed" ? t.cancelLate : t.cancelFree}</p>
                  <div className="flex flex-wrap gap-3">
                    <button className={primaryBtn} disabled={working} onClick={async () => { await act("cancel"); setCancelling(false); }}>{t.cancelSure}</button>
                    <button className={secondaryBtn} onClick={() => setCancelling(false)}>{t.keep}</button>
                  </div>
                </>
              ) : (
                <button className={secondaryBtn} onClick={() => setCancelling(true)}>{t.cancel}</button>
              )}
              <p className="text-[1.4rem] text-muted-foreground">{t.rule}</p>
            </section>
          )
        )}
      </div>
    );
  };

  return (
    <>
      <SEO title="Studio booking — Tango Club Helsinki" description="Private booking page." path="/rental-booking" noIndex />
      <Top />
      <main className="max-w-[72rem] mx-auto px-6 pt-36 md:pt-44 pb-32 min-h-[80vh]">{body()}</main>
      <Bottom />
    </>
  );
};

export default RentalBooking;
