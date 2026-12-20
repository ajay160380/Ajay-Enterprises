"use client";

import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

export default function GalleryLightbox({
  open,
  close,
  index,
  slides,
}: {
  open: boolean;
  close: () => void;
  index: number;
  slides: { src: string; alt: string }[];
}) {
  return <Lightbox open={open} close={close} index={index} slides={slides} />;
}
