import { Link, NavLink } from 'react-router-dom';
import './ProductHeader.css';

export default function ProductHeader() {
  return (
    <header className="product-header">
      <Link to="/dashboard" className="product-brand">
        <img
          src="/images/logo.png"
          alt=""
          className="product-logo"
          width="36"
          height="36"
        />
        جیب‌تو
      </Link>

      <nav className="product-nav" aria-label="منوی اصلی">
        <NavLink
          to="/dashboard"
          end
          className={({ isActive }) =>
            isActive ? 'product-link is-active' : 'product-link'
          }
        >
          داشبورد
        </NavLink>

        <NavLink
          to="/expenses"
          end
          className={({ isActive }) =>
            isActive ? 'product-link is-active' : 'product-link'
          }
        >
          لیست هزینه‌ها
        </NavLink>
      </nav>
    </header>
  );
}
