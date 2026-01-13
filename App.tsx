
import React, { useState, useEffect } from 'react';
import { Tab, User, WithdrawRequest } from './types';
import Dashboard from './components/Dashboard';
import Earn from './components/Earn';
import Referral from './components/Referral';
import Profile from './components/Profile';
import Navbar from './components/Navbar';
import GuideModal from './components/GuideModal';
import AdminPanel from './components/AdminPanel';

// Declare Telegram types for window
declare global {
  interface Window {
    Telegram: {
      WebApp: any;
    };
  }
}

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>(Tab.HOME);
  const [showGuide, setShowGuide] = useState(true);
  const [user, setUser] = useState<User>({
    id: 'ADMIN_TEST',
    name: 'Admin User',
    username: '@admin',
    balance: 0,
    coins: 0,
    referals: 0,
    isAdmin: true
  });

  useEffect(() => {
    // Initialize Telegram WebApp
    const tg = window.Telegram?.WebApp;
    if (tg) {
      tg.ready();
      tg.expand();
      
      const tgUser = tg.initDataUnsafe?.user;
      if (tgUser) {
        setUser(prev => ({
          ...prev,
          id: tgUser.id.toString(),
          name: `${tgUser.first_name} ${tgUser.last_name || ''}`.trim(),
          username: tgUser.username ? `@${tgUser.username}` : 'N/A'
        }));
      }
    }
  }, []);

  const [withdrawRequests, setWithdrawRequests] = useState<WithdrawRequest[]>([
    { id: '1', userId: '8415887441', userName: 'Kamal Hasan', method: 'Bkash', number: '01712345678', amount: 20, status: 'pending' },
    { id: '2', userId: '9928374829', userName: 'Rafiq Islam', method: 'Nagad', number: '01899887766', amount: 50, status: 'pending' },
  ]);

  const [clickCount, setClickCount] = useState(0);
  const handleAdminSecret = () => {
    setClickCount(prev => prev + 1);
    if (clickCount >= 5) {
      if (window.Telegram?.WebApp?.HapticFeedback) {
        window.Telegram.WebApp.HapticFeedback.notificationOccurred('success');
      }
      setActiveTab(Tab.ADMIN);
      setClickCount(0);
      alert('অ্যাডমিন মোড চালু হয়েছে!');
    }
  };

  const handleCloseApp = () => {
    if (window.Telegram?.WebApp) {
      window.Telegram.WebApp.close();
    }
  };

  return (
    <div className="min-h-screen pb-24 max-w-md mx-auto bg-gray-50 relative shadow-xl overflow-x-hidden">
      {/* Header */}
      <header className="p-4 flex items-center justify-between bg-white sticky top-0 z-40 shadow-sm border-b border-gray-100">
        <div className="flex items-center gap-3">
            <button onClick={handleCloseApp} className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-gray-500 active:scale-90 transition-transform">
                <i className="fa-solid fa-xmark"></i>
            </button>
            <h1 className="font-black text-base flex items-center gap-1.5 text-gray-800">
                Daily ইনকাম <span className="bg-indigo-600 text-white px-2 py-0.5 rounded-lg">999</span>
                <span onClick={handleAdminSecret} className="text-yellow-500 cursor-pointer select-none">
                    <i className="fa-solid fa-shield-halved"></i>
                </span>
            </h1>
        </div>
        <div className="flex items-center gap-1.5 bg-green-50 px-2 py-1 rounded-full border border-green-100">
            <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-[10px] font-black text-green-600 uppercase tracking-widest">Live</span>
        </div>
      </header>

      {/* Balance Widget */}
      <div className="px-4 py-4 flex items-center gap-3">
        <div className="flex-1 bg-white rounded-3xl p-3 flex items-center gap-3 shadow-sm border border-gray-100">
            <div className="w-10 h-10 bg-gradient-to-tr from-yellow-400 to-orange-500 rounded-2xl flex items-center justify-center text-white shadow-md shadow-orange-100">
                <i className="fa-solid fa-coins"></i>
            </div>
            <div>
                <p className="text-[9px] uppercase font-black text-gray-400 tracking-tighter">Your Coins</p>
                <p className="font-black text-gray-800 text-sm leading-tight">{user.coins.toLocaleString()} Coins</p>
            </div>
        </div>
        <div className="bg-indigo-600 rounded-3xl px-4 py-3 text-white flex flex-col justify-center shadow-md shadow-indigo-100">
            <p className="text-[9px] uppercase font-black text-indigo-200 tracking-tighter">Balance</p>
            <p className="font-black text-sm leading-tight">৳{user.balance.toFixed(2)}</p>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="px-4">
        {activeTab === Tab.HOME && <Dashboard user={user} />}
        {activeTab === Tab.EARN && <Earn user={user} setUser={setUser} />}
        {activeTab === Tab.REFER && <Referral user={user} />}
        {activeTab === Tab.PROFILE && <Profile user={user} setUser={setUser} />}
        {activeTab === Tab.ADMIN && <AdminPanel requests={withdrawRequests} setRequests={setWithdrawRequests} />}
      </main>

      {/* Bottom Navigation */}
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Welcome Guide */}
      {showGuide && <GuideModal onClose={() => setShowGuide(false)} />}
    </div>
  );
};

export default App;
