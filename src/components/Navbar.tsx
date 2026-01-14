import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const { pathname } = useLocation();

  const isActive = (path: string) => pathname === path;

  const linkStyle = (active: boolean): React.CSSProperties => ({
    textDecoration: 'none',
    color: active ? '#111' : '#f3f3f3',
    background: active ? '#f5f0e6' : 'transparent', // warm highlight
    border: active ? '1px solid #e7dcc6' : '1px solid rgba(255,255,255,0.18)',
    padding: '8px 12px',
    borderRadius: 999,
    transition: 'all 150ms ease',
  });

  return (
    <nav
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        background: '#0b0b0c', // deep black
        borderBottom: '1px solid rgba(255,255,255,0.08)',
      }}
    >
      <div
        style={{
          maxWidth: 1100,
          margin: '0 auto',
          padding: '14px 16px',
          display: 'flex',
          gap: 12,
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
          <strong style={{ color: '#fff', letterSpacing: 0.3 }}>Hunter</strong>
          <span style={{ color: 'rgba(255,255,255,0.70)' }}>Personal Chef</span>
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <Link to="/" style={linkStyle(isActive('/'))}>
            Home
          </Link>
          <Link to="/about" style={linkStyle(isActive('/about'))}>
            About
          </Link>
          <Link to="/services" style={linkStyle(isActive('/services'))}>
            Services
          </Link>
          <Link to="/menus" style={linkStyle(isActive('/menus'))}>
            Menus
          </Link>
          <Link to="/reviews" style={linkStyle(isActive('/reviews'))}>
            Reviews
          </Link>
          <Link to="/gallery" style={linkStyle(isActive('/gallery'))}>
            Gallery
          </Link>
          <Link to="/contact" style={linkStyle(isActive('/contact'))}>
            Contact
          </Link>
          <Link to="/booking" style={linkStyle(isActive('/booking'))}>
            Book
          </Link>
        </div>
      </div>
    </nav>
  );
}
