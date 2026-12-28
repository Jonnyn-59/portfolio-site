import Image from "next/image";

type CoverProps = {
  src: string | null;
  title: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
};

function getInitials(title: string): string {
  const words = title
    .replace(/[—–|:].*$/, "")
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  if (words.length >= 2) {
    return words
      .slice(0, 2)
      .map((word) => word[0])
      .join("")
      .toUpperCase();
  }

  return (words[0] ?? "PR").slice(0, 2).toUpperCase();
}

export function Cover({
  src,
  title,
  priority = false,
  sizes = "(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw",
  className = "",
}: CoverProps) {
  return (
    <div
      className={`relative aspect-video overflow-hidden bg-[#0a1019] ${className}`}
    >
      {src ? (
        <Image
          src={src}
          alt={`Обложка кейса «${title}»`}
          width={1280}
          height={720}
          priority={priority}
          sizes={sizes}
          className="h-full w-full object-cover transition duration-500 ease-out group-hover:scale-[1.025]"
        />
      ) : (
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_70%_20%,rgba(88,166,255,0.3),transparent_52%),linear-gradient(135deg,#0d1117_0%,#12243c_55%,#0d1117_100%)]">
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-40 [background-image:linear-gradient(rgba(88,166,255,0.14)_1px,transparent_1px),linear-gradient(90deg,rgba(88,166,255,0.14)_1px,transparent_1px)] [background-size:36px_36px]"
          />
          <span className="relative font-mono text-5xl font-bold tracking-tight text-accent-soft">
            {getInitials(title)}
          </span>
        </div>
      )}
    </div>
  );
}
