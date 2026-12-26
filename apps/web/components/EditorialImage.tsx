import Image from "next/image";
import Link from "next/link";
import { type ArticleImage, type Locale, storyImages } from "@hlj/content";

/** Tones of the stored photographs by file, so a picture served by the newsroom API (which keeps no tone) still gets one. */
const toneBySrc = new Map(Object.values(storyImages).flatMap((i) => (i.tone ? [[i.src, i.tone] as const] : [])));

type Props = {
  image: ArticleImage;
  locale: Locale;
  /** CSS aspect ratio of the frame (e.g. "3 / 2"); omitted = the photograph's own proportions. */
  ratio?: string;
  /** The `sizes` attribute: how wide the frame is at each breakpoint. */
  sizes: string;
  /** Above the fold: load eagerly with high priority (LCP). */
  priority?: boolean;
  caption?: "full" | "credit" | "none";
  quality?: 75 | 88;
  className?: string;
  /** Makes the picture itself a link to the story (the credit stays a separate link). */
  href?: string;
};

/** Taller than wide by a clear margin: such pictures should be framed upright, not cropped to a band. */
export const isUpright = (image: ArticleImage) => image.height > image.width * 1.1;

const creditLine = (image: ArticleImage, locale: Locale) => `${locale === "pt" ? "Imagem" : "Image"}: ${image.credit} · ${image.license[locale]}`;

/**
 * An editorial photograph or historical work, responsive (AVIF/WebP) and framed on its focal point.
 * Every image shows its credit and licence, linked to the source where the licence can be verified.
 */
export function EditorialImage({ image, locale, ratio, sizes, priority = false, caption = "credit", quality = 75, className, href }: Props) {
  const position = image.focal ? `${image.focal.x}% ${image.focal.y}%` : "50% 50%";
  // The picture's own dominant colour sits behind it while it loads, so the frame never flashes grey.
  const tone = image.tone ?? toneBySrc.get(image.src);
  const frame = { aspectRatio: ratio ?? `${image.width} / ${image.height}`, ...(tone ? { backgroundColor: tone } : {}) };
  const picture = (
    <Image
      src={image.src}
      alt={href ? "" : image.alt[locale]}
      fill
      sizes={sizes}
      quality={quality}
      priority={priority}
      style={{ objectFit: "cover", objectPosition: position }}
    />
  );
  return (
    <figure className={`photo${className ? ` ${className}` : ""}`}>
      {href ? (
        <Link href={href} className="photo__frame" tabIndex={-1} aria-hidden="true" style={frame}>
          {picture}
        </Link>
      ) : (
        <div className="photo__frame" style={frame}>{picture}</div>
      )}
      {caption !== "none" ? (
        <figcaption className="photo__caption">
          {caption === "full" ? <span className="photo__text">{image.caption[locale]} </span> : null}
          <a className="photo__credit" href={image.sourceUrl} rel="noopener noreferrer license" target="_blank">{creditLine(image, locale)}</a>
        </figcaption>
      ) : null}
    </figure>
  );
}
