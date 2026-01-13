
import React, { useState, useEffect } from 'react';
import { User } from '../types';

interface EarnProps {
  user: User;
  setUser: React.Dispatch<React.SetStateAction<User>>;
}

// Global Adsgram type for TypeScript
declare global {
    interface Window {
        Adsgram: any;
    }
}

const Earn: React.FC<EarnProps> = ({ user, setUser }) => {
  const [loading, setLoading] = useState(false);
  const [adController, setAdController] = useState<any>(null);

  /**
   * 🛑 গুরুত্বপূর্ণ: নিচে "YOUR_BLOCK_ID_HERE" এর জায়গায় 
   * আপনার Adsgram থেকে পাওয়া Block ID টি বসান (যেমন: "1234")।
   */
  const ADSGRAM_BLOCK_ID = "YOUR_BLOCK_ID_HERE"; 

  useEffect(() => {
    // Initialize Adsgram when component mounts
    if (window.Adsgram) {
        if (ADSGRAM_BLOCK_ID !== "YOUR_BLOCK_ID_HERE") {
            const controller = window.Adsgram.init({ blockId: ADSGRAM_BLOCK_ID });
            setAdController(controller);
        }
    }
  }, []);

  const showAdsgramAd = async () => {
    // Check if ID is still default
    if (ADSGRAM_BLOCK_ID === "YOUR_BLOCK_ID_HERE") {
        alert("ডেভেলপার এখনো Adsgram Block ID সেট করেনি। দয়া করে কোডে আইডিটি বসান।");
        return;
    }

    if (!adController) {
        alert("অ্যাড সার্ভিস লোড হচ্ছে... কয়েক সেকেন্ড পর আবার চেষ্টা করুন।");
        return;
    }

    setLoading(true);

    try {
        const result = await adController.show();
        if (result.done) {
            // User successfully watched the whole ad
            setUser(prev => ({ 
              ...prev, 
              coins: prev.coins + 10 
            }));
            
            // Telegram haptic feedback if available
            if (window.Telegram?.WebApp?.HapticFeedback) {
                window.Telegram.WebApp.HapticFeedback.notificationOccurred('success');
            }
            
            alert('অভিনন্দন! আপনি ১০ কয়েন বোনাস পেয়েছেন।');
        } else {
            alert('অ্যাডটি সম্পূর্ণ না দেখলে কয়েন পাবেন না।');
        }
    } catch (error: any) {
        console.error("Adsgram Error:", error);
        if (error?.error === "no_ads") {
            alert("দুঃখিত, বর্তমানে কোন অ্যাড নেই। কিছুক্ষণ পর আবার চেষ্টা করুন।");
        } else {
            alert("অ্যাড লোড করতে সমস্যা হচ্ছে। আপনার ইন্টারনেট কানেকশন চেক করুন।");
        }
    } finally {
        setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
        <div className="text-center py-4">
            <h2 className="text-2xl font-black text-gray-800">কয়েন আয় করুন</h2>
            <p className="text-sm text-gray-500">অ্যাডগ্রাম ভিডিও দেখুন এবং কয়েন জমান</p>
            <div className="mt-3 inline-flex items-center gap-2 bg-yellow-100 text-yellow-700 px-4 py-1.5 rounded-full text-xs font-bold">
                <i className="fa-solid fa-coins"></i> ১টি অ্যাড = ১০ কয়েন
            </div>
        </div>

        <div className="bg-white p-8 rounded-3xl shadow-xl shadow-gray-200 border border-gray-100 flex flex-col items-center">
            <div 
                onClick={showAdsgramAd}
                className={`w-24 h-24 rounded-full bg-gradient-to-tr from-yellow-400 to-orange-500 flex items-center justify-center shadow-lg shadow-orange-100 mb-6 relative overflow-hidden group cursor-pointer ${!loading && 'animate-bounce'}`}
            >
                <i className="fa-solid fa-play text-3xl text-white ml-1"></i>
            </div>
            
            <h3 className="text-xl font-black text-gray-800 mb-1">প্রিমিয়াম অ্যাড দেখুন</h3>
            <p className="text-sm text-gray-500 mb-8 text-center px-4">সম্পূর্ণ ভিডিও অ্যাড দেখলে সাথে সাথে আপনার ওয়ালেটে <span className="text-yellow-600 font-black">১০ কয়েন</span> যোগ হবে।</p>
            
            <button 
                onClick={showAdsgramAd}
                disabled={loading}
                className="w-full bg-gray-900 text-white py-4 rounded-2xl font-black flex items-center justify-center gap-3 active:scale-95 transition-all disabled:opacity-70 disabled:bg-gray-400"
            >
                {loading ? (
                    <>
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                        লোডিং অ্যাড...
                    </>
                ) : (
                    'বিজ্ঞাপন চালু করুন'
                )}
            </button>
        </div>

        <div className="bg-blue-50/50 p-5 rounded-3xl border border-blue-100 space-y-3">
            <div className="flex items-center gap-2 text-blue-800 font-bold text-sm">
                <i className="fa-solid fa-circle-exclamation"></i>
                অ্যাডগ্রাম গাইড
            </div>
            <ul className="text-[11px] space-y-2 text-blue-700/80 font-medium">
                <li className="flex gap-2">
                    <span className="text-blue-400">•</span>
                    অ্যাড দেখার সময় ইন্টারনেট স্পিড ভালো রাখুন।
                </li>
                <li className="flex gap-2">
                    <span className="text-blue-400">•</span>
                    যদি অ্যাড না আসে, তবে ভিপিএন (VPN) ব্যবহার করতে পারেন।
                </li>
                <li className="flex gap-2">
                    <span className="text-blue-400">•</span>
                    প্রতিদিন সর্বোচ্চ ৫০টি অ্যাড দেখতে পারবেন।
                </li>
            </ul>
        </div>
    </div>
  );
};

export default Earn;
