import Drawer from "../Drawer";

function GuideDrawer({ guide, onClose }) {
  return (
    <Drawer
      title={guide.title}
      subtitle={guide.summary}
      onClose={onClose}
      footer={<><span className="cms-spacer" /><button type="button" className="cms-button is-primary" onClick={onClose}>Close</button></>}
    >
      <ol className="cms-steps">
        {guide.steps.map((step) => <li key={step}>{step}</li>)}
      </ol>
    </Drawer>
  );
}

export default GuideDrawer;
