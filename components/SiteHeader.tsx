import Link from "next/link";

const NAV = [
  { href: "/learn/operations", label: "Operations" },
  { href: "/learn/finance", label: "Finance" },
  { href: "/learn/cases", label: "Cases" },
  { href: "/lab", label: "Flow lab" },
  { href: "/tutor", label: "Tutor" },
  { href: "/account", label: "Account" },
  { href: "/enroll", label: "Enroll" },
] as const;

export function SiteHeader() {
  return (
    <header className="site-header">
      <a className="skip" href="#content">
        Skip to content
      </a>
      <div className="header-bar">
        <Link href="/" className="wordmark">
          <span className="mark" aria-hidden="true" />
          <span>
            <strong>HealthFlow</strong>
            <small>Academy Perú</small>
          </span>
        </Link>
        <nav aria-label="Primary">
          <ul>
            {NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
