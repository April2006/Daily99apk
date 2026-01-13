
import React from 'react';
import { User } from '../types';

const Dashboard: React.FC<{ user: User }> = ({ user }) => {
  return (
    <div className="space-y-6">
        <div className="gradient-card p-6 rounded-3xl text-white shadow-xl shadow-indigo-100">
            <h2 className="text-lg font-bold mb-1">স্বাগতম, {user.name}!</h2>
            <p className="text-indigo-100 text-sm opacity-80 mb-6">বিজ্ঞাপন দেখুন এবং কয়েন আয় করুন।</p>
            
            <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20">
                    <p className="text-xs text-indigo-100 font-medium">কয়েন ব্যালেন্স</p>
                    <p className="text-2xl font-black mt-1 flex items-center gap-2">
                        {user.coins} <i className="fa-solid fa-coins text-sm text-yellow-300"></i>
                    </p>
                </div>
                <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20">
                    <p className="text-xs text-indigo-100 font-medium">টাকা (৳)</p>
                    <p className="text-2xl font-black mt-1">৳{user.balance.toFixed(2)}</p>
                </div>
            </div>
            
            <div className="mt-4 pt-4 border-t border-white/10 flex justify-between items-center">
                <span className="text-[10px] font-bold uppercase tracking-widest opacity-60">Exchange Rate:</span>
                <span className="text-xs font-bold">100 Coins = 2 Taka</span>
            </div>
        </div>

        <div className="space-y-3">
            <h3 className="font-bold text-gray-800 text-lg">দ্রুত কাজ করুন</h3>
            <div className="grid grid-cols-2 gap-3">
                <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex flex-col items-center gap-2">
                    <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center text-pink-500">
                        <i className="fa-solid fa-play text-lg"></i>
                    </div>
                    <span className="text-sm font-bold text-gray-700">অ্যাড দেখুন</span>
                </div>
                <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex flex-col items-center gap-2">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-500">
                        <i className="fa-solid fa-link text-lg"></i>
                    </div>
                    <span className="text-sm font-bold text-gray-700">বন্ধুদের ইনভাইট</span>
                </div>
            </div>
        </div>
        
        <div className="bg-yellow-50 border border-yellow-100 p-4 rounded-2xl flex gap-3 items-start">
            <div className="w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center text-white shrink-0 mt-0.5">
                <i className="fa-solid fa-bell text-xs"></i>
            </div>
            <div>
                <p className="text-xs font-bold text-yellow-800 mb-0.5">পেমেন্ট অ্যালার্ট</p>
                <p className="text-[11px] text-yellow-700 leading-relaxed">সর্বনিম্ন ২০ টাকা হলে বিকাশ বা নগদে পেমেন্ট নিতে পারবেন।</p>
            </div>
        </div>
    </div>
  );
};

export default Dashboard;
