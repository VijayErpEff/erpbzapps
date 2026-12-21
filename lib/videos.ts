/* Stock video from Mixkit (free licence, commercial use, no attribution required; credited
   on /credits anyway). Clips show the kinds of businesses and work involved, never our staff,
   offices or clients. Encoded silent, ~8s loops, with a poster frame. */
export type Video = { src: string; poster: string; title: string; source: string };

const mixkit = (slug: string) => `https://mixkit.co/free-stock-video/${slug}/`;

export const VIDEOS = {
  conveyor: { src: "/video/conveyor.mp4", poster: "/video/conveyor.jpg", title: "Parcels on a conveyor belt", source: mixkit("parcels-on-a-conveyor-belt-20770") },
  financeDesk: { src: "/video/finance-desk.mp4", poster: "/video/finance-desk.jpg", title: "Accountant working at her desk with a calculator", source: mixkit("accountant-working-at-her-desk-with-a-calculator-47415") },
  laptops: { src: "/video/laptops.mp4", poster: "/video/laptops.jpg", title: "People working on laptops", source: mixkit("people-working-on-laptops-42620") },
  review: { src: "/video/review.mp4", poster: "/video/review.jpg", title: "Office workers' hands typing on their devices", source: mixkit("office-workers-hands-typing-on-their-devices-4835") },
  bottling: { src: "/video/bottling.mp4", poster: "/video/bottling.jpg", title: "Production of sodas in a factory", source: mixkit("production-of-sodas-in-a-factory-34612") },
  forklift: { src: "/video/forklift.mp4", poster: "/video/forklift.jpg", title: "A worker driving through the warehouse", source: mixkit("a-worker-driving-through-the-warehouse-24127") },
} satisfies Record<string, Video>;
