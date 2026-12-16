// A YouTube video in the site's frame. Loads only when someone scrolls to it; no cookies until they press play.
export function Video({ id, title }: { id: string; title: string }) {
  return (
    <div className="sticker rounded-[6px] bg-surface-2 overflow-hidden aspect-video w-full max-w-[960px] mx-auto">
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${id}?rel=0`}
        title={title}
        loading="lazy"
        allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
        className="w-full h-full"
      />
    </div>
  );
}
