import Image from "next/image";

interface BlogCoverImageProps {
  src?: string;
  alt: string;
  title: string;
  tag?: string;
  aspectClassName?: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
}

export function BlogCoverImage({
  src,
  alt,
  title,
  tag,
  aspectClassName = "aspect-[16/9]",
  sizes = "(max-width: 768px) 100vw, 720px",
  priority = false,
  className = "",
}: BlogCoverImageProps) {
  return (
    <div
      className={`relative w-full overflow-hidden rounded-[20px] border border-line bg-mist ${aspectClassName} ${className}`}
    >
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
        />
      ) : (
        <div className="flex h-full w-full flex-col justify-between bg-cobalt p-6 text-white transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]">
          <div className="flex items-center justify-between gap-3">
            {tag && (
              <span className="inline-flex items-center rounded-full bg-ink/80 px-3 py-1 text-[12px] font-semibold tracking-wider text-signal-yellow uppercase">
                {tag}
              </span>
            )}
            <span
              aria-hidden="true"
              className="h-2.5 w-2.5 rounded-full bg-signal-yellow"
            />
          </div>
          <p className="m-0 line-clamp-2 text-[22px] font-extrabold leading-[1.15] tracking-[-0.03em] text-white sm:text-[28px]">
            {title}
          </p>
        </div>
      )}
    </div>
  );
}
