# Tango Club Helsinki — EN → FI glossary

Fixed terminology for the Finnish version of the site. Every translated page
must use these renderings so the wording stays consistent across the site.

Rule of thumb: translate the *meaning*, not the words. Finnish marketing copy is
shorter and plainer than English marketing copy — drop the filler rather than
carrying it over.

---

## Brand & proper names — never translated

| English | Finnish |
|---|---|
| Tango Club Helsinki | Tango Club Helsinki |
| Neotango | Neotango |
| Tango Barre | Tango Barre |
| Kuortaneenkatu 13, 2nd Floor | Kuortaneenkatu 13, 2. krs |
| Helsinki, Finland *(in prose)* | Helsinki, Suomi |

**The brand name is never inflected, not even in running prose.** Finnish wants a
case ending there, so add an appositive common noun that carries it instead of
declining the name:

| Wrong | Right |
|---|---|
| järjestetään Tango Club Helsingissä | järjestetään Tango Club Helsinki -studiolla |
| Tango Club Helsingin tanssistudiossa | Tango Club Helsinki -studiossa |
| Tango Club Helsingin tapahtumat | Tango Club Helsinki järjestää tapahtumansa |

Note the space before the hyphen and none after it: `Tango Club Helsinki -studiolla`.

Personal names (Alejandro Herlan, Anna Noutere, Hanna …) stay as they are.
`addressCountry` in JSON-LD stays `"FI"`.

---

## Core dance vocabulary

| English | Finnish | Notes |
|---|---|---|
| Argentine tango | argentiinalainen tango | lower case unless sentence-initial |
| tango class / classes | tangotunti / tangotunnit | |
| dance class | tanssitunti | |
| course | kurssi | |
| beginner course | alkeiskurssi | |
| continuation / improvers course | jatkokurssi | |
| private lesson | yksityistunti / yksityistunnit | |
| group class | ryhmätunti | |
| workshop | workshop | always — never *työpaja* |
| milonga *(the event)* | milonga / milongat | |
| milonga *(the rhythm)* | milonga | |
| vals | vals | inflects *valsissa, valsiin* — never *valssi* |
| women's technique | naisten tekniikka | not *naisen tekniikka* |
| practica | practica / harjoitusilta | |
| dance teacher / instructor | tanssinopettaja | |
| dance partner | tanssipari | |
| social dancing | seuratanssi | NEVER "sosiaalinen tanssi" |
| social dancer | seuratanssija | |
| social dancers *(as an audience label)* | milongoissa kävijät | |
| lead / to lead | vie / viedä | |
| follow / to follow | seuraa / seurata | |
| the embrace | ote | the standard Finnish tango term |
| close embrace | tiivis ote | |
| open embrace | avoin ote | |
| posture | ryhti | |
| musicality | musikaalisuus | |
| floorcraft / navigation | lattiataju | *lattialla liikkuminen* only for literal physical movement |
| dance floor | tanssilattia | |
| improvisation | improvisointi | |

### Spanish loan terms

Keep the Spanish spelling and inflect with Finnish endings — this is standard in
Finnish tango usage:

giro → giroja · sacada → sacadoja · boleo → boleoja · volcada → volcadoja ·
colgada → colgadoja · ocho → ochoja · adorno → adornoja · cabeceo → cabeceo

---

## Levels

| English | Finnish |
|---|---|
| complete beginner | vasta-alkaja |
| beginner | aloittelija |
| beginner level | alkeistaso |
| improvers | jatkotaso |
| intermediate | keskitaso |
| advanced | edistynyt / edistyneet |
| all levels | kaikille tasoille |
| no experience needed | ei vaadi aiempaa kokemusta |
| no partner needed | ei tarvitse omaa paria |

In schedules and level badges use the **level nouns**, one grammatical shape for
the whole grid: `Alkeistaso` · `Jatkotaso` · `Keskitaso` · `Edistyneet`, and
`Keskitaso–edistyneet` for a mixed slot. Do not mix person nouns
(*Aloittelijat*) and level nouns (*Alkeistaso*) in the same table.

---

## Booking, pricing, practicalities

| English | Finnish |
|---|---|
| book / book now | varaa / varaa aika |
| booking | varaus |
| registration / sign up | ilmoittautuminen / ilmoittaudu |
| price | hinta |
| duration | kesto |
| level | taso |
| schedule | aikataulu |
| location | sijainti |
| gift card / voucher | lahjakortti |
| trial lesson / try-out lesson | tutustumistunti |
| monthly package | kuukausikortti |
| single lesson | kertamaksu |
| student discount | opiskelija-alennus |
| youth discount | nuorisoalennus |
| autumn season | syyskausi |
| spring season | kevätkausi |
| contact us | ota yhteyttä |
| frequently asked questions | usein kysytyt kysymykset |
| read more | lue lisää |
| learn more | lue lisää |

## Typography — non-negotiable

These are the mistakes a Finn spots before reading a single sentence:

| Thing | Correct | Wrong |
|---|---|---|
| time | `klo 16.00–17.00` | `16:00 – 17:00` |
| date range | `1.9.–13.12.2026` | `1.9. – 13.12.2026` |
| price | `80 €` | `80€`, `€80` |
| dash | en dash `–`, spaced when parenthetical | em dash `—` (English convention) |
| quotation marks | `”teksti”` | `"teksti"` |
| SEO title separator | `\|` | `—` |

Compound words are written solid (`neotangotunteja`, `tiiminrakennusworkshop`,
`eritasoisille`). Splitting them — *yhdyssanavirhe* — is the single most visible
error class in Finnish. Only elided members of a coordinated compound keep the
hyphen: `milonga-, vals- ja neotangotunteja`.

Loan-name compounds take the spaced hyphen: `Tango Barre -harjoittelu`.

---

## Services

| English | Finnish |
|---|---|
| wedding dance | häätanssi |
| first dance | hääparin tanssi / ensimmäinen tanssi |
| wedding couple | hääpari |
| corporate event | yritystilaisuus / yritystapahtuma |
| corporate entertainment | ohjelmapalvelut yrityksille |
| team building | tiiminrakennus |
| show / performance | esitys |
| studio rental | studion vuokraus |
| dance studio | tanssistudio |
| rehearsal | harjoitus |

---

## Register & style

- **Pick one form of address per page and hold it — buttons included.** This is
  the error that most makes a page feel machine-made: a paragraph that says
  *Ohjaamme teitä* above a button that says *Varaa*. If the page uses plural
  **te** (wedding couples, companies), the CTAs are *Varatkaa*, *Pyytäkää*,
  *Ottakaa yhteyttä*. If it uses **sinä**, they are *Varaa*, *Pyydä*, *Ota
  yhteyttä*.
- Address the reader with **sinä**-forms where the English does (`sinulle`,
  `voit`, `opit`) — but do not add them where the English is impersonal.
- Concessive `-pA` must be repeated on every coordinated clause:
  *Otitpa ensiaskeleitasi tai hioitpa tekniikkaasi* — never
  *Otitpa … tai haluat …*.
- Prefer the impersonal/passive for general statements: *tunneilla opitaan…*
- Avoid stacking adjectives. English marketing loves "warm, welcoming,
  supportive community" — Finnish would say *lämmin ja välitön ilmapiiri* and
  stop there.
- Do not translate exclamation-heavy English hype literally. Finnish copy that
  over-sells reads as untrustworthy.
- Headings are usually shorter in Finnish than in English. Let them be short.

---

## Things that are never translated

- Real, attributed customer reviews and testimonials — they stay in the language
  the person actually wrote them in.
- External URLs, email addresses, social handles.
- CSS class names, component names, props, data keys, schema.org keys.
- Image file paths.
