import { Outlet } from 'react-router-dom';
import ProductHeader from '../components/ProductHeader';
import './MainLayout.css';

export default function MainLayout() {
  return (
    <div className="site-layout" dir="rtl">
      <ProductHeader />

      <main className="site-content">
        <Outlet />
      </main>
    </div>
  );
}
