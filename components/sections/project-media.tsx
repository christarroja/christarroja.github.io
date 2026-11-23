"use client";

import { XIcon } from "lucide-react";
import {
  MorphingDialog,
  MorphingDialogTrigger,
  MorphingDialogContent,
  MorphingDialogClose,
  MorphingDialogContainer,
  MorphingDialogImage,
} from "@/components/ui/morphing-dialog";

const DIALOG_TRANSITION = {
  type: "spring",
  bounce: 0,
  duration: 0.3,
} as const;

function ProjectDialogClose() {
  return (
    <MorphingDialogClose
      className="fixed top-6 right-6 h-fit w-fit rounded-full bg-white p-1"
      variants={{
        initial: { opacity: 0 },
        animate: {
          opacity: 1,
          transition: { delay: 0.3, duration: 0.1 },
        },
        exit: { opacity: 0, transition: { duration: 0 } },
      }}
    >
      <XIcon className="h-5 w-5 text-zinc-500" />
    </MorphingDialogClose>
  );
}

type ProjectVideoProps = {
  src: string;
};

export function ProjectVideo({ src }: ProjectVideoProps) {
  return (
    <MorphingDialog transition={DIALOG_TRANSITION}>
      <MorphingDialogTrigger>
        <video
          src={src}
          autoPlay
          loop
          muted
          className="aspect-video w-full cursor-zoom-in rounded-xl"
        />
      </MorphingDialogTrigger>
      <MorphingDialogContainer>
        <MorphingDialogContent className="relative aspect-video rounded-2xl bg-zinc-50 p-1 ring-1 ring-zinc-200/50 ring-inset dark:bg-zinc-950 dark:ring-zinc-800/50">
          <video
            src={src}
            autoPlay
            loop
            muted
            className="aspect-video h-[50vh] w-full rounded-xl md:h-[70vh]"
          />
        </MorphingDialogContent>
        <ProjectDialogClose />
      </MorphingDialogContainer>
    </MorphingDialog>
  );
}

type ProjectImageProps = {
  src: string;
  alt: string;
};

export function ProjectImage({ src, alt }: ProjectImageProps) {
  return (
    <MorphingDialog transition={DIALOG_TRANSITION}>
      <MorphingDialogTrigger>
        <MorphingDialogImage
          src={src}
          alt={alt}
          className="aspect-video w-full cursor-zoom-in rounded-xl object-cover"
        />
      </MorphingDialogTrigger>
      <MorphingDialogContainer>
        <MorphingDialogContent className="relative aspect-video rounded-2xl bg-zinc-50 p-1 ring-1 ring-zinc-200/50 ring-inset dark:bg-zinc-950 dark:ring-zinc-800/50">
          <MorphingDialogImage
            src={src}
            alt={alt}
            className="aspect-video h-[50vh] w-full rounded-xl object-cover md:h-[70vh]"
          />
        </MorphingDialogContent>
        <ProjectDialogClose />
      </MorphingDialogContainer>
    </MorphingDialog>
  );
}
