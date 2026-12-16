import type { APIRoute } from "astro";

const body = `# RouteRock

> RouteRock is construction hauling software in early access for dump-truck fleets in all 50 states. It was built inside a working dump-truck company. It is nationwide software. There is no public office and no phone number. Support is email only.

RouteRock runs on iPhone and Android during early access. It is not a public App Store or Google Play release. Prices are published per registered truck per month. There are no published ratings, rankings, or customer counts. The only call to action is Book a demo: https://routerockhub.com/contact.html#demo

## Available now

- Driver time tracking. Clock in and out with auto-captured times. Drivers cannot edit them.
- Digital load tickets. Photograph or pick a dump ticket or scale ticket while on shift.
- Submitted tickets and ticket history. The company and the driver can open photos full screen.
- Missing-ticket alerts after the threshold.
- GPS while clocked in, on Core. Location runs only during the shift and stops at clock-out.
- Offline queue for clock events and GPS points. Ticket photos are not queued offline.
- Company visibility for office admins and dispatchers.
- Company portal for trucks and sub-haulers at https://app.routerockhub.com
- Office admin access and password reset at portal sign-in.
- Logged support sessions.

## Beta

On for a small group of early-access fleets in the web portal, or still in testing.

- Dispatch board and sub-hauler dispatch. Nothing is texted or emailed. Arrival times are not included.
- OCR ticket reading. Reads fields from an uploaded ticket photo. Part of Pro. Pro is not sold yet.
- Invoicing from approved tickets, with a fuel surcharge stored on each invoice.
- Driver payroll with pay periods, limited to the company account and office admins.
- Customer totals, a ticket-to-invoice tie-out, and an hours-to-pay tie-out.

## On the roadmap

No launch date is listed.

- Automatic yard clock-in, an offline ticket photo queue, a missed-ticket photo for a finished shift, weekly hours without clocking in, a check-in after 10 hours on the clock, password reset in the app, and a sub-hauler dispatch inbox.
- Live fleet map and live status on active hauls. Arrival times are not included.
- Geofencing and route history.
- Accounts receivable, driver settlements, and QuickBooks-style export.
- Fleet profit and operations reporting.
- A notification center beyond missing-ticket alerts.

## Pricing

US dollars, per registered truck per month. https://routerockhub.com/pricing.html

- Free. $0. 1 truck and 1 driver. No GPS.
- Core. $15 per truck per month, or $12 per truck per month billed annually. Unlimited users. No truck minimum.
- Pro. $25 per truck per month, or $20 per truck per month billed annually. Pro is Coming soon and is not sold.
- Fleet. 26 or more trucks, priced by quote.
- No setup fee. No contract. Annual billing is 20% off.
- Founding offer. The first 10 fleets on a paid plan get 25% off Core for 12 months, locked for 24 months. On monthly billing, Core is $11.25 per truck per month. It does not stack with the annual discount. https://routerockhub.com/founding-fleet.html

RouteRock is not an ELD and needs no in-cab hardware.

## Demo and support

Book a demo emails demo@routerockhub.com. The form is on https://routerockhub.com/contact.html and posts to FormSubmit. A confirmation page is https://routerockhub.com/demo-sent.html

Support: support@routerockhub.com. Monday–Friday, 7:00 AM–4:00 PM Eastern Time. We respond within 24 hours. https://routerockhub.com/support.html

## Pages

- https://routerockhub.com/
- https://routerockhub.com/features.html
- https://routerockhub.com/time-clock.html
- https://routerockhub.com/digital-load-tickets.html
- https://routerockhub.com/driver-app.html
- https://routerockhub.com/dispatch.html
- https://routerockhub.com/invoicing.html
- https://routerockhub.com/ocr-ticket-reading.html
- https://routerockhub.com/how-it-works.html
- https://routerockhub.com/construction-hauling-software.html
- https://routerockhub.com/pricing.html
- https://routerockhub.com/founding-fleet.html
- https://routerockhub.com/about.html
- https://routerockhub.com/faq.html
- https://routerockhub.com/contact.html
- https://routerockhub.com/gallery.html
- https://routerockhub.com/photo-credits.html
- https://routerockhub.com/charlotte-nc.html
- https://routerockhub.com/articles/
- https://routerockhub.com/articles/how-to-stop-losing-dump-truck-tickets.html
- https://routerockhub.com/articles/paper-tickets-vs-digital-ticketing.html
- https://routerockhub.com/articles/how-to-settle-driver-hour-disputes.html
- https://routerockhub.com/articles/tickets-when-the-job-site-has-no-signal.html
- https://routerockhub.com/support.html
- https://routerockhub.com/privacy.html
- https://routerockhub.com/terms.html
- https://routerockhub.com/delete-account.html
`;

export const GET = () =>
  new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
