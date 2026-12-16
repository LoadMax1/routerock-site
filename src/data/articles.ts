export type ArticleSection = { id: string; heading: string; paragraphs: string[] };

export type Article = {
  slug: string;
  title: string;
  description: string;
  h1: string;
  kicker: string;
  date: string;
  lede: string;
  sections: ArticleSection[];
  related: { href: string; label: string }[];
};

const relatedBase = [
  { href: "/articles/how-to-stop-losing-dump-truck-tickets.html", label: "How to stop losing dump truck tickets" },
  { href: "/articles/paper-tickets-vs-digital-ticketing.html", label: "Paper tickets vs digital ticketing for dump trucks" },
  { href: "/articles/how-to-settle-driver-hour-disputes.html", label: "How to settle driver hour disputes" },
  { href: "/articles/tickets-when-the-job-site-has-no-signal.html", label: "Running tickets when the job site has no signal" },
  { href: "/construction-hauling-software.html", label: "Construction hauling software" },
];

function relatedExcept(slug: string) {
  return relatedBase.filter((item) => !item.href.endsWith(slug + ".html"));
}

export const articles: Article[] = [
  {
    slug: "how-to-stop-losing-dump-truck-tickets",
    title: "How to stop losing dump truck tickets | RouteRock",
    description:
      "Paper dump tickets get lost, wet, or hard to read. A photo, a submitted list, and missing-ticket alerts keep the haul on record.",
    h1: "How to stop losing dump truck tickets",
    kicker: "Dump tickets",
    date: "2026-10-22",
    lede: "A dump ticket that never returns to the office leaves the haul without a record.",
    sections: [
      {
        id: "where-do-paper-dump-tickets-go",
        heading: "Where do paper dump tickets go?",
        paragraphs: [
          "They sit in a cupholder, a door pocket, or on the dash. Rain makes them wet. A damaged slip is hard to read. Once it is gone, the haul has no verifiable record.",
          'The photo path is on the <a href="/features.html">dump truck ticketing app</a> page.',
        ],
      },
      {
        id: "what-does-a-photo-change",
        heading: "What does a photo change?",
        paragraphs: [
          "The driver photographs the scale ticket and can open it full screen. Submitted tickets stay in a list, and missing-ticket alerts flag a haul that still needs a photo. The company can see the photo.",
          'The same steps are on <a href="/how-it-works.html">haul ticket tracking</a>.',
        ],
      },
      {
        id: "what-about-the-pile-at-month-end",
        heading: "What about the pile at month end?",
        paragraphs: [
          "Reconciling missing tickets at month end is the same gap, deferred. The submitted list and the missing-ticket alerts show which hauls still need a photo. Invoicing and a ticket-to-invoice tie-out are in beta with a small group of early-access fleets. Accounts receivable is on the roadmap.",
        ],
      },
    ],
    related: relatedExcept("how-to-stop-losing-dump-truck-tickets"),
  },
  {
    slug: "paper-tickets-vs-digital-ticketing",
    title: "Paper tickets vs digital dump truck ticketing | RouteRock",
    description:
      "Paper dump tickets get lost, wet, or damaged and do not record a clock-in. Digital here means a photo plus a clock time the driver cannot edit.",
    h1: "Paper tickets vs digital ticketing for dump trucks",
    kicker: "Paper or photo",
    date: "2026-10-22",
    lede: "The difference is what is still there when the truck gets back.",
    sections: [
      {
        id: "what-goes-wrong-with-a-paper-ticket",
        heading: "What goes wrong with a paper ticket?",
        paragraphs: [
          "A paper ticket gets lost, wet, or damaged. It does not record when the driver clocked in. At month end, teams still hunt for missing paper slips.",
        ],
      },
      {
        id: "what-is-a-digital-ticket-in-routerock",
        heading: "What is a digital ticket in RouteRock?",
        paragraphs: [
          "The driver photographs the ticket and can open it full screen. Clock-in and clock-out times fill in on their own, and drivers cannot edit them. Submitted tickets stay in a list, and missing-ticket alerts flag a haul that still needs a photo.",
          'See it on the <a href="/digital-load-tickets.html">digital load tickets</a> page.',
        ],
      },
      {
        id: "does-digital-ticketing-mean-dispatch",
        heading: "Does digital ticketing mean dispatch?",
        paragraphs: [
          "Not for every fleet yet. A dispatch board, invoicing, and driver payroll are in beta with a small group of early-access fleets. A live fleet map, accounts receivable, settlements, and operations reporting are on the roadmap. Arrival times are not included.",
          'Plans and per-truck prices are on <a href="/pricing.html">RouteRock pricing</a>.',
        ],
      },
    ],
    related: relatedExcept("paper-tickets-vs-digital-ticketing"),
  },
  {
    slug: "how-to-settle-driver-hour-disputes",
    title: "How to settle dump truck driver hour disputes | RouteRock",
    description:
      "Clock-in and clock-out times fill in on their own. Drivers cannot edit them. The company sees the clock, the ticket photo, and location while clocked in.",
    h1: "How to settle driver hour disputes",
    kicker: "Driver hours",
    date: "2026-10-22",
    lede: "Hour disputes often start when clock-in was never recorded as a locked time.",
    sections: [
      {
        id: "why-do-driver-hours-get-argued",
        heading: "Why do driver hours get argued?",
        paragraphs: [
          "A handwritten time and a recalled start time often do not match. There is no locked clock-in that both sides can use.",
        ],
      },
      {
        id: "what-does-the-app-record",
        heading: "What does the app record?",
        paragraphs: [
          "Clock-in and clock-out times fill in on their own. Drivers cannot change them. The company can see those clock times, the ticket photo, and GPS collected only while the driver was clocked in.",
          'The clock steps are on <a href="/time-clock.html">the time clock</a>.',
        ],
      },
      {
        id: "is-that-a-dispatch-board",
        heading: "Is that a dispatch board?",
        paragraphs: [
          "A dispatch board is in beta with a small group of early-access fleets. A live fleet map and live status on active hauls are on the roadmap. Arrival times are not included. Today the company sees the clock, the ticket photo, and location from while the driver was clocked in.",
        ],
      },
    ],
    related: relatedExcept("how-to-settle-driver-hour-disputes"),
  },
  {
    slug: "tickets-when-the-job-site-has-no-signal",
    title: "Running tickets when the job site has no signal | RouteRock",
    description:
      "Pits and haul roads often have little or no cellular coverage. Clock events and GPS points wait on the phone and send later. Ticket photos are not queued.",
    h1: "Running tickets when the job site has no signal",
    kicker: "No signal",
    date: "2026-10-22",
    lede: "Pits and haul roads often have little or no cellular coverage.",
    sections: [
      {
        id: "what-happens-when-the-pit-has-no-signal",
        heading: "What happens when the pit has no signal?",
        paragraphs: [
          "Pits and haul roads often have little or no cellular coverage. Clock events and GPS points stay in an offline queue on the phone and send when a connection is available.",
          'That queue is described on the <a href="/driver-app.html">driver app</a> page.',
        ],
      },
      {
        id: "does-the-ticket-photo-wait-offline-too",
        heading: "Does the ticket photo wait offline too?",
        paragraphs: [
          "No. The offline queue is for clock events and GPS points. It does not hold ticket photos.",
        ],
      },
      {
        id: "does-gps-keep-running-with-no-signal",
        heading: "Does GPS keep running with no signal?",
        paragraphs: [
          "GPS runs only while the driver is clocked in, in the foreground and in the background. Those GPS points can wait in the offline queue. A live fleet map is on the roadmap. It is not how the app shows location today.",
        ],
      },
    ],
    related: relatedExcept("tickets-when-the-job-site-has-no-signal"),
  },
];
