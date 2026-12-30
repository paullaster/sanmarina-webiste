/** One or two sentences per answer. Visitors skim. */
export const faqGroups = [
  {
    id: "buying",
    title: "Cost & sizing",
    items: [
      {
        question: "How much does solar cost?",
        answer:
          "It depends on your loads, battery size and roof. Send us your monthly bill and we'll quote for your site.",
      },
      {
        question: "What size system do I need?",
        answer:
          "Your bill, daytime use and what must stay on during an outage decide it. We assess before we recommend.",
      },
      {
        question: "5 kW or 10 kW?",
        answer:
          "5 kW suits many medium homes. 10 kW suits large homes, home offices and heavy appliances.",
      },
      {
        question: "What mistakes should I avoid?",
        answer:
          "Buying by panel count, undersizing the battery, skipping protection and earthing, and choosing an installer who won't support you.",
      },
    ],
  },
  {
    id: "solar",
    title: "Solar & batteries",
    items: [
      {
        question: "Will I still need the grid?",
        answer:
          "Grid-tied and hybrid systems work with it. Off-grid systems run without it when storage is sized correctly.",
      },
      {
        question: "How big should my battery be?",
        answer:
          "List what must run in an outage and for how many hours. We size the battery from that.",
      },
      {
        question: "Is solar worth it for a business?",
        answer:
          "Most where you use a lot of power in the daytime. A battery adds value when outages cost you sales or output.",
      },
      {
        question: "How long does a system last?",
        answer:
          "Panels are built for decades. Inverters and batteries wear sooner and may need replacing.",
      },
    ],
  },
  {
    id: "water",
    title: "Water",
    items: [
      {
        question: "Solar water heater or heat pump?",
        answer:
          "We supply both. Roof space and how much hot water you use decide which fits.",
      },
      {
        question: "Can solar pump water?",
        answer:
          "Yes. We size the system to your borehole, water demand and pumping head.",
      },
    ],
  },
  {
    id: "electrical",
    title: "Electrical & maintenance",
    items: [
      {
        question: "Can you work on an existing installation?",
        answer: "Yes. We inspect, test, fix faults and upgrade where needed.",
      },
      {
        question: "Why do earthing and surge protection matter?",
        answer:
          "They give fault current a safe path and limit damage from surges and lightning.",
      },
      {
        question: "Do you maintain systems after installation?",
        answer: "Yes: inspections, preventive maintenance and repairs.",
      },
    ],
  },
  {
    id: "working-with-us",
    title: "Working with us",
    items: [
      {
        question: "Where do you work?",
        answer: "We're based in Kisumu and take on projects across Kenya.",
      },
      {
        question: "How do I get a quote?",
        answer:
          "WhatsApp, call or use our form. Tell us your location and monthly bill.",
      },
    ],
  },
] as const;

export const faqItems = faqGroups.flatMap((group) => [...group.items]);
