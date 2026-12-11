import { useState } from "react";
import CmsLayout from "../../components/admin/CmsLayout";
import GuideDrawer from "../../components/admin/help/GuideDrawer";
import MessageDrawer from "../../components/admin/help/MessageDrawer";
import { helpContact, helpFaq, helpGuides } from "../../data/cmsHelp";
import "../../components/admin/CmsPages.css";
import Icon from "../../components/admin/Icon";

function CmsHelp() {
  const [query, setQuery] = useState("");
  const [openFaq, setOpenFaq] = useState(0);
  const [guide, setGuide] = useState(null);
  const [messaging, setMessaging] = useState(false);

  const q = query.trim().toLowerCase();
  const guides = helpGuides.filter((g) => `${g.title} ${g.summary} ${g.steps.join(" ")}`.toLowerCase().includes(q));
  const faqs = helpFaq.filter((f) => `${f.q} ${f.a}`.toLowerCase().includes(q));

  return (
    <CmsLayout>
      <div>
        <h1>Help &amp; Support</h1>
        <p className="cms-muted">Guides, answers to common questions, and ways to reach the lab admin team.</p>
      </div>

      <input type="search" className="cms-input" placeholder="Search help topics…" aria-label="Search help topics" value={query} onChange={(e) => setQuery(e.target.value)} />

      <h2>Quick guides</h2>
      <div className="cms-guides">
        {guides.map((g) => (
          <article key={g.id} className="cms-card cms-guide">
            <span className="cms-guide-icon" aria-hidden="true"><Icon name={g.icon} /></span>
            <h3>{g.title}</h3>
            <p className="cms-muted">{g.summary}</p>
            <button type="button" className="cms-link-button" onClick={() => setGuide(g)}>Read guide <Icon name="arrow-right" /></button>
          </article>
        ))}
      </div>
      {guides.length === 0 && faqs.length === 0 && <p className="cms-empty">No help topics match “{query}”.</p>}

      {faqs.length > 0 && (
        <section className="cms-card cms-faq" aria-labelledby="faq-title">
          <h2 id="faq-title">Frequently asked questions</h2>
          {faqs.map((f, i) => (
            <div key={f.q} className="cms-faq-item">
              <button type="button" aria-expanded={openFaq === i} onClick={() => setOpenFaq(openFaq === i ? -1 : i)}>
                {f.q} <Icon name={openFaq === i ? "chevron-up" : "chevron-down"} />
              </button>
              {openFaq === i && <p className="cms-muted">{f.a}</p>}
            </div>
          ))}
        </section>
      )}

      <section className="cms-help-cta">
        <div>
          <h2>Still need help?</h2>
          <p>The lab admin team replies within one working day.</p>
          <p>Email: {helpContact.email}</p>
          <p>LINE: {helpContact.line}</p>
          <p>Office hours: {helpContact.hours}</p>
        </div>
        <button type="button" className="cms-button" onClick={() => setMessaging(true)}>Send a message</button>
      </section>

      {guide && <GuideDrawer guide={guide} onClose={() => setGuide(null)} />}
      {messaging && <MessageDrawer onClose={() => setMessaging(false)} />}
    </CmsLayout>
  );
}

export default CmsHelp;
