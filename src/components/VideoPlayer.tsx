interface VideoPlayerProps {
  url: string;
}

export default function VideoPlayer({ url }: VideoPlayerProps) {
  return (
    <div className="w-full bg-slate-900 rounded-xl overflow-hidden shadow-lg aspect-[16/9] relative">
      {url ? (
        <iframe
          src={url}
          className="absolute top-0 left-0 w-full h-full border-0 bg-transparent"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer"
          title="Video tutorial"
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center text-slate-400">
          <p>Select a video to start watching</p>
        </div>
      )}
    </div>
  );
}
