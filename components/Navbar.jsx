import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="navbar">
      <Link href="/" className="navbar-logo">
        PDF Slice
      </Link>
      <div className="navbar-links">
        <Link href="/app">Get Started</Link>
      </div>
    </nav>
  );
}
