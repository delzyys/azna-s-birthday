"use client";

import Image from "next/image";
import { useState } from "react";
import { CameraIcon } from "./icons";
import type { Photo } from "@/data/content";

type PhotoFrameProps = {
  photo: Photo;
  className?: string;
  priority?: boolean;
  showCaption?: boolean;
  sizes?: string;
};

export default function PhotoFrame({
  photo,
  className = "",
  priority = false,
  showCaption = true,
  sizes = "(min-width: 640px) 33vw, 45vw",
}: PhotoFrameProps) {
  const [errored, setErrored] = useState(false);
  const hasPhoto = Boolean(photo.src) && !errored;

  return (
    <div className={`frame ${hasPhoto ? "" : "frame--empty"} ${className}`}>
      <span className="frame__tape" aria-hidden="true" />
      <div className="frame__window">
        {hasPhoto ? (
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes={sizes}
            priority={priority}
            loading={priority ? undefined : "lazy"}
            className="frame__img"
            onError={() => setErrored(true)}
          />
        ) : (
          <>
            <CameraIcon className="frame__empty-icon" />
            <p>No photo yet — add one to public/photos</p>
          </>
        )}
      </div>
      {showCaption && photo.caption ? <p className="frame__caption">{photo.caption}</p> : null}
    </div>
  );
}
