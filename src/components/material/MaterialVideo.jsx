import { getEmbedUrl } from "../../utils/getEmbedsUrl";

function MaterialVideo({ url, title }) {
  const embedUrl = getEmbedUrl(url);

  return (
    <div className="study-video">
      {embedUrl ? (
        <iframe
          src={embedUrl}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          loading="lazy"
        />
      ) : (
        <p>Video not available yet.</p>
      )}
    </div>
  );
}

export default MaterialVideo;
