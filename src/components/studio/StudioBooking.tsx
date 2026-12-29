import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { fromHelsinki } from "@/lib/helsinkiTime";
import { ApiError, studioGet, studioPost } from "@/lib/studioApi";
import {
  CLOSE_HOUR,
  CLUB_EMAIL,
  MAX_DAYS_AHEAD,
  MAX_ONLINE_HOURS,
  OPEN_HOUR,
  addDays,
  formatDay,
  formatEuros,
  formatHours,
  helsinkiToday,
  hourlyRateCents,
  listPriceCents,
  localHour,
  weekStart,
  type BusyData,
  type Lang,
  type RentalKind,
} from "@/lib/studioBooking";
import { cn } from "@/lib/utils";
import { inputCls, labelCls, primaryBtn, roundBtn, secondaryBtn } from "./styles";

const TEXT = {
  en: {
    prev: "Previous week", next: "Next week",
    free: "Free", booked: "Booked", yours: "Your time", past: "past",
    loading: "Loading calendar…",
    failed: "The calendar could not be loaded right now. Please try again later.",
    partial: "Part of our calendar could not be loaded, so some booked times may look free. We check every request before confirming.",
    pick: "Pick a free time in the calendar",
    pickText: "Tap the hour you would like to start. You can change the duration afterwards.",
    duration: "Duration", less: "One hour less", more: "One hour more",
    longTitle: "More than 4 hours, several days or every week?",
    longText: "Tell us what you need and we will find a schedule together:",
    kinds: { group: "Group", individual: "Individual or private lesson", event: "Private event" },
    perHour: "/ hour", onRequest: "On request", weSend: "We send you a price",
    name: "Name", email: "Email", phone: "Phone (optional)", people: "People",
    plan: "What are you planning?",
    send: "Request this time", sending: "Sending…",
    note: "You pay nothing now. We check your request and reply by email. Free cancellation up to 24 hours before.",
    privacy: "How we handle your data", privacyPath: "/privacy",
    doneTitle: "We have your request",
    doneText: "It is not confirmed yet. We will email you, and you can follow the answer on your private booking page.",
    noMail: "We could not send you the confirmation email, so please save the link to your booking page.",
    openPage: "See my booking page", again: "Choose another time",
    errors: {
      taken: "Someone has just taken this time. Please choose another one.",
      too_many: `You have sent several requests in a short time. Please try again later or email us at ${CLUB_EMAIL}.`,
      other: `We could not send your request. Please try again or email us at ${CLUB_EMAIL}.`,
    },
  },
  fi: {
    prev: "Edellinen viikko", next: "Seuraava viikko",
    free: "Vapaa", booked: "Varattu", yours: "Sinun aikasi", past: "mennyt",
    loading: "Ladataan kalenteria…",
    failed: "Kalenteria ei voitu ladata juuri nyt. Yritä myöhemmin uudelleen.",
    partial: "Osaa kalenteristamme ei voitu ladata, joten jokin varattu aika voi näyttää vapaalta. Tarkistamme jokaisen pyynnön ennen vahvistusta.",
    pick: "Valitse vapaa aika kalenterista",
    pickText: "Napauta tuntia, jolloin haluat aloittaa. Voit muuttaa kestoa sen jälkeen.",
    duration: "Kesto", less: "Tunti vähemmän", more: "Tunti lisää",
    longTitle: "Yli 4 tuntia, useita päiviä tai joka viikko?",
    longText: "Kerro, mitä tarvitset, niin etsimme yhdessä sopivan aikataulun:",
    kinds: { group: "Ryhmä", individual: "Oma harjoittelu tai yksityistunti", event: "Yksityistilaisuus" },
    perHour: "/ tunti", onRequest: "Pyynnöstä", weSend: "Lähetämme sinulle hinnan",
    name: "Nimi", email: "Sähköposti", phone: "Puhelin (vapaaehtoinen)", people: "Henkilömäärä",
    plan: "Mitä suunnittelet?",
    send: "Pyydä tätä aikaa", sending: "Lähetetään…",
    note: "Et maksa vielä mitään. Tarkistamme pyyntösi ja vastaamme sähköpostilla. Maksuton peruutus viimeistään 24 tuntia ennen.",
    privacy: "Näin käsittelemme tietojasi", privacyPath: "/fi/tietosuojaseloste",
    doneTitle: "Olemme saaneet pyyntösi",
    doneText: "Varausta ei ole vielä vahvistettu. Lähetämme sinulle sähköpostia, ja voit seurata vastausta omalla varaussivullasi.",
    noMail: "Vahvistusviestin lähetys ei onnistunut, joten tallenna varaussivusi linkki.",
    openPage: "Avaa varaussivuni", again: "Valitse toinen aika",
    errors: {
      taken: "Joku ehti juuri varata tämän ajan. Valitse toinen aika.",
      too_many: `Olet lähettänyt monta pyyntöä lyhyessä ajassa. Yritä myöhemmin uudelleen tai kirjoita osoitteeseen ${CLUB_EMAIL}.`,
      other: `Pyynnön lähetys ei onnistunut. Yritä uudelleen tai kirjoita osoitteeseen ${CLUB_EMAIL}.`,
    },
  },
} as const;

