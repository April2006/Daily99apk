
import React from 'react';

const GuideModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
        <div className="bg-white w-full max-w-sm rounded-3xl p-6 shadow-2xl animate-slide-up relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-500 to-purple-600"></div>
            
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-black text-gray-800">কিভাবে বানাবেন? 🛠️</h2>
                <button onClick={onClose} className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-gray-500">
                    <i className="fa-solid fa-xmark"></i>
                </button>
            </div>

            <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-2 custom-scrollbar">
                <section className="bg-blue-50 p-4 rounded-2xl border border-blue-100">
                    <h3 className="font-black text-blue-800 text-sm mb-2">১. টেলিগ্রাম বট ও অ্যাপ কি?</h3>
                    <p className="text-xs text-blue-700 leading-relaxed font-medium">
                        স্ক্রিনশটে যা দেখছেন তা হলো একটি <b>Telegram Mini App (TMA)</b>। এটি সাধারণ বটের চেয়ে উন্নত, কারণ এতে ওয়েবসাইটের মতো ইন্টারফেস থাকে।
                    </p>
                </section>

                <section className="space-y-3">
                    <h3 className="font-black text-gray-800 text-sm">২. কি কি লাগবে?</h3>
                    <ul className="space-y-2">
                        <li className="flex gap-3 text-xs text-gray-600">
                            <span className="text-green-500 font-bold shrink-0">BotFather:</span> টেলিগ্রাম থেকে বটের API টোকেন নিতে হবে।
                        </li>
                        <li className="flex gap-3 text-xs text-gray-600">
                            <span className="text-green-500 font-bold shrink-0">Frontend:</span> HTML/React (যেমন এই অ্যাপটি)।
                        </li>
                        <li className="flex gap-3 text-xs text-gray-600">
                            <span className="text-green-500 font-bold shrink-0">Backend:</span> ব্যবহারকারীর ব্যালেন্স সেভ করার জন্য Node.js বা Python এবং Database লাগবে।
                        </li>
                    </ul>
                </section>

                <section className="bg-purple-50 p-4 rounded-2xl border border-purple-100">
                    <h3 className="font-black text-purple-800 text-sm mb-2">৩. মোবাইল দিয়ে কি সম্ভব?</h3>
                    <p className="text-xs text-purple-700 leading-relaxed font-medium">
                        হ্যাঁ, <b>Replit</b> বা <b>Termux</b> অ্যাপ ব্যবহার করে মোবাইল দিয়েই কোডিং করা এবং বট চালানো সম্ভব। তবে ল্যাপটপে কাজ করা অনেক সহজ।
                    </p>
                </section>

                <p className="text-[10px] text-gray-400 font-medium italic">
                    * সতর্কবাণী: আয়ের অ্যাপগুলোতে আসল পেমেন্ট সিস্টেম ও অ্যাড নেটওয়ার্ক যুক্ত করা বেশ জটিল এবং সিকিউরিটির প্রয়োজন হয়।
                </p>
            </div>

            <button 
                onClick={onClose}
                className="w-full mt-6 bg-gray-900 text-white py-4 rounded-2xl font-black text-sm active:scale-95 transition-transform"
            >
                বুঝতে পেরেছি, ডেমো দেখি
            </button>
        </div>
        
        <style>{`
            @keyframes slide-up {
                from { transform: translateY(100%); opacity: 0; }
                to { transform: translateY(0); opacity: 1; }
            }
            .animate-slide-up {
                animation: slide-up 0.4s cubic-bezier(0.16, 1, 0.3, 1);
            }
            .animate-fade-in {
                animation: fade-in 0.3s ease-out;
            }
            @keyframes fade-in {
                from { opacity: 0; }
                to { opacity: 1; }
            }
            .custom-scrollbar::-webkit-scrollbar {
                width: 4px;
            }
            .custom-scrollbar::-webkit-scrollbar-thumb {
                background: #e2e8f0;
                border-radius: 10px;
            }
        `}</style>
    </div>
  );
};

export default GuideModal;
