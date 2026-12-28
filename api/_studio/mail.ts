import nodemailer, { type Transporter } from "nodemailer";
import {
  CLUB_EMAIL,
  HOLD_HOURS,
  STUDIO_ADDRESS,
  formatEuros,
  formatTimes,
  occurrences,
  type Lang,
  type Times,
} from "../../src/lib/studioBooking.js";
import {
  accessInstructions,
  adminEmails,
  mailFrom,
  siteUrl,
  smtpUrl,
} from "./config.js";
import { bookingToken } from "./tokens.js";

export type MailBooking = {
  id: string;
  code: string;
  lang: Lang;
  name: string;
  email: string;
  phone: string;
  people: number | null;
  activity: string;
  times: Times;
  priceCents: number | null;
  paid: boolean;
};

export type ClientMail =
  | "received"
  | "message"
  | "accepted"
  | "confirmed"
  | "paid"
  | "moved"
  | "proposal"
  | "rejected"
  | "cancelled";

export type ClubMail =
  | "request"
  | "message"
  | "proposal_accepted"
  | "proposal_declined"
  | "cancelled";

const escape = (s: string) =>
  s.replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ]!,
  );

const TEXT: Record<
  Lang,
  Record<ClientMail, { subject: string; title: string; text: string }> & {
    button: string;
    access: string;
    footer: string;
  }
> = {
  en: {
    received: {
      subject: "We have your studio request",
      title: "We have your request",
      text: "Your booking is not confirmed yet. We will check the details and get back to you by email.",
    },
    message: {
      subject: "New message about your studio booking",
      title: "You have a new message",
      text: "",
    },
    accepted: {
      subject: "Your studio request is accepted",
      title: "Your time is accepted",
      text: `You will find the payment details on your booking page. We hold the time for you for up to ${HOLD_HOURS} hours.`,
    },
    confirmed: {
      subject: "Your studio booking is confirmed",
      title: "The studio is yours",
      text: "Your booking is confirmed. The attached file adds it to your calendar.",
    },
    paid: {
      subject: "We received your payment",
      title: "Payment received",
      text: "Thank you, your booking is confirmed and paid.",
    },
    moved: {
      subject: "Your studio booking has a new time",
      title: "Your booking has moved",
      text: "Thank you for accepting the change. This is your new time.",
    },
    proposal: {
      subject: "Could we move your studio booking?",
      title: "Could we move your booking?",
      text: "We would like to suggest another time. You can accept or decline it on your booking page. Nothing changes until you answer.",
    },
    rejected: {
      subject: "Your studio request",
      title: "We cannot offer this time",
      text: "Unfortunately we cannot offer the studio at the time you asked for. You are welcome to request another time.",
    },
    cancelled: {
      subject: "Your studio booking is cancelled",
      title: "Your booking is cancelled",
      text: "The studio is no longer reserved for you at this time.",
    },
    button: "Open my booking page",
    access: "Getting in",
    footer:
      "The link in this email is private: anyone who has it can see and change your booking.",
  },
  fi: {
    received: {
      subject: "Olemme saaneet studiopyyntösi",
      title: "Olemme saaneet pyyntösi",
      text: "Varauksesi ei ole vielä vahvistettu. Tarkistamme tiedot ja palaamme sinulle sähköpostilla.",
    },
    message: {
      subject: "Uusi viesti studiovarauksestasi",
      title: "Sinulle on uusi viesti",
      text: "",
    },
    accepted: {
      subject: "Studiopyyntösi on hyväksytty",
      title: "Pyyntösi on hyväksytty",
      text: `Maksutiedot löydät varaussivultasi. Pidämme ajan sinulle varattuna enintään ${HOLD_HOURS} tuntia.`,
    },
    confirmed: {
      subject: "Studiovarauksesi on vahvistettu",
      title: "Studio on varattu sinulle",
      text: "Varauksesi on vahvistettu. Voit lisätä sen kalenteriisi liitetiedostosta.",
    },
    paid: {
      subject: "Maksusi on saapunut",
      title: "Maksu vastaanotettu",
      text: "Kiitos, varauksesi on vahvistettu ja maksettu.",
    },
    moved: {
      subject: "Studiovarauksellasi on uusi aika",
      title: "Varauksesi on siirretty",
      text: "Kiitos, että hyväksyit muutoksen. Tässä on uusi aikasi.",
    },
    proposal: {
      subject: "Sopisiko studiovarauksellesi toinen aika?",
      title: "Voisimmeko siirtää varaustasi?",
      text: "Ehdotamme toista aikaa. Voit hyväksyä tai hylätä sen varaussivullasi. Mikään ei muutu ennen vastaustasi.",
    },
    rejected: {
      subject: "Studiopyyntösi",
      title: "Emme voi tarjota tätä aikaa",
      text: "Valitettavasti emme voi tarjota studiota toivomanasi aikana. Voit halutessasi pyytää toista aikaa.",
    },
    cancelled: {
      subject: "Studiovarauksesi on peruttu",
      title: "Varauksesi on peruttu",
      text: "Studio ei ole enää varattuna sinulle tänä aikana.",
    },
    button: "Avaa varaussivuni",
    access: "Sisäänpääsy",
    footer:
      "Tämän viestin linkki on henkilökohtainen: kuka tahansa, jolla se on, voi nähdä varauksesi ja muuttaa sitä.",
  },
};

