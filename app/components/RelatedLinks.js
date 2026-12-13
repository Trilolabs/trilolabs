export default function RelatedLinks({ title, links }) {
  if (!links?.length) return null;

  return (
    <nav className="related" aria-label={title}>
      <h2 className="related__title">{title}</h2>
      <ul>
        {links.map((link) => (
          <li key={link.href}>
            <a href={link.href}>{link.label}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
