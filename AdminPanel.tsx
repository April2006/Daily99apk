
import React from 'react';
import { WithdrawRequest } from '../types';

interface AdminPanelProps {
  requests: WithdrawRequest[];
  setRequests: React.Dispatch<React.SetStateAction<WithdrawRequest[]>>;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ requests, setRequests }) => {
  const approveRequest = (id: string) => {
    setRequests(prev => prev.map(req => req.id === id ? { ...req, status: 'success' } : req));
    
    // Telegram haptic feedback
    if (window.Telegram?.WebApp?.HapticFeedback) {
        window.Telegram.WebApp.HapticFeedback.notificationOccurred('success');
    }
    alert('পেমেন্ট সফলভাবে এপ্রুভ করা হয়েছে!');
  };

  const totalPending = requests.filter(r => r.status === 'pending').length;
  const totalPaid = requests.filter(r => r.status === 'success').reduce((acc, curr) => acc + curr.amount, 0);

  return (
    <div className="space-y-6 pb-10">
        <div className="text-center py-6 bg-gray-900 rounded-3xl text-white shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full -mr-16 -mt-16 blur-2xl"></div>
            <h2 className="text-2xl font-black">ম্যানেজমেন্ট প্যানেল</h2>
            <p className="text-xs text-indigo-300 font-bold uppercase tracking-widest mt-1">Admin Only Access</p>
        </div>

        {/* Dashboard Stats */}
        <div className="grid grid-cols-2 gap-3">
            <div className="bg-white p-4 rounded-3xl border border-gray-100 shadow-sm">
                <p className="text-[10px] font-black text-gray-400 uppercase">মোট পেন্ডিং</p>
                <p className="text-2xl font-black text-orange-500">{totalPending}</p>
            </div>
            <div className="bg-white p-4 rounded-3xl border border-gray-100 shadow-sm">
                <p className="text-[10px] font-black text-gray-400 uppercase">মোট পেইড</p>
                <p className="text-2xl font-black text-green-600">৳{totalPaid}</p>
            </div>
        </div>

        <div className="space-y-4">
            <div className="flex items-center justify-between px-2">
                <h3 className="font-bold text-lg text-gray-800">উইথড্র রিকোয়েস্ট</h3>
                <span className="bg-gray-200 text-gray-600 text-[10px] px-2 py-0.5 rounded-full font-bold">LATEST 20</span>
            </div>
            
            {requests.length > 0 ? requests.map(req => (
                <div key={req.id} className={`p-5 rounded-3xl border-2 transition-all shadow-sm ${
                    req.status === 'pending' ? 'bg-white border-indigo-50' : 'bg-gray-50 border-transparent opacity-60'
                }`}>
                    <div className="flex justify-between items-start mb-4">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-indigo-100 rounded-2xl flex items-center justify-center text-indigo-600 font-black">
                                {req.userName.charAt(0)}
                            </div>
                            <div>
                                <p className="font-black text-gray-800">{req.userName}</p>
                                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-tighter">UID: {req.userId}</p>
                            </div>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-wider ${
                            req.status === 'pending' ? 'bg-orange-100 text-orange-600' : 'bg-green-100 text-green-600'
                        }`}>
                            {req.status}
                        </span>
                    </div>

                    <div className="flex gap-2 mb-4">
                        <div className="flex-1 bg-gray-100/50 p-3 rounded-2xl border border-gray-100">
                            <p className="text-[9px] text-gray-400 font-bold uppercase">পেমেন্ট নম্বর</p>
                            <p className="text-sm font-black text-gray-700 select-all tracking-wider">{req.number}</p>
                            <p className="text-[9px] text-indigo-500 font-bold mt-0.5">{req.method}</p>
                        </div>
                        <div className="w-24 bg-indigo-50 p-3 rounded-2xl border border-indigo-100 text-center flex flex-col justify-center">
                            <p className="text-[9px] text-indigo-400 font-bold uppercase">টাকা</p>
                            <p className="text-lg font-black text-indigo-600">৳{req.amount}</p>
                        </div>
                    </div>

                    {req.status === 'pending' && (
                        <div className="flex gap-2">
                            <button 
                                onClick={() => approveRequest(req.id)}
                                className="flex-1 bg-indigo-600 text-white py-3.5 rounded-2xl font-black shadow-lg shadow-indigo-100 active:scale-95 transition-transform text-sm"
                            >
                                Approve & Pay
                            </button>
                            <button className="w-12 bg-red-50 text-red-500 rounded-2xl flex items-center justify-center active:scale-90">
                                <i className="fa-solid fa-trash-can"></i>
                            </button>
                        </div>
                    )}
                </div>
            )) : (
                <div className="bg-white p-10 rounded-3xl border border-dashed border-gray-200 text-center">
                    <i className="fa-solid fa-inbox text-4xl text-gray-200 mb-2"></i>
                    <p className="text-gray-400 text-sm font-medium">কোন রিকোয়েস্ট পেন্ডিং নেই</p>
                </div>
            )}
        </div>
    </div>
  );
};

export default AdminPanel;
