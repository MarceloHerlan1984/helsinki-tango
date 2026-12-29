import { test, expect } from "@playwright/test";
import { pricing, youthDiscount } from "../src/data/classes";
import { pricing as pricingFI, youthDiscount as youthDiscountFI } from "../src/data/classesFI";
import { rentalHourlyRates } from "../src/data/rentStudio";

test("group studio rental costs €25 per hour, weekends included", () => {
  expect(rentalHourlyRates.group).toBe(25);
  expect(rentalHourlyRates.weekend).toBe(25);
});

test("weekday individual and private studio rental costs €20 per hour", () => {
  expect(rentalHourlyRates.individual).toBe(20);
});

test("try-out lesson costs €15 for new students", () => {
  expect(pricing[0]).toEqual({
    name: "Try-out Lesson",
    price: "€15",
    note: "First class for new students",
  });
});

test("single class costs €25 for drop-in students at all levels", () => {
  expect(pricing[1]).toEqual({
    name: "Single Class",
    price: "€25",
    note: "Drop-in, all levels",
  });
});

test("Tango Barre costs €30 for 90 minutes", () => {
  expect(pricing[2]).toEqual({
    name: "Tango Barre",
    price: "€30",
    note: "90 minutes",
  });
});

test("one-group package costs €80 for four classes valid one month", () => {
  expect(pricing[3]).toEqual({
    name: "Monthly Package",
    price: "€80",
    note: "1 weekly group (4 classes, valid 1 month)",
  });
});

test("two-group package costs €150 for eight classes valid two months", () => {
  expect(pricing[4]).toEqual({
    name: "Monthly Package",
    price: "€150",
    note: "2 weekly groups (8 classes, valid 2 months)",
  });
  expect(pricing).toHaveLength(5);
});

test("students under 23 receive a separate 50% youth discount", () => {
  expect(youthDiscount).toEqual({
    name: "Youth Discount",
    price: "-50%",
    note: "Students under 23",
  });
  expect(pricing.some((plan) => plan.name === "Youth Discount")).toBe(false);
});

test("Finnish prices and package validity match the English prices", () => {
  expect(pricingFI.map((plan) => plan.price)).toEqual(
    pricing.map((plan) => plan.price.replace("€", "").trim() + " €"),
  );
  expect(pricingFI[3].note).toBe("Yksi viikkoryhmä (4 tuntia, voimassa 1 kuukausi)");
  expect(pricingFI[4].note).toBe("Kaksi viikkoryhmää (8 tuntia, voimassa 2 kuukautta)");
  expect(youthDiscountFI.price).toBe("-50 %");
  expect(youthDiscountFI.note).toBe("Alle 23-vuotiaat opiskelijat");
});
