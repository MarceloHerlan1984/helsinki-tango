/** Settings from the environment. docs/studio-booking.md explains each one. */
const env = (name: string) => process.env[name]?.trim() ?? "";

export const databaseUrl = () => env("DATABASE_URL") || env("POSTGRES_URL");
export const bookingSecret = () => env("BOOKING_SECRET");
export const smtpUrl = () => env("SMTP_URL");
export const mailFrom = () =>
  env("MAIL_FROM") || "Tango Club Helsinki <tangoclubhelsinki@gmail.com>";
export const adminEmails = () =>
  env("STUDIO_ADMIN_EMAILS")
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
export const paymentDetails = () => ({
  recipient: env("PAYMENT_RECIPIENT"),
  iban: env("PAYMENT_IBAN"),
  bic: env("PAYMENT_BIC"),
});
export const accessInstructions = () => env("STUDIO_ACCESS_INSTRUCTIONS");
export const googleAccount = () => {
  const email = env("GOOGLE_SERVICE_ACCOUNT_EMAIL");
  const key = env("GOOGLE_PRIVATE_KEY").replace(/\\n/g, "\n");
  return email && key ? { email, key } : null;
};

export const siteUrl = () => {
  if (env("SITE_URL")) return env("SITE_URL");
  if (env("VERCEL_ENV") === "production")
    return "https://www.tangoclubhelsinki.com";
  return env("VERCEL_URL")
    ? `https://${env("VERCEL_URL")}`
    : "http://localhost:3000";
};

/** Everything the system cannot work without. */
export const missingSettings = () =>
  [
    !databaseUrl() && "DATABASE_URL",
    bookingSecret().length < 32 && "BOOKING_SECRET (32+ characters)",
    !smtpUrl() && "SMTP_URL",
    !adminEmails().length && "STUDIO_ADMIN_EMAILS",
    !paymentDetails().recipient && "PAYMENT_RECIPIENT",
    !paymentDetails().iban && "PAYMENT_IBAN",
  ].filter((x): x is string => !!x);

export const isReady = () => missingSettings().length === 0;

/**
 * Visitors get the new form only when the owner switches it on. Until then
 * the rental pages keep the Tally form, while the panel can already be tested.
 */
export const isOnline = () =>
  isReady() && env("STUDIO_BOOKING_ENABLED") === "true";
