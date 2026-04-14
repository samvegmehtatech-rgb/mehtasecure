import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import { Toaster } from 'react-hot-toast';
import ChatWidget from '../chatbot/ChatWidget';

const AppLayout = () => (
  <div className="flex flex-col min-h-screen">
    <Toaster position="top-right" toastOptions={{ duration: 3000, style: { background: '#0B1F3A', color: '#fff' } }} />
    <Navbar />
    <main className="flex-grow">
      <Outlet />
    </main>
    <ChatWidget />
  </div>
);

export default AppLayout;
