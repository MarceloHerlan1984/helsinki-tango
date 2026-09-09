/**
 * Safely unlink the `event` reference on the 12 Aurora eventItem documents
 * so the "Aurora neotango fesival" event document can be deleted.
 *
 * DRY RUN by default. Nothing is deleted, ever — it only unsets one field.
 *
 *   node scripts/sanity/unlink-aurora-eventitems.mjs            # preview
 *   node scripts/sanity/unlink-aurora-eventitems.mjs --apply    # write
 *
 * Requires: SANITY_WRITE_TOKEN env var (Editor token from sanity.io/manage).
 */
import { createClient } from "@sanity/client";

const EVENT_ID = "386770b2-5c6a-4c04-956f-b9692b892294"; // Aurora neotango fesival
const APPLY = process.argv.includes("--apply");

const client = createClient({
  projectId: "zos8z5hl",
  dataset: "production",
  apiVersion: "2024-01-01",
  useCdn: false,
  token: process.env.SANITY_WRITE_TOKEN,
});

const docs = await client.fetch(
  `*[references($id)]{ _id, _type, title }`,
  { id: EVENT_ID }
);

console.log(`Found ${docs.length} referencing documents:`);
for (const d of docs) console.log(` - ${d._id} (${d._type}) ${d.title ?? ""}`);

if (!APPLY) {
  console.log("\nDRY RUN. Re-run with --apply to unset the `event` field on these documents.");
  process.exit(0);
}

let tx = client.transaction();
for (const d of docs) tx = tx.patch(d._id, (p) => p.unset(["event"]));
const res = await tx.commit();
console.log(`Unset \`event\` on ${docs.length} documents. Transaction ${res.transactionId}`);