const HOURS = Array.from({ length: CLOSE_HOUR - OPEN_HOUR }, (_, i) => OPEN_HOUR + i);
const EMPTY = { name: "", email: "", phone: "", people: "", message: "", website: "" };

const StudioBooking = ({ lang }: { lang: Lang }) => {
  const t = TEXT[lang];
  const today = helsinkiToday();
  const firstWeek = weekStart(today);
  const [week, setWeek] = useState(firstWeek);
  const [data, setData] = useState<BusyData | null>(null);
  const [failed, setFailed] = useState(false);
  const [reload, setReload] = useState(0);
  const [slot, setSlot] = useState<{ day: string; startHour: number } | null>(null);
  const [hours, setHours] = useState(2);
  const [wantsLonger, setWantsLonger] = useState(false);
  const [kind, setKind] = useState<RentalKind>("group");
  const [form, setForm] = useState(EMPTY);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState<{ url: string; emailSent: boolean } | null>(null);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let active = true;
    setData(null);
    setFailed(false);
    studioGet<BusyData>(`public?action=busy&from=${week}&to=${addDays(week, 7)}`).then(
      (d) => active && setData(d),
      () => active && setFailed(true),
    );
    return () => {
      active = false;
    };
  }, [week, reload]);

  const isBusy = useCallback(
    (day: string, hour: number) => {
      const start = localHour(day, hour);
      const end = localHour(day, hour + 1);
      return !!data?.busy.some((b) => b.start < end && b.end > start);
    },
    [data],
  );
  const isPast = (day: string, hour: number) =>
    fromHelsinki(day, hour).getTime() <= Date.now();

  /** Free hours in a row from here, up to the online limit. */
  const room = (day: string, hour: number) => {
    let n = 0;
    while (n < MAX_ONLINE_HOURS && hour + n < CLOSE_HOUR && !isBusy(day, hour + n)) n++;
    return n;
  };

  const days = useMemo(() => Array.from({ length: 7 }, (_, i) => addDays(week, i)), [week]);
  const lastDay = addDays(today, MAX_DAYS_AHEAD);

  const pick = (day: string, startHour: number) => {
    setSlot({ day, startHour });
    setHours(Math.min(hours, room(day, startHour)));
    setWantsLonger(false);
    setError("");
    setDone(null);
    // On a phone the form is below the grid.
    if (window.matchMedia("(max-width: 1023px)").matches)
      requestAnimationFrame(() => panel.current?.scrollIntoView({ block: "start" }));
  };

  const goTo = (to: string) => {
    setWeek(to);
    setSlot(null);
    setDone(null);
  };

  const more = () => {
    if (!slot) return;
    setWantsLonger(hours >= MAX_ONLINE_HOURS);
    setHours(Math.min(hours + 1, room(slot.day, slot.startHour)));
  };

  const cents = slot ? listPriceCents(kind, slot.day, hours) : null;

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!slot || sending) return;
    setSending(true);
    setError("");
    try {
      const result = await studioPost<{ url: string; emailSent: boolean }>("public", {
        lang, ...slot, hours, kind,
        name: form.name,
        email: form.email,
        phone: form.phone,
        people: Number(form.people),
        message: form.message,
        website: form.website,
      });
      setDone(result);
      setForm(EMPTY);
    } catch (err) {
      const code = err instanceof ApiError ? err.code : "other";
      setError(t.errors[code as keyof typeof t.errors] ?? t.errors.other);
      if (code === "taken") {
        setSlot(null);
        setReload((n) => n + 1);
      }
    } finally {
      setSending(false);
    }
  };

  const field = (name: keyof typeof EMPTY) => ({
    id: `studio-${name}`,
    value: form[name],
    onChange: (e: { target: { value: string } }) =>
      setForm((f) => ({ ...f, [name]: e.target.value })),
  });

  const banners = data?.banners.filter((b) => b.title) ?? [];

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_380px] items-start">
      <div className="rounded-3xl border border-border bg-card p-4 md:p-8 min-w-0">
        <div className="flex items-center justify-between gap-4 mb-6">
          <h3 className="font-serif text-[2.2rem] md:text-[2.6rem] leading-tight">
            {formatDay(week, lang, false)} – {formatDay(addDays(week, 6), lang, false)}
          </h3>
          <div className="flex gap-2 shrink-0">
            <button type="button" className={roundBtn} aria-label={t.prev} disabled={week <= firstWeek} onClick={() => goTo(addDays(week, -7))}>
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>
            <button type="button" className={roundBtn} aria-label={t.next} disabled={addDays(week, 7) > lastDay} onClick={() => goTo(addDays(week, 7))}>
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {failed && <p role="alert" className="mb-4 text-[1.5rem]">{t.failed}</p>}
        {data?.calendarFailed && <p role="status" className="mb-4 text-[1.5rem]">{t.partial}</p>}
        {banners.map((b) => (
          <p key={b.start + b.title} className="mb-3 rounded-lg bg-foreground/10 px-4 py-2 text-[1.4rem]">
            {b.title}: {formatDay(b.start.slice(0, 10), lang, false)}
          </p>
        ))}

        <div aria-busy={!data && !failed} className="grid grid-cols-[3.8rem_repeat(7,minmax(0,1fr))] md:grid-cols-[5rem_repeat(7,minmax(0,1fr))] gap-[3px]">
          <div />
          {days.map((d) => (
            <div key={d} className="text-center pb-2 text-[1.3rem] leading-tight">
              <div className="font-semibold">
                {new Intl.DateTimeFormat(lang === "fi" ? "fi-FI" : "en-GB", { weekday: "short", timeZone: "UTC" }).format(new Date(`${d}T00:00:00Z`))}
              </div>
              <div className="text-muted-foreground">{Number(d.slice(8))}</div>
            </div>
          ))}
          {HOURS.map((h) => (
            <div key={h} className="contents">
              <div className="pr-1.5 pt-0.5 text-right text-[1.2rem] md:text-[1.3rem] text-muted-foreground">
                {h}{lang === "fi" ? ".00" : ":00"}
              </div>
              {days.map((d) => {
                const busy = isBusy(d, h);
                const past = isPast(d, h) || d > lastDay;
                const mine = slot?.day === d && h >= slot.startHour && h < slot.startHour + hours;
                const state = busy ? t.booked : past ? t.past : mine ? t.yours : t.free;
                return (
                  <button
                    key={d}
                    type="button"
                    disabled={!data || busy || past}
                    aria-pressed={mine}
                    aria-label={`${formatDay(d, lang)}, ${formatHours({ startHour: h, hours: 1 }, lang)}, ${state}`}
                    onClick={() => pick(d, h)}
                    className={cn(
                      "h-11 min-w-0 rounded-[4px] border text-[1.2rem] font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground",
                      mine
                        ? "bg-[#d92632] border-[#d92632] text-white"
                        : busy
                          ? "bg-[#5c6b8a] border-[#5c6b8a] dark:bg-[#46526b] dark:border-[#46526b]"
                          : past
                            ? "border-transparent bg-foreground/5"
                            : "border-foreground/25 bg-background enabled:hover:border-foreground",
                    )}
                  />
                );
              })}
            </div>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[1.4rem] text-muted-foreground">
          <span className="flex items-center gap-2"><span aria-hidden="true" className="w-4 h-4 rounded border border-foreground/40" />{t.free}</span>
          <span className="flex items-center gap-2"><span aria-hidden="true" className="w-4 h-4 rounded bg-[#5c6b8a] dark:bg-[#46526b]" />{t.booked}</span>
          <span className="flex items-center gap-2"><span aria-hidden="true" className="w-4 h-4 rounded bg-[#d92632]" />{t.yours}</span>
          {!data && !failed && <span role="status">{t.loading}</span>}
        </div>
      </div>

      <div ref={panel} className="rounded-3xl border border-border bg-card p-6 md:p-8 min-w-0 scroll-mt-28">
        {done ? (
          <div role="status" className="space-y-5 text-[1.6rem] leading-relaxed">
            <h3 className="font-serif text-[3rem] leading-tight">{t.doneTitle}</h3>
            {slot && <p className="font-semibold">{formatDay(slot.day, lang)}, {formatHours({ ...slot, hours }, lang)}</p>}
            <p>{t.doneText}</p>
            {!done.emailSent && <p className="font-medium">{t.noMail}</p>}
            {done.url && <Link to={done.url} className={cn(primaryBtn, "w-full")}>{t.openPage}</Link>}
            <button type="button" className={cn(secondaryBtn, "w-full")} onClick={() => { setDone(null); setSlot(null); setReload((n) => n + 1); }}>{t.again}</button>
          </div>
        ) : (
          <form onSubmit={submit} className="space-y-5">
            {error && <p role="alert" className="rounded-lg bg-[#d92632]/15 p-4 text-[1.5rem] font-medium">{error}</p>}
            {slot ? (
              <div>
                <h3 className="font-serif text-[2.6rem] leading-tight">{formatDay(slot.day, lang)}</h3>
                <p className="text-[1.8rem] font-semibold">{formatHours({ ...slot, hours }, lang)}</p>
              </div>
            ) : (
              <div className="space-y-2">
                <h3 className="font-serif text-[2.6rem] leading-tight">{t.pick}</h3>
                <p className="text-[1.5rem] text-muted-foreground">{t.pickText}</p>
              </div>
            )}

            {slot && (
              <div className="flex items-center justify-between gap-4 text-[1.6rem]">
                <span className="font-medium">{t.duration}</span>
                <div className="flex items-center gap-3">
                  <button type="button" className={roundBtn} aria-label={t.less} disabled={hours <= 1} onClick={() => { setHours(hours - 1); setWantsLonger(false); }}>−</button>
                  <span className="min-w-[4rem] text-center font-semibold" aria-live="polite">{hours} h</span>
                  <button type="button" className={roundBtn} aria-label={t.more} disabled={hours < MAX_ONLINE_HOURS && room(slot.day, slot.startHour) <= hours} onClick={more}>+</button>
                </div>
              </div>
            )}

            <div role="status" className={cn("rounded-lg p-4 text-[1.5rem] leading-snug", wantsLonger ? "bg-foreground text-background" : "bg-foreground/10")}>
              <strong className="block font-semibold">{t.longTitle}</strong>
              {t.longText}{" "}
              <a href={`mailto:${CLUB_EMAIL}?subject=Studio%20rental`} className="font-medium underline underline-offset-4 break-words">{CLUB_EMAIL}</a>
            </div>

            {slot && (
              <>
                <div className="space-y-2">
                  {(["group", "individual", "event"] as const).map((k) => {
                    const rate = hourlyRateCents(k, slot.day);
                    return (
                    <button key={k} type="button" aria-pressed={kind === k} onClick={() => setKind(k)}
                      className={cn("flex w-full min-h-[50px] items-center justify-between gap-3 rounded-lg border-2 px-4 py-2 text-left text-[1.5rem] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground", kind === k ? "border-[#d92632]" : "border-border")}>
                      <span className="font-medium">{t.kinds[k]}</span>
                      <span className="whitespace-nowrap">
                        {rate === null ? t.onRequest : `${formatEuros(rate, lang)} ${t.perHour}`}
                      </span>
                    </button>
                    );
                  })}
                </div>
                <div className="flex items-baseline justify-between gap-4 border-y border-border py-4 text-[1.5rem]">
                  <span>{cents === null ? t.weSend : `${hours} × ${formatEuros(cents / hours, lang)}`}</span>
                  <strong className="text-[2.4rem] whitespace-nowrap">{cents === null ? t.onRequest : formatEuros(cents, lang)}</strong>
                </div>
                <label className={labelCls}>{t.name}<input {...field("name")} className={inputCls} required maxLength={100} autoComplete="name" /></label>
                <label className={labelCls}>{t.email}<input {...field("email")} className={inputCls} type="email" required maxLength={200} autoComplete="email" /></label>
                <div className="grid grid-cols-[minmax(0,1fr)_11rem] gap-4 items-end">
                  <label className={labelCls}>{t.phone}<input {...field("phone")} className={inputCls} type="tel" maxLength={40} autoComplete="tel" /></label>
                  <label className={labelCls}>{t.people}<input {...field("people")} className={inputCls} type="number" inputMode="numeric" required min={1} max={100} /></label>
                </div>
                <label className={labelCls}>{t.plan}<textarea {...field("message")} className={cn(inputCls, "h-auto py-3")} rows={3} required maxLength={2000} /></label>
                <div aria-hidden="true" className="absolute -left-[9999px]"><input {...field("website")} name="website" tabIndex={-1} autoComplete="off" /></div>
                <button type="submit" disabled={sending} className={cn(primaryBtn, "w-full")}>{sending ? t.sending : t.send}</button>
                <p className="text-[1.4rem] leading-relaxed text-muted-foreground">
                  {t.note} <Link to={t.privacyPath} className="underline underline-offset-4">{t.privacy}</Link>
                </p>
              </>
            )}
          </form>
        )}
      </div>
    </div>
  );
};

export default StudioBooking;
