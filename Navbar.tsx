
import React from 'react';
import { Tab } from '../types';

interface NavbarProps {
  activeTab: Tab;
  setActiveTab: (tab: Tab) => void;
}

const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab }) => {
  const tabs = [
    { id: Tab.HOME, label: 'হোম', icon: 'fa-house' },
    { id: Tab.EARN, label: 'আয় করুন', icon: 'fa-coins' },
    { id: Tab.REFER, label: 'রেফার', icon: 'fa-user-plus' },
    { id: Tab.PROFILE, label: 'প্রফাইল', icon: 'fa-user' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto glass-nav py-3 px-6 flex justify-between items-center z-50">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => setActiveTab(tab.id)}
          className="flex flex-col items-center gap-1 group transition-all"
        >
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
            activeTab === tab.id ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200' : 'text-gray-400 group-hover:text-gray-600'
          }`}>
            <i className={`fa-solid ${tab.icon} ${activeTab === tab.id ? 'text-lg' : 'text-xl'}`}></i>
          </div>
          <span className={`text-[10px] font-bold ${
            activeTab === tab.id ? 'text-indigo-600' : 'text-gray-400'
          }`}>
            {tab.label}
          </span>
        </button>
      ))}
    </nav>
  );
};

export default Navbar;
