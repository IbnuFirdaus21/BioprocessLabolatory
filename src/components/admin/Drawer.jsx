// Panel samping kanan. Memakai <dialog> bawaan agar fokus dan tombol Esc tertangani.
import { useEffect, useRef } from "react";
import Icon from "./Icon";

function Drawer({ title, subtitle, onClose, footer, children }) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  return (
    <dialog
      ref={ref}
      className="cms-drawer"
      aria-label={title}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
    >
      <div className="cms-drawer-head">
        <div>
          <h2>{title}</h2>
          <p className="cms-muted">{subtitle}</p>
        </div>
        <button type="button" className="cms-close" aria-label="Close" onClick={onClose}><Icon name="x-lg" /></button>
      </div>
      <div className="cms-drawer-body">{children}</div>
      <div className="cms-drawer-foot">{footer}</div>
    </dialog>
  );
}

export default Drawer;
