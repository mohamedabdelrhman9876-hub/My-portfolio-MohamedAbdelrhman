export default function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="section-heading">
      <p className="small-title">{eyebrow}</p>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}
