## Pricing update
- [x] Replace the English and Finnish pricing items with the five requested options.
- [x] Show the youth discount as a separate highlighted note below both pricing grids.
- [x] Align English and Finnish FAQ package details and verify the build and pricing tests.

## Rental pricing and navigation
- [x] Update rental prices, descriptions, FAQs and structured data in both languages.
- [x] Add rental links between More Services and Contact; verify mobile and desktop menus.
- [x] Verify pricing tests and project build status.

## January 2027 beginner course
- [x] Add the featured eight-week course to Classes and /beginner-classes.
- [x] Show the course on Events while preferring the published Sanity document and hiding ended events.
- [x] Verify course content, event filtering, tests, and preview build without publishing.

## January 2027 weekly schedule
- [x] Replace the Classes schedule with the requested Tuesday, Thursday and Sunday sessions.
- [x] Link both eight-week course sessions and align schedules on related pages.
- [x] Verify schedule content, navigation, tests and preview build without publishing.

## Calendars
- [x] Public events calendar page at /calendar and /fi/kalenteri (Google Calendar "Tango Club Helsinki – Events", month view, agenda on phones).
- [x] Studio availability (studio bookings + events, week view) shown on /rent and /fi/studion-vuokraus; old /studio-calendar, /sala, /fi/salin-saatavuus and /fi/sala redirect there.
- [x] Calendars are drawn by the site (FullCalendar, src/components/TangoCalendar.tsx) from the public Google Calendars via /api/calendar (Vercel function, api/calendar.ts). Week grid shows 10:00–24:00 only; studio bookings are sent to the browser as "Booked" without details.
- [x] /calendar is a monthly timetable: coloured month tabs, one table per week (weekday + date on top, hours on the left), list on phones. Event colours by kind (zouk, salsa, Hawaiian, tango/neotango classes and events) come from the title, see src/config/eventColors.ts.
- [ ] New events must also be added to the "Tango Club Helsinki – Events" Google Calendar.
