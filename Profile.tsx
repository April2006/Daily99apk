
import React, { useState } from 'react';
import { User } from '../types';

interface ProfileProps {
  user: User;
  setUser: React.Dispatch<React.SetStateAction<User>>;
}

const Profile: React.FC<ProfileProps> = ({ user, setUser }) => {
  const [method, setMethod] = useState('Bkash');
  const [amount, setAmount] = useState('20');
  const [wallet, setWallet] = useState('');

  const convertCoins = () => {
    if (user.coins < 100) {
      alert('আপনার কমপক্ষে ১০০ কয়েন থাকতে হবে কনভার্ট করার জন্য।');
      return;
    }
    const TakaToAdd = Math.floor(user.coins / 100) * 2;
    const coinsUsed = Math.floor(user.coins / 100) * 100;
    
    setUser(prev => ({
      ...prev,
      balance: prev.balance + TakaToAdd,
      coins: prev.coins - coinsUsed
    }));
    alert(`সফলভাবে ${coinsUsed} কয়েন কনভার্ট করে ${TakaToAdd} টাকা পেয়েছেন!`);
  };

  const handleWithdraw = () => {
    const numAmount = parseFloat(amount);
    if (numAmount < 20) {
      alert('সর্বনিম্ন উত্তোলনের পরিমাণ ২০ টাকা।');
      return;
    }
    if (user.balance < numAmount) {
      alert('আপনার ওয়ালেটে পর্যাপ্ত ব্যালেন্স নেই।');
      return;
    }
    if (!wallet) {
      alert('অনুগ্রহ করে ওয়ালেট নাম্বার দিন।');
      return;
    }
    alert(`${numAmount} টাকা উত্তোলনের রিকোয়েস্ট পাঠানো হয়েছে। ২-২৪ ঘণ্টার মধ্যে পেমেন্ট পাবেন।`);
  };

  return (
    <div className="space-y-6">
        <div className="flex flex-col items-center py-6">
            <div className="w-24 h-24 rounded-full border-4 border-indigo-400 p-1 mb-4 shadow-lg shadow-indigo-100">
                <div className="w-full h-full bg-gradient-to-tr from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-white text-3xl font-black">
                    RH
                </div>
            </div>
            <h2 className="text-xl font-black text-gray-800">{user.name}</h2>
            <p className="text-sm text-gray-400 font-medium mb-1">{user.username}</p>
            <p className="text-[10px] text-gray-400 uppercase tracking-tighter">ID: {user.id}</p>
        </div>

        {/* Conversion Card */}
        <div className="bg-yellow-50 border border-yellow-200 p-6 rounded-3xl shadow-sm text-center">
            <p className="text-xs font-bold text-yellow-800 mb-2 uppercase tracking-widest">Coin Converter</p>
            <h4 className="text-3xl font-black text-yellow-600 mb-4">{user.coins} <i className="fa-solid fa-coins text-lg"></i></h4>
            <p className="text-xs text-yellow-700 mb-6">১০০ কয়েন = ২ টাকা</p>
            <button 
                onClick={convertCoins}
                className="w-full bg-yellow-600 text-white py-3 rounded-2xl font-black shadow-md shadow-yellow-100 active:scale-95 transition-transform"
            >
                Convert to Cash
            </button>
        </div>

        <div className="grid grid-cols-2 gap-4">
            <div className="bg-white p-5 rounded-3xl border border-gray-100 text-center shadow-sm">
                <p className="text-[10px] font-black uppercase text-gray-400 mb-1">Cash Balance</p>
                <p className="text-xl font-black text-green-600">৳{user.balance.toFixed(2)}</p>
            </div>
            <div className="bg-white p-5 rounded-3xl border border-gray-100 text-center shadow-sm">
                <p className="text-[10px] font-black uppercase text-gray-400 mb-1">Total Refers</p>
                <p className="text-xl font-black text-indigo-600">{user.referals}</p>
            </div>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-gray-100 space-y-5 shadow-sm">
            <h3 className="font-bold text-gray-800 text-lg border-l-4 border-green-500 pl-3">টাকা উত্তোলন (Withdraw)</h3>
            
            <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500">পেমেন্ট মেথড</label>
                <select 
                    value={method}
                    onChange={(e) => setMethod(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 px-4 py-3 rounded-xl font-bold text-gray-700 appearance-none outline-none focus:ring-2 focus:ring-green-200"
                >
                    <option value="Bkash">বিকাশ (পার্সোনাল)</option>
                    <option value="Nagad">নগদ (পার্সোনাল)</option>
                    <option value="Rocket">রকেট (পার্সোনাল)</option>
                </select>
            </div>

            <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500">বিকাশ/নগদ নাম্বার</label>
                <input 
                    type="text" 
                    value={wallet}
                    onChange={(e) => setWallet(e.target.value)}
                    placeholder="017xxxxxxxx"
                    className="w-full bg-gray-50 border border-gray-200 px-4 py-3 rounded-xl font-medium text-gray-700 outline-none focus:ring-2 focus:ring-green-200"
                />
            </div>

            <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500">পরিমাণ (সর্বনিম্ন ২০ টাকা)</label>
                <input 
                    type="number" 
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 px-4 py-3 rounded-xl font-bold text-gray-700 outline-none focus:ring-2 focus:ring-green-200"
                />
            </div>

            <button 
                onClick={handleWithdraw}
                className="w-full bg-green-600 text-white py-4 rounded-2xl font-black shadow-lg shadow-green-100 active:scale-95 transition-transform"
            >
                উত্তোলন রিকোয়েস্ট পাঠান
            </button>
        </div>
    </div>
  );
};

export default Profile;
