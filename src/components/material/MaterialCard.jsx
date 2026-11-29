import { Link } from "react-router-dom";
import Reveal from "../Reveal";
import AssistantName from "./AssistantName";
import MaterialVideo from "./MaterialVideo";

function MaterialCard({ item, delay }) {
  const title = `Module ${item.number} - ${item.name}`;

  return (
    <Reveal as="article" className="material-card" delay={delay}>
      <MaterialVideo url={item.videoUrl} title={`Video ${title}`} />
      <h2 className="material-card-title">{title}</h2>
      <p className="material-card-description">{item.description || "Description coming soon."}</p>
      <p className="material-card-assistant">
        Assistant: <AssistantName assistant={item.assistant} />
      </p>
      <Link className="btn-study btn-study-outline" to={`/material/${item.id}`}>
        See more
      </Link>
    </Reveal>
  );
}

export default MaterialCard;