const CLUB: Record<ClubMail, string> = {
  request: "Nueva solicitud",
  message: "Mensaje nuevo",
  proposal_accepted: "Aceptó el cambio de horario",
  proposal_declined: "No aceptó el cambio de horario",
  cancelled: "Canceló su reserva",
};

const layout = (parts: {
  title: string;
  text?: string;
  quote?: string;
  details: string[];
  extra?: string;
  button: string;
  url: string;
  footer?: string;
}) => `<!doctype html><html><body style="margin:0;background:#f4f4f6;font-family:Arial,Helvetica,sans-serif;color:#14181f;font-size:16px;line-height:1.5">
<div style="max-width:560px;margin:0 auto;padding:24px 16px"><div style="background:#ffffff;border-radius:14px;padding:32px 28px">
<div style="font-weight:bold;margin-bottom:24px">TANGO CLUB HELSINKI</div>
<h1 style="font-family:Georgia,serif;font-size:30px;line-height:1.15;margin:0 0 16px">${escape(parts.title)}</h1>
${parts.text ? `<p style="margin:0 0 20px">${escape(parts.text)}</p>` : ""}
${parts.quote ? `<p style="margin:0 0 20px;background:#f4f4f6;border-radius:10px;padding:14px 16px;white-space:pre-line">${escape(parts.quote)}</p>` : ""}
<div style="background:#14181f;color:#ffffff;border-radius:10px;padding:18px 20px;margin:0 0 24px">${parts.details.map((d, i) => `<div style="${i ? "" : "font-size:19px;font-weight:bold"}">${escape(d)}</div>`).join("")}</div>
${parts.extra ?? ""}
<p style="margin:0 0 8px"><a href="${escape(parts.url)}" style="display:inline-block;background:#d92632;color:#ffffff;text-decoration:none;font-weight:bold;border-radius:26px;padding:14px 26px">${escape(parts.button)}</a></p>
${parts.footer ? `<p style="margin:20px 0 0;font-size:13px;color:#555c69">${escape(parts.footer)}</p>` : ""}
</div></div></body></html>`;

const icsDate = (d: Date) => d.toISOString().replace(/[-:]|\.\d{3}/g, "");

const calendarFile = (b: MailBooking, url: string) =>
  [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Tango Club Helsinki//Studio//EN",
    "METHOD:PUBLISH",
    ...occurrences(b.times).flatMap((o) => [
      "BEGIN:VEVENT",
      `UID:${b.code}-${o.day}@tangoclubhelsinki.com`,
      `DTSTAMP:${icsDate(new Date())}`,
      `DTSTART:${icsDate(o.start)}`,
      `DTEND:${icsDate(o.end)}`,
      "SUMMARY:Tango Club Helsinki studio",
      `LOCATION:${STUDIO_ADDRESS.replace(/,/g, "\\,")}`,
      `URL:${url}`,
      "END:VEVENT",
    ]),
    "END:VCALENDAR",
    "",
  ].join("\r\n");

