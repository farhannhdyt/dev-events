export type EventItem = {
  image: string;
  title: string;
  slug: string;
  location: string;
  date: string;
  time: string;
};

export const events: EventItem[] = [
  {
    title: "React Summit 2025",
    image: "/images/event1.png",
    slug: "react-summit-2025",
    location: "Amsterdam, Netherlands",
    date: "2025-06-15",
    time: "09:00 - 18:00",
  },
  {
    title: "Google I/O Extended",
    image: "/images/event2.png",
    slug: "google-io-extended",
    location: "Mountain View, CA, USA",
    date: "2025-05-10",
    time: "10:00 - 17:00",
  },
  {
    title: "JSConf Asia",
    image: "/images/event3.png",
    slug: "jsconf-asia",
    location: "Singapore",
    date: "2025-08-25",
    time: "08:30 - 18:30",
  },
  {
    title: "Hack the North",
    image: "/images/event4.png",
    slug: "hack-the-north",
    location: "Waterloo, Canada",
    date: "2025-09-12",
    time: "18:00 - 18:00+1",
  },
  {
    title: "PyCon US",
    image: "/images/event5.png",
    slug: "pycon-us-2025",
    location: "Pittsburgh, PA, USA",
    date: "2025-04-18",
    time: "09:00 - 17:30",
  },
  {
    title: "NodeConf EU",
    image: "/images/event6.png",
    slug: "nodeconf-eu",
    location: "Kilkenny, Ireland",
    date: "2025-07-19",
    time: "10:00 - 18:00",
  },
  {
    title: "Open Source Summit",
    image: "/images/event-full.png",
    slug: "open-source-summit",
    location: "Tokyo, Japan",
    date: "2025-11-07",
    time: "09:00 - 19:00",
  },
];
