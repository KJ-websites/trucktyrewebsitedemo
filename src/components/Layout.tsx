import { Outlet } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';

export function Layout() {
  return (
    <div className="min-h-[100dvh] flex flex-col p-4 md:p-6 space-y-4 font-sans selection:bg-accent-orange/30 selection:text-accent-orange">
      <Navbar />
      <main className="flex-1 flex flex-col">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
