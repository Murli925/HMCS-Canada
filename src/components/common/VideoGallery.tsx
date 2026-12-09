export type VideoGalleryItem = {
  src: string;
  title: string;
  caption?: string;
  poster?: string;
  credit?: string;
  autoPlay?: boolean;
}

export function VideoGallery({
  items,
  columns = 3,
}: {
  items: VideoGalleryItem[];
  columns?: 1 | 2 | 3;
}) {
  const columnClasses = {
    1: 'grid-cols-1',
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 xl:grid-cols-3',
  }

  return (
    <div className={`grid gap-6 ${columnClasses[columns]}`}>
      {items.map((item) => (
        <figure key={item.src} className="overflow-hidden border border-[var(--color-border)] bg-white">
          <div className="relative aspect-video w-full overflow-hidden bg-black">
            <video
              src={item.src}
              //poster={item.poster}
              controls={!item.autoPlay}
              //autoPlay={item.autoPlay}
              muted={item.autoPlay}
              loop={item.autoPlay}
              preload="metadata"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>

          {<figcaption className="px-5 py-4">
            <h3 className="text-lg font-semibold text-[var(--color-foreground)]">
              {item.title}
            </h3>
            {item.caption ? (
              <p className="mt-2 text-sm leading-6 text-[var(--color-text)]">
                {item.caption}
              </p>
            ) : null}
            {item.credit ? (
              <p className="mt-2 text-sm text-[var(--color-text-muted)]">
                Video credit: {item.credit}
              </p>
            ) : null}
          </figcaption> }
        </figure>
      ))}
    </div>
  )
}
