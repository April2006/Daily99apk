
import React from 'react';
import { User } from '../types';

const Referral: React.FC<{ user: User }> = ({ user }) => {
  const referralLink = "https://t.me/DailyInkam999_bot?start=" + user.id;
  
  return (
    <div className="space-y-6">
        {/* Main Invite Card */}
        <div className="gradient-card p-8 rounded-3xl text-center text-white relative overflow-hidden shadow-xl shadow-indigo-100">
            <div className="absolute top-0 right-0 -mr-6 -mt-6 opacity-10">
                <i className="fa-solid fa-users text-9xl"></i>
            </div>
            <i className="fa-solid fa-user-plus text-4xl mb-4"></i>
            <h2 className="text-2xl font-black mb-1">বন্ধুদের ইনভাইট করুন</h2>
            <p className="text-sm opacity-90">১০ জন বন্ধুকে ইনভাইট করলেই পাবেন ২০ টাকা!</p>
        </div>

        {/* Current Status */}
        <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm flex items-center justify-between">
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-indigo-50 rounded-full flex items-center justify-center text-indigo-600">
                    <i className="fa-solid fa-user-group"></i>
                </div>
                <div>
                    <p className="text-[10px] font-bold text-gray-400 uppercase">মোট ইনভাইট</p>
                    <p className="font-black text-gray-800">{user.referals} জন</p>
                </div>
            </div>
            <div className="text-right">
                <p className="text-[10px] font-bold text-gray-400 uppercase">অর্জিত বোনাস</p>
                <p className="font-black text-green-600">৳{Math.floor(user.referals / 10) * 20}</p>
            </div>
        </div>

        {/* Link Section */}
        <div className="bg-white p-5 rounded-3xl border border-gray-100 space-y-3 shadow-sm">
            <p className="text-[10px] font-black uppercase text-gray-400 tracking-widest">আপনার ইনভাইট লিংক</p>
            <div className="flex gap-2">
                <div className="flex-1 bg-gray-50 border border-gray-100 px-4 py-3 rounded-xl text-xs text-gray-500 font-medium truncate">
                    {referralLink}
                </div>
                <button 
                    onClick={() => {
                        navigator.clipboard.writeText(referralLink);
                        alert('লিংক কপি হয়েছে!');
                    }}
                    className="bg-gray-900 text-white px-6 py-3 rounded-xl font-bold text-sm active:scale-95 transition-transform"
                >
                    Copy
                </button>
            </div>
        </div>

        {/* New Rules Section */}
        <div className="bg-blue-50 border border-blue-100 p-6 rounded-3xl space-y-4">
            <div className="flex items-center gap-2 text-blue-800 font-bold">
                <i className="fa-solid fa-circle-info"></i>
                রেফার করার শর্তাবলী
            </div>
            <ul className="space-y-3">
                <li className="flex gap-3 items-start">
                    <div className="w-5 h-5 bg-blue-200 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                        <i className="fa-solid fa-check text-[10px] text-blue-700"></i>
                    </div>
                    <p className="text-xs text-blue-700 font-medium leading-relaxed">
                        প্রতি ১০ জন সফল ইনভাইটে আপনি পাবেন <span className="font-black">২০ টাকা</span> বোনাস।
                    </p>
                </li>
                <li className="flex gap-3 items-start">
                    <div className="w-5 h-5 bg-blue-200 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                        <i className="fa-solid fa-triangle-exclamation text-[10px] text-blue-700"></i>
                    </div>
                    <p className="text-xs text-blue-700 font-medium leading-relaxed">
                        আপনার রেফার করা বন্ধুকে অবশ্যই কমপক্ষে <span className="font-black">৫ টাকা</span> আয় করতে হবে, তবেই আপনার রেফারটি সফল বলে গণ্য হবে।
                    </p>
                </li>
                <li className="flex gap-3 items-start">
                    <div className="w-5 h-5 bg-blue-200 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                        <i className="fa-solid fa-ban text-[10px] text-blue-700"></i>
                    </div>
                    <p className="text-xs text-blue-700 font-medium leading-relaxed">
                        একই ফোনে একাধিক একাউন্ট খুললে আপনার একাউন্ট ব্যান হতে পারে।
                    </p>
                </li>
            </ul>
        </div>
    </div>
  );
};

export default Referral;
