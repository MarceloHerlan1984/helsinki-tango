/**
 * Rental prices in euros per hour. `group` applies every day, `individual` on
 * weekdays and `weekend` to any rental at the weekend. Events have no list
 * price. Kept in a file without other imports because
 * the booking API reads it too; rentStudio.ts re-exports it for the pages.
 */
export const rentalHourlyRates = { group: 25, individual: 20, weekend: 25 };
