export const events = [
 
    {
    title: "APPNA NC Holiday Dinner",
    date: "Saturday, December 26, 2026",
    href: "/upcoming_events/holiday_dinner",
    location: " Terrace Downtown Raleigh - 225 S Wilmington St, 2nd Floor, Raleigh, NC 27601",
    image: "/future_events/holiday_dinner.png",
    images: [
      { src: "/future_events/holiday_dinner.png", alt: "APPNA NC Holiday Dinner flyer" },
    ],
    description: "A festive evening celebration with families and community members, promoting unity, cultural connection, and shared values.",
    featured: true,
  },
  {
    title: "Winter GTG",
    date: "soon...",
    href: "/upcoming_events/winter_gtg",
    location: "North Carolina",
    image: "/future_events/winter.png",
    description: "An elegant winter evening focused on professional networking, reflection on the year’s achievements, and future planning.",
    featured: false,
  },
];

export const featuredEvent = events.find((event) => event.featured);
