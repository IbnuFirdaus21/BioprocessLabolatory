import { getEmbedUrl } from "../../utils/getEmbedsUrl";

function VideoPanel({ link, onLinkChange, savedUrl, error }) {
  const embedUrl = getEmbedUrl(savedUrl);

  return (
    <div className="cms-box">
      <label className="cms-label" htmlFor="cms-youtube">YouTube link</label>
      <input id="cms-youtube" className="cms-input" value={link} onChange={(e) => onLinkChange(e.target.value)} />
      {error && <p className="cms-error" role="alert">{error}</p>}
      <p className="cms-muted">Students watch it as an embedded video. Press “Change link” to save.</p>
      {embedUrl && (
        <iframe className="cms-video" src={embedUrl} title="Student view preview" allowFullScreen />
      )}
    </div>
  );
}

export default VideoPanel;
