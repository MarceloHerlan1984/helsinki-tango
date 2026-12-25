import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';

const sitemap = readFileSync('public/sitemap.xml', 'utf8');
const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => new URL(match[1]).pathname);

test('sitemap lists the full pages and not the ones merged into them', () => {
  expect(urls).toContain('/classes');
  expect(urls).toContain('/beginners');
  expect(urls).not.toContain('/tango-classes-helsinki');
  expect(urls).not.toContain('/beginner-tango-helsinki');
});

test('sitemap includes the Finnish-only partner dance page', () => {
  expect(urls).toContain('/fi/paritanssikurssi');
});

test('sitemap includes all four November 2026 try outs', () => {
  for (const day of ['05', '12', '19', '26']) {
    expect(urls).toContain(`/events/argentine-tango-try-out-${day}-11`);
  }
});

test('sitemap includes the November beginners intensive', () => {
  expect(urls).toContain('/events/tango-beginners-intensive-21-22-11');
});

test('sitemap includes the November Tango Salon Weekend', () => {
  expect(urls).toContain('/events/tango-salon-weekend-with-rocio-de-la-torre-and-dario-cieri');
});

test('sitemap excludes expired September try outs', () => {
  for (const day of ['17', '20', '24']) {
    expect(urls).not.toContain(`/events/argentine-tango-try-out-${day}-09`);
  }
});