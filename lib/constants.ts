export type Event = {
  title: string;
  image: string; // path under /images (public folder)
  date: string; // ISO date string
  location: string;
  slug: string;
  time: string;
};

export const events: Event[] = [
  {
    title: "Next.js Conf",
    image: "/images/event-full.png",
    date: "2026-03-10",
    location: "Amsterdam, Netherlands & Online",
    slug: "nextjs-conf-2026",
    time: "09:00 AM",
  },
  {
    title: "React Summit",
    image: "/images/event1.png",
    date: "2026-05-22T08:30:00Z",
    location: "Amsterdam, Netherlands",
    slug: "react-summit-2026",
    time: "08:30 AM",
  },
  {
    title: "JSConf US",
    image: "/images/event2.png",
    date: "2026-06-14",
    location: "San Diego, CA, USA",
    slug: "jsconf-us-2026",
    time: "09:00 AM",
  },
  {
    title: "ETHDenver",
    image: "/images/event3.png",
    date: "2026-02-15T10:00:00Z",
    location: "Denver, CO, USA",
    slug: "ethdenver-2026",
    time: "10:00 AM",
  },
  {
    title: "PyCon US",
    image: "/images/event4.png",
    date: "2026-04-27",
    location: "Chicago, IL, USA",
    slug: "pycon-us-2026",
    time: "09:00 AM",
  },
  {
    title: "HackMIT",
    image: "/images/event5.png",
    date: "2026-09-12T12:00:00Z",
    location: "Cambridge, MA, USA",
    slug: "hackmit-2026",
    time: "12:00 PM",
  },
  {
    title: "Node Summit",
    image: "/images/event6.png",
    date: "2026-07-09",
    location: "London, UK",
    slug: "node-summit-2026",
    time: "09:00 AM",
  },
];
