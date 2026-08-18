import Link from "next/link";

const columns = [
  { title: "Shop", links: [["New In", "/shop?sort=newest"], ["Ankara", "/category/ankara"], ["Gowns", "/category/gowns"], ["Tops", "/category/tops"], ["Trousers", "/category/trousers"], ["Skirts", "/category/skirts"]] },
  { title: "Help", links: [["Contact", "/contact"], ["Size Guide", "/size-guide"]] },
];

export function Footer() {
  return (
    <footer className="bg-text-primary py-16 text-white lg:py-20">
      <div className="container-page grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Link href="/" className="display text-[30px]">AnkaraWears</Link>
          <p className="mt-4 max-w-sm text-sm leading-6 text-white/70">Contemporary ready-to-wear pieces shaped for everyday confidence.</p>
          <p className="mt-8 text-xs leading-5 text-white/50">Prototype catalog and imagery. Product availability and policies require business confirmation.</p>
        </div>
        {columns.map((column) => (
          <div key={column.title}>
            <h2 className="text-sm font-semibold">{column.title}</h2>
            <ul className="mt-4 space-y-3 text-sm text-white/70">
              {column.links.map(([label, href]) => <li key={label}><Link className="focus-ring hover:text-white" href={href}>{label}</Link></li>)}
            </ul>
          </div>
        ))}
      </div>
      <div className="container-page mt-16 border-t border-white/20 pt-6 text-xs text-white/50">© {new Date().getFullYear()} AnkaraWears. Frontend prototype.</div>
    </footer>
  );
}
