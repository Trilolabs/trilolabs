export default function Crumbs({ items, className = "crumbs wrap" }) {
  return (
    <nav className={className} aria-label="Breadcrumb">
      <ol>
        {items.map((item, index) => {
          const last = index === items.length - 1;
          return (
            <li key={item.path}>
              {last ? (
                <span aria-current="page">{item.name}</span>
              ) : (
                <a href={item.path}>{item.name}</a>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
