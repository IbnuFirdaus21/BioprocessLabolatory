// Ikon Bootstrap Icons. Pakai: <Icon name="eye" /> (nama sama dengan di icons.getbootstrap.com)
function Icon({ name, className = "" }) {
  return <i className={`bi bi-${name} cms-bi ${className}`.trim()} aria-hidden="true" />;
}

export default Icon;
