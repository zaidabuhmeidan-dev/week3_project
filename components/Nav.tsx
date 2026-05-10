import Link from 'next/link';

export default function Nav() {
  return (
    <nav
      style={{
        display: 'flex',
        gap: '20px',
        justifyContent: 'center',
        padding: '20px',
        background: '#111',
      }}
    >
      <Link href="/" style={{ color: 'white', textDecoration: 'none' }}>
        Home
      </Link>

      <Link href="/contact" style={{ color: 'white', textDecoration: 'none' }}>
        Contact
      </Link>
    </nav>
  );
}