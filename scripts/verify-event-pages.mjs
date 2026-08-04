#!/usr/bin/env node
/**
 * PROTECTED FEATURE TEST — see the "DO NOT REMOVE" section in CLAUDE.md.
 *
 * Contract under test: every Sanity `event` document that has a `slug`
 * MUST be reachable at /events/[slug] and MUST return HTTP 200. This is
 * what the "Share" link and "Copy link" button on each event card point
 * to (components/Events.js), and what makes the standalone page at
 * app/events/[slug]/page.js usable when someone opens the link from
 * WhatsApp or email.
 *
 * Usage:
 *   npm run test:events                 # checks http://localhost:3000
 *   BASE_URL=https://brahamsfoundation.org npm run test:events
 *
 * Requires a running server (dev or prod) at BASE_URL — start one with
 * `npm run dev` or `npm run build && npm start` before running this.
 */
import { readFileSync } from 'node:fs';
import { createClient } from 'next-sanity';

// Next.js loads .env.local automatically; a plain `node` invocation doesn't, so do it here.
try {
  const envLocal = readFileSync(new URL('../.env.local', import.meta.url), 'utf8');
  for (const line of envLocal.split('\n')) {
    const match = line.match(/^\s*([\w.-]+)\s*=\s*(.*)?\s*$/);
    if (match && !process.env[match[1]]) {
      process.env[match[1]] = match[2] ? match[2].trim().replace(/^["']|["']$/g, '') : '';
    }
  }
} catch {
  // No .env.local present (e.g. CI with env vars set another way) — that's fine.
}

const BASE_URL = process.env.BASE_URL || 'http://localhost:3000';

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'placeholder',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2024-01-01',
  useCdn: false,
});

const eventsWithSlugQuery = `*[_type == "event" && defined(slug.current)]{ _id, title, "slug": slug.current }`;

async function main() {
  let events;
  try {
    events = await client.fetch(eventsWithSlugQuery);
  } catch (err) {
    console.error('Failed to fetch events from Sanity:', err.message);
    process.exit(1);
  }

  if (!events || events.length === 0) {
    console.log('No events with a slug found in Sanity — nothing to verify.');
    process.exit(0);
  }

  console.log(`Verifying ${events.length} event page(s) against ${BASE_URL} ...`);

  let failures = 0;
  for (const event of events) {
    const url = `${BASE_URL}/events/${event.slug}`;
    try {
      const res = await fetch(url, { redirect: 'manual' });
      if (res.status === 200) {
        console.log(`  OK   200  ${event.slug}  (${event.title})`);
      } else {
        failures += 1;
        console.error(`  FAIL ${res.status}  ${event.slug}  (${event.title})`);
      }
    } catch (err) {
      failures += 1;
      console.error(`  FAIL ERR  ${event.slug}  (${event.title}): ${err.message}`);
    }
  }

  if (failures > 0) {
    console.error(`\n${failures} event page(s) failed. /events/[slug] must return 200 for every event with a slug.`);
    process.exit(1);
  }

  console.log('\nAll event pages returned 200.');
}

main();
