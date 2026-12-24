/**
 * Colours for classes and events in the calendars, chosen from the event
 * title in Google Calendar. Order matters: the first matching rule wins.
 *
 * To give a new kind of class its own colour, add a rule here with words
 * that appear in its title.
 */

export type EventKind = {
  key: string;
  label: { en: string; fi: string };
  background: string;
  text: string;
};

/** Events (milongas, festivals, special nights) rather than regular classes. */
const EVENT_WORDS =
  /milonga|neolonga|encuentro|festival|experience|weekend|night|show|ystävänpäivä|anniversary|years/i;

const KINDS = {
  zouk: {
    key: "zouk",
    label: { en: "Zouk", fi: "Zouk" },
    background: "#F6C700",
    text: "#2B2100",
  },
  salsa: {
    key: "salsa",
    label: { en: "Salsa", fi: "Salsa" },
    background: "#4FB3E8",
    text: "#06263A",
  },
  hawaiian: {
    key: "hawaiian",
    label: { en: "Hawaiian dance", fi: "Havaijilainen tanssi" },
    background: "#F2811D",
    text: "#2E1300",
  },
  neotangoEvent: {
    key: "neotango-event",
    label: { en: "Neotango events", fi: "Neotango-tapahtumat" },
    background: "#F2627A",
    text: "#FFFFFF",
  },
  neotango: {
    key: "neotango",
    label: { en: "Neotango classes", fi: "Neotango-tunnit" },
    background: "#D6247D",
    text: "#FFFFFF",
  },
  tangoEvent: {
    key: "tango-event",
    label: { en: "Milongas & tango events", fi: "Milongat ja tangotapahtumat" },
    background: "#7B2D6B",
    text: "#FFFFFF",
  },
  tango: {
    key: "tango",
    label: { en: "Tango classes", fi: "Tangotunnit" },
    background: "#7A1426",
    text: "#FFFFFF",
  },
} satisfies Record<string, EventKind>;

/** Kinds listed in the colour legend of the tango calendar. */
export const EVENT_KINDS: EventKind[] = [
  KINDS.tango,
  KINDS.neotango,
  KINDS.tangoEvent,
  KINDS.neotangoEvent,
];

/** Studio bookings by others, shown as "Booked". */
export const BUSY_COLOR = { background: "#5C6B8A", text: "#FFFFFF" };

export const kindOf = (title: string): EventKind => {
  if (/zouk/i.test(title)) return KINDS.zouk;
  if (/salsa/i.test(title)) return KINDS.salsa;
  if (/hawai|havaij|hula/i.test(title)) return KINDS.hawaiian;
  const isEvent = EVENT_WORDS.test(title);
  if (/neo/i.test(title)) return isEvent ? KINDS.neotangoEvent : KINDS.neotango;
  return isEvent ? KINDS.tangoEvent : KINDS.tango;
};

/** A different colour for each month tab (January … December). */
export const MONTH_COLORS = [
  "#2F6FDB", // January – winter blue
  "#C2185B", // February – Ystävänpäivä pink
  "#2E9E6A", // March – spring green
  "#E0A100", // April – daffodil
  "#7CB342", // May – fresh leaves
  "#F57C00", // June – midsummer
  "#E53935", // July – summer red
  "#00897B", // August – sea
  "#8D6E63", // September – autumn brown
  "#EF6C00", // October – pumpkin
  "#5E35B1", // November – dusk violet
  "#00838F", // December – frost teal
];
