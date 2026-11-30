import AssistantName from "./AssistantName";

function AssistantSidebar({ assistant, fileUrl }) {
  return (
    <>
      <aside className="study-panel study-sidebar">
        <p className="study-muted">Your assistant</p>
        <p className="study-assistant-name">
          <AssistantName assistant={assistant} />
        </p>
      </aside>

      {fileUrl && (
        <aside className="study-panel study-sidebar">
          <p className="study-muted">Material file</p>
          <a className="btn-study" href={fileUrl}>
            Download material PDF
          </a>
        </aside>
      )}
    </>
  );
}

export default AssistantSidebar;
