import type { PostMedia } from "@/app/interfaces/Thread";
import { motion } from "framer-motion";
import { Link, X } from "lucide-react";
import PostVideoPlayer from "./PostVideoPlayer";

const MediaModal = ({
  media,
  title,
  url,
  anchor,
  closeModal,
}: {
  media: PostMedia;
  title: string;
  url?: string;
  anchor?: string;
  closeModal: () => void;
}) => {
  return (
    <div className="fixed z-40 flex justify-center items-center inset-0">
      <div className="w-[60%]">
        <div className="relative flex flex-col gap-y-[1em] items-end">
          <motion.div
            className={`relative p-[0.5em] glass-container-2 rounded-[18px] ${
              media.type === "video" ? "w-full" : ""
            }`}
            layoutId={`post-media-${media.src}`}
          >
            <button
              type="button"
              aria-label="Close expanded media"
              className="absolute z-10 opacity-[0.4] right-[1em] top-[1em] bg-black rounded-[50%] cursor-pointer p-[0.2em]"
              onClick={closeModal}
            >
              <X size={20} />
            </button>
            {media.type === "video" ? (
              <PostVideoPlayer media={media} label={title} controls />
            ) : (
              <img className="rounded-[12px]" src={media.src} alt={title} />
            )}
          </motion.div>
          {url ? (
            <motion.div
              layoutId={`image-modal-link-${url}`}
              className="flex flex-row gap-x-[0.5vw]"
            >
              <Link size={24} className="opacity-[0.5]" />
              <a
                href={url}
                className="text-[1rem] --text-gradient-pink font-light"
              >
                {anchor}
              </a>
            </motion.div>
          ) : null}
        </div>
      </div>
    </div>
  );
};

export default MediaModal;
