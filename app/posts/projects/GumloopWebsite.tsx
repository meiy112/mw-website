import { PostData } from "@/app/interfaces/Thread";

export const GumloopWebsite: PostData = {
  isPinned: false,
  date: "2025",
  title: "Gumloop (YC W24) Landing Page",
  typeOf: [],
  body: [
    <p key="body0">
      The 2025 Gumloop landing page.{" "}
      <span className="--text-dim">
        Fully animated with pure code and CSS, designed and coded at a company
        retreat in Napa &#40;good times&#41;.
      </span>
    </p>,
  ],
  anchor: "wayback/gumloop.com",
  link: "https://web.archive.org/web/20250905163554/https://www.gumloop.com/",
  media: {
    type: "video",
    src: "/images/Projects/gumloop/gumloop-website.webm",
    fallbackSrc: "/images/Projects/gumloop/gumloop-website.mp4",
    poster: "/images/Projects/gumloop/gumloop-website-poster.webp",
    width: 2378,
    height: 1684,
  },
};
