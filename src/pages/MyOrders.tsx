import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ShoppingBag, ArrowLeft, ExternalLink } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { dataService, Order } from '../lib/dataService';

export function MyOrders() {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const [orders, setOrders] = useState<Order[]>([]);
  const [fetching, setFetching] = useState(true);

  useEffect(() => {
    if (!loading) {
      if (!user) { navigate('/login'); return; }
      dataService.getOrders(user.id).then(data => {
        setOrders(data);
        setFetching(false);
      }).catch(() => setFetching(false));
    }
  }, [user, loading, navigate]);

  if (loading || fetching) {
    return (
      <div className="min-h-screen pt-40 flex justify-center">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="pt-20 pb-24 bg-ivory min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          onClick={() => navigate('/portal')}
          className="flex items-center gap-2 text-muted hover:text-primary font-black mb-8 transition-colors uppercase tracking-widest text-xs"
        >
          <ArrowLeft size={16} /> 返回個人儀表板
        </button>

        <div className="bg-white p-12 md:p-20 rounded-[4rem] shadow-2xl border border-border">
          <div className="flex items-center gap-6 mb-12">
            <div className="w-20 h-20 bg-secondary text-primary rounded-3xl flex items-center justify-center shadow-lg shadow-primary/20">
              <ShoppingBag size={36} />
            </div>
            <div>
              <h1 className="text-4xl font-black text-deep mb-2 tracking-tight">我的訂單紀錄</h1>
              <p className="text-muted font-medium">查看您的課程購買與繳費紀錄</p>
            </div>
          </div>

          {orders.length === 0 ? (
            <div className="py-24 text-center">
              <ShoppingBag size={48} className="text-border mx-auto mb-4" />
              <p className="text-muted font-black text-sm uppercase tracking-widest">尚無訂單紀錄</p>
            </div>
          ) : (
            <div className="overflow-x-auto bg-secondary rounded-[3rem] border border-border shadow-inner">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-border bg-white/50">
                    <th className="px-10 py-8 text-[10px] font-black text-muted uppercase tracking-widest">訂單編號</th>
                    <th className="px-10 py-8 text-[10px] font-black text-muted uppercase tracking-widest">日期</th>
                    <th className="px-10 py-8 text-[10px] font-black text-muted uppercase tracking-widest">課程名稱</th>
                    <th className="px-10 py-8 text-[10px] font-black text-muted uppercase tracking-widest text-right">金額</th>
                    <th className="px-10 py-8 text-[10px] font-black text-muted uppercase tracking-widest text-center">狀態</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {orders.map(order => (
                    <motion.tr
                      key={order.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="group hover:bg-white transition-colors"
                    >
                      <td className="px-10 py-8 font-mono text-sm text-muted">{order.id}</td>
                      <td className="px-10 py-8 text-sm text-muted font-medium">{order.date}</td>
                      <td className="px-10 py-8 font-black text-deep tracking-tight">{order.courseTitle}</td>
                      <td className="px-10 py-8 text-right font-black text-primary">NT$ {order.amount.toLocaleString()}</td>
                      <td className="px-10 py-8 text-center">
                        <span className={`px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest border ${
                          order.status === '已完成' ? 'bg-green-50 text-green-600 border-green-100' :
                          order.status === '待付款' ? 'bg-orange-50 text-orange-600 border-orange-100' :
                          'bg-red-50 text-red-500 border-red-100'
                        }`}>
                          {order.status}
                        </span>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <div className="mt-20 p-12 bg-secondary rounded-[3rem] border border-border flex flex-col md:flex-row items-center justify-between gap-8 shadow-inner">
            <div>
              <h3 className="text-xl font-black text-deep mb-2 tracking-tight">需要發票或收據？</h3>
              <p className="text-muted font-medium">若您需要正式收據進行報帳，請聯繫學會秘書處。</p>
            </div>
            <a
              href="mailto:service@tweft.org.tw"
              className="px-10 py-5 bg-white text-primary font-black rounded-2xl border border-border hover:shadow-xl transition-all flex items-center gap-3 uppercase tracking-widest text-xs"
            >
              聯繫秘書處 <ExternalLink size={18} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
