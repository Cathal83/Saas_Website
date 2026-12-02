const RowHeader = ({ title, subtitle = null, eyebrow = null }) => {
  return (
    <div className="next-title-row">
        <h2 className="next-title-row-title">{title}</h2>
        {eyebrow && <h3 className="next-title-row-eyebrow">{eyebrow}</h3>}
        {subtitle && <p className="next-title-row-subtitle">{subtitle}</p>}
    </div>
  );
}   

export default RowHeader;