type Video = {
  title: string;
  embedUrl: string; // e.g., https://www.youtube.com/embed/...
};

type Props = {
  videos: Video[];
};

export default function VideoGrid({ videos }: Props) {
  return (
    <div className="container-max">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {videos.map((v, i) => (
          <div
            key={i}
            className="w-full aspect-video overflow-hidden rounded-lg border border-black/10 bg-white shadow-sm"
          >
            <iframe
              className="w-full h-full"
              src={v.embedUrl}
              title={v.title}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        ))}
      </div>
    </div>
  );
}
