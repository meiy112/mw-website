import type { PostData } from "@/app/interfaces/Thread";

export const AIChampionSessions: PostData = {
  isPinned: false,
  date: "2025",
  title: "AI Champions Event",
  typeOf: [],
  body: [
    <p key="body0">
      A landing page for an event co-hosted with Anthropic, Cursor,and Vercel.
    </p>,
    <p key="body1">
      <span className="--text-dim">
        {" "}
        Designed and coded in 2 days. When I say I like type 2 fun this is what
        I mean.
      </span>
    </p>,
  ],
  anchor: "gumloop.com/ai-champion-sessions",
  link: "https://www.gumloop.com/ai-champion-sessions",
  media: {
    type: "image",
    src: "/images/Projects/ai-champion-sessions/ai-champions.webp",
    blurhash: "LiQA1^I^Sks:JIkCoGe-EIWFohWB",
    width: 2372,
    height: 1640,
  },
};
