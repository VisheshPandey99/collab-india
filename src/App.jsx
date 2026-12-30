import React from 'react';
import { Routes, Route, Navigate, Outlet } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import MetaPixelTracker from './components/MetaPixelTracker';
import HomePage from './pages/HomePage';
import TaskCommunityPage from './pages/TaskCommunityPage';
import FreeProductsPage from './pages/FreeProductsPage';

function CorporateLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-[#f6f7ff] text-slate-900 dark:bg-[#060919] dark:text-white transition-colors duration-300">
      <Navbar variant="corporate" />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer variant="corporate" />
    </div>
  );
}

// Completely separate layout for Student Hub & Free Products routes
function StudentLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-[#f6f7ff] text-slate-900 dark:bg-[#060919] dark:text-white transition-colors duration-300">
      <Navbar variant="student" />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer variant="student" />
    </div>
  );
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <MetaPixelTracker />
      <Routes>
        {/* Main Corporate Website */}
        <Route element={<CorporateLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/brands" element={<HomePage />} />
          <Route path="/clients" element={<Navigate to="/#client-services" replace />} />
          <Route path="/services" element={<Navigate to="/#our-services" replace />} />
        </Route>

        {/* Independent Student Platform (kept intact, separate from corporate site) */}
        <Route element={<StudentLayout />}>
          <Route path="/student-hub" element={<TaskCommunityPage />} />
          <Route path="/tasks" element={<TaskCommunityPage />} />
          <Route path="/free-products" element={<FreeProductsPage />} />
          <Route path="/free-perks" element={<FreeProductsPage />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}