type Outgoing = {
  to: string;
  replyTo: string;
  subject: string;
  html: string;
  text: string;
  attachments?: { filename: string; content: string; contentType: string }[];
};

let transport: Transporter | null = null;

/** True when the mail server took the message. Never throws. */
const send = async (mail: Outgoing): Promise<boolean> => {
  try {
    transport ??= nodemailer.createTransport(smtpUrl());
    await transport.sendMail({ from: mailFrom(), ...mail });
    return true;
  } catch (error) {
    console.error("studio email failed", (error as Error).message);
    return false;
  }
};

export const bookingUrl = (id: string) =>
  `${siteUrl()}/rental-booking/${bookingToken(id)}`;

export const mailClient = async (
  type: ClientMail,
  b: MailBooking,
  options: { message?: string; proposal?: Times } = {},
): Promise<boolean> => {
  // Bookings added by hand may have no address. Nothing to send then.
  if (!b.email) return true;
  const t = TEXT[b.lang];
  const url = bookingUrl(b.id);
  const details = [
    formatTimes(options.proposal ?? b.times, b.lang),
    ...(b.priceCents !== null ? [formatEuros(b.priceCents, b.lang)] : []),
    STUDIO_ADDRESS,
  ];
  const showAccess = ["confirmed", "paid"].includes(type) && accessInstructions();
  return send({
    to: b.email,
    replyTo: CLUB_EMAIL,
    subject: `${t[type].subject} (${b.code})`,
    html: layout({
      ...t[type],
      quote: options.message,
      details,
      extra: showAccess
        ? `<p style="margin:0 0 24px;white-space:pre-line"><strong>${escape(t.access)}</strong><br>${escape(accessInstructions())}</p>`
        : "",
      button: t.button,
      url,
      footer: t.footer,
    }),
    text: [
      t[type].title,
      t[type].text,
      options.message,
      details.join("\n"),
      showAccess && `${t.access}: ${accessInstructions()}`,
      `${t.button}: ${url}`,
      t.footer,
    ]
      .filter(Boolean)
      .join("\n\n"),
    attachments: ["confirmed", "moved"].includes(type)
      ? [
          {
            filename: "studio-booking.ics",
            content: calendarFile(b, url),
            contentType: "text/calendar; charset=utf-8",
          },
        ]
      : undefined,
  });
};

export const mailClub = (type: ClubMail, b: MailBooking, message?: string) => {
  const details = [
    formatTimes(b.times, "es"),
    [b.activity, b.people && `${b.people} personas`].filter(Boolean).join(", "),
    b.priceCents === null ? "Precio a convenir" : formatEuros(b.priceCents, "es"),
    [b.name, b.email, b.phone].filter(Boolean).join(" · "),
  ];
  const url = `${siteUrl()}/panel`;
  return send({
    to: adminEmails().join(", "),
    replyTo: b.email || CLUB_EMAIL,
    subject: `${CLUB[type]}: ${b.name} (${b.code})`,
    html: layout({
      title: `${b.name}: ${CLUB[type].toLowerCase()}`,
      quote: message,
      details,
      button: "Abrir el panel",
      url,
      footer:
        "Respondé desde el panel para que la conversación quede guardada en la reserva.",
    }),
    text: [CLUB[type], message, details.join("\n"), url]
      .filter(Boolean)
      .join("\n\n"),
  });
};

export const mailLogin = (email: string, token: string) => {
  // After "#" so that the token never reaches server logs or analytics.
  const url = `${siteUrl()}/panel#entrar=${token}`;
  return send({
    to: email,
    replyTo: CLUB_EMAIL,
    subject: "Tu enlace para entrar al panel de reservas",
    html: layout({
      title: "Entrar al panel",
      text: "El enlace sirve una sola vez y vence en 15 minutos. Si no lo pediste vos, ignorá este email.",
      details: ["Reservas del estudio"],
      button: "Entrar",
      url,
    }),
    text: `Entrar al panel de reservas (vence en 15 minutos):\n\n${url}`,
  });
};
