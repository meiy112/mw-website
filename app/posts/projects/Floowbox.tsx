import { PostData } from "@/app/interfaces/Thread";

export const Floowbox: PostData = {
  isPinned: false,
  date: "2025",
  title: "Floowbox",
  typeOf: ["Web App", "Hackathon"],
  body: [
    <p key="body0">
      A project that was cold-emailed to the founder of Gumloop &#40;YC
      W24&#41;. In exchange, I got a cool ass internship.
    </p>,
    <p key="body1">
      <span className="--text-dim">Check out the demo video </span>
      <a
        href="https://youtu.be/jbFq07nRdTk?si=_Z2ldG0AVJTaxirB"
        className="underline underline-offset-2 opacity-[0.65] transition-opacity hover:opacity-100 focus-visible:opacity-100"
      >
        here
      </a>
      <span className="--text-dim">.</span>
    </p>,
  ],
  image: "/images/Projects/floowbox/floowbox.webp",
  anchor: "devpost/floowbox",
  link: "https://devpost.com/software/floowbox?ref_content=user-portfolio&ref_feature=in_progress",
  imageHash:
    "|5T9IstR.RniM{%Mrsx]tk-poztRaeWVofV@WVkC?^ayDitR%MRjX8njRP.RRQMdo|s:RjpHs:V@IAoL%gX7Mxo2ofR%ofrYozyDRQR*t7VsR*tRspkWNFa0tRX7Vsozbu?vR*Mes:t7S1ozt7RjkqaKnPo}V@aLo}V@aK",
  imageWidth: 3729,
  imageHeight: 2349,
};
