import { PostData } from "@/app/interfaces/Thread";

export const Pictoloom: PostData = {
  isPinned: false,
  date: "2025",
  title: "Pictoloom",
  typeOf: ["Game", "Hackathon"],
  body: [
    <p key="body0">
      A daily telephone-pictionary game, powered by Reddit&apos;s community.{" "}
      <span className="--text-dim">I had fun drawing the banana :&#41;</span>
    </p>,
    <p key="body2">
      <span className="--text-dim">Check out the demo video </span>
      <a
        href="https://youtu.be/sxvr39fL4eU?si=oPevAfABjMZEaKDO"
        className="underline underline-offset-2 opacity-[0.65] transition-opacity hover:opacity-100 focus-visible:opacity-100"
      >
        here
      </a>
      <span className="--text-dim">.</span>
    </p>,
  ],
  image: "/images/Projects/pictoloom/pictoloom-cover.webp",
  anchor: "devpost/pictoloom",
  link: "https://devpost.com/software/pictoloom",
  imageHash:
    "|LGb$Z}$v_WHJFxmEExVIynG5ef{xSrw+@Ng$Kjv$?WYt6NhJEt1N4s*kAounR$d$Kr?bqS5ShV|nDjJI^OXbGjIxlWZosXlnUi+r]WYShjIW:s8Rjs*tdj=Vzn$kRR.WEj]jJn+oaW;jIaQnSbEteR:R-ayV{oskRk8j0",
  imageWidth: 3108,
  imageHeight: 2056,
};
