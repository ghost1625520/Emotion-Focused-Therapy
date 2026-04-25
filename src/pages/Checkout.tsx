import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { CreditCard, ShieldCheck, ArrowLeft, CheckCircle2, Lock, Info } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export function Checkout() {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  
  const course = location.state?.course;

  const [paymentMethod, setPaymentMethod] = useState('credit_card');

  useEffect(() => {
    if (!loading) {
      if (!user) navigate('/login', { state: { from: location } });
      else if (!course) navigate('/courses');
    }
  }, [user, loading, navigate, location, course]);

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    
    // Mock payment processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSuccess(true);
    setIsProcessing(false);
  };

  if (loading || !user || !course) return (
    <div className="min-h-screen pt-40 flex justify-center">
      <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
    </div>
  );

  if (isSuccess) {
    return (
      <div className="pt-20 pb-24 bg-ivory min-h-screen flex items-center justify-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full bg-white p-12 rounded-[3rem] shadow-2xl text-center border border-border"
        >
          <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8 shadow-lg shadow-green-50">
            <CheckCircle2 size={48} />
          </div>
          <h2 className="text-3xl font-black text-deep mb-4 tracking-tight">付款成功！</h2>
          <p className="text-content font-medium mb-10 leading-relaxed">
            感謝您的報名。您現在可以立即開始學習，或在個人儀表板中查看課程。
          </p>
          <div className="space-y-4">
            <button 
              onClick={() => navigate('/portal/courses')}
              className="w-full py-5 bg-primary text-white font-black rounded-2xl hover:bg-primary-dark hover:shadow-xl transition-all"
            >
              進入我的課程中心
            </button>
            <button 
              onClick={() => navigate('/')}
              className="w-full py-5 bg-white border border-border text-muted font-black rounded-2xl hover:text-primary transition-all"
            >
              返回首頁
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-20 pb-24 bg-ivory min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-muted hover:text-primary font-black mb-8 transition-colors uppercase tracking-widest text-xs"
        >
          <ArrowLeft size={16} /> 返回上一頁
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left: Payment Form */}
          <div className="lg:col-span-7">
            <div className="bg-white p-12 md:p-16 rounded-[4rem] shadow-2xl border border-border">
              <div className="flex items-center gap-6 mb-12">
                <div className="w-16 h-16 bg-secondary text-primary rounded-2xl flex items-center justify-center shadow-lg shadow-secondary/50">
                  <CreditCard size={32} />
                </div>
                <div>
                  <h1 className="text-3xl font-black text-deep mb-1 tracking-tight">結帳付款</h1>
                  <p className="text-muted font-medium tracking-wide uppercase text-[10px]">Secure Checkout Process</p>
                </div>
              </div>

              <form onSubmit={handlePayment} className="space-y-10">
                <div className="space-y-6">
                  <h3 className="text-sm font-black text-deep uppercase tracking-widest border-b border-border pb-4">選擇付款方式</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <button 
                      type="button"
                      onClick={() => setPaymentMethod('credit_card')}
                      className={`p-6 rounded-2xl border-2 transition-all flex items-center gap-4 ${
                        paymentMethod === 'credit_card' ? 'border-primary bg-secondary' : 'border-border hover:border-primary/30'
                      }`}
                    >
                      <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                        paymentMethod === 'credit_card' ? 'border-primary' : 'border-border'
                      }`}>
                        {paymentMethod === 'credit_card' && <div className="w-3 h-3 bg-primary rounded-full" />}
                      </div>
                      <span className="font-black text-deep">信用卡 / 簽帳卡</span>
                    </button>
                    <button 
                      type="button"
                      onClick={() => setPaymentMethod('bank_transfer')}
                      className={`p-6 rounded-2xl border-2 transition-all flex items-center gap-4 ${
                        paymentMethod === 'bank_transfer' ? 'border-primary bg-secondary' : 'border-border hover:border-primary/30'
                      }`}
                    >
                      <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                        paymentMethod === 'bank_transfer' ? 'border-primary' : 'border-border'
                      }`}>
                        {paymentMethod === 'bank_transfer' && <div className="w-3 h-3 bg-primary rounded-full" />}
                      </div>
                      <span className="font-black text-deep">銀行轉帳</span>
                    </button>
                  </div>
                </div>

                {paymentMethod === 'credit_card' && (
                  <div className="space-y-6">
                    <div className="space-y-3">
                      <label className="text-[10px] font-black text-muted uppercase tracking-widest">卡號</label>
                      <div className="relative">
                        <input
                          type="text"
                          placeholder="0000 0000 0000 0000"
                          required
                          maxLength={19}
                          pattern="[\d\s]{13,19}"
                          className="w-full px-8 py-5 bg-secondary border border-border rounded-2xl focus:ring-4 focus:ring-primary/5 focus:border-primary outline-none transition-all font-medium text-content"
                        />
                        <div className="absolute right-6 top-1/2 -translate-y-1/2 flex gap-2">
                          <div className="w-8 h-5 bg-border rounded"></div>
                          <div className="w-8 h-5 bg-border rounded"></div>
                        </div>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-3">
                        <label className="text-[10px] font-black text-muted uppercase tracking-widest">有效期限 (MM/YY)</label>
                        <input
                          type="text"
                          placeholder="MM / YY"
                          required
                          pattern="\d{2}\s*/\s*\d{2}"
                          className="w-full px-8 py-5 bg-secondary border border-border rounded-2xl focus:ring-4 focus:ring-primary/5 focus:border-primary outline-none transition-all font-medium text-content"
                        />
                      </div>
                      <div className="space-y-3">
                        <label className="text-[10px] font-black text-muted uppercase tracking-widest">安全碼 (CVC)</label>
                        <input
                          type="text"
                          placeholder="123"
                          required
                          pattern="\d{3,4}"
                          maxLength={4}
                          className="w-full px-8 py-5 bg-secondary border border-border rounded-2xl focus:ring-4 focus:ring-primary/5 focus:border-primary outline-none transition-all font-medium text-content"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {paymentMethod === 'bank_transfer' && (
                  <div className="p-8 bg-secondary rounded-3xl border border-border space-y-4 shadow-inner">
                    <div className="flex items-start gap-4">
                      <Info className="text-primary shrink-0 mt-1" size={20} />
                      <div className="text-sm text-content leading-relaxed font-medium">
                        請於下單後 24 小時內完成轉帳，並於會員中心提交轉帳證明。
                        <div className="mt-4 p-6 bg-white rounded-2xl border border-border font-mono text-xs text-deep shadow-sm">
                          銀行代碼：822 (中國信託)<br />
                          帳號：123456789012<br />
                          戶名：台灣情緒取向伴侶與家族治療協會
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                <div className="pt-10 border-t border-border">
                  <button
                    type="submit"
                    disabled={isProcessing}
                    className="w-full py-6 bg-primary text-white font-black rounded-3xl hover:bg-primary-dark hover:shadow-2xl hover:shadow-primary/30 hover:-translate-y-1 transition-all disabled:opacity-50 flex items-center justify-center gap-3 text-lg uppercase tracking-widest"
                  >
                    {isProcessing ? (
                      <>
                        <div className="w-6 h-6 border-3 border-white border-t-transparent rounded-full animate-spin"></div>
                        處理中...
                      </>
                    ) : (
                      <>
                        確認支付 {course.price} <Lock size={20} />
                      </>
                    )}
                  </button>
                  <p className="text-center text-[10px] text-muted font-black uppercase tracking-widest mt-6 flex items-center justify-center gap-2">
                    <ShieldCheck size={14} /> 您的支付資訊已受 256 位元加密保護
                  </p>
                </div>
              </form>
            </div>
          </div>

          {/* Right: Order Summary */}
          <div className="lg:col-span-5">
            <div className="sticky top-32 space-y-8">
              <div className="bg-deep p-12 rounded-[3.5rem] text-white shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-bl-[4rem]"></div>
                <h2 className="text-2xl font-black mb-8 tracking-tight relative z-10">訂單摘要</h2>
                
                <div className="space-y-8 relative z-10">
                  <div className="flex gap-6">
                    <div className="w-24 h-24 bg-white/10 rounded-2xl overflow-hidden shrink-0 border border-white/10">
                      <img src="https://picsum.photos/seed/eft/200/200" alt="Course" className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <h3 className="font-black text-lg leading-tight mb-2 tracking-tight">{course.title}</h3>
                      <span className="text-[10px] font-black text-accent uppercase tracking-widest">專業培訓課程</span>
                    </div>
                  </div>

                  <div className="space-y-4 pt-8 border-t border-white/10">
                    <div className="flex justify-between text-sm font-medium text-slate-300">
                      <span>課程原價</span>
                      <span>{course.price}</span>
                    </div>
                    <div className="flex justify-between text-sm font-medium text-green-400">
                      <span>會員折扣</span>
                      <span>- NT$ 0</span>
                    </div>
                    <div className="flex justify-between items-center pt-6 border-t border-white/10">
                      <span className="text-lg font-black">應付總額</span>
                      <span className="text-3xl font-black text-accent">{course.price}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-10 bg-white border border-border rounded-[3rem] shadow-xl">
                <h3 className="text-[10px] font-black text-deep mb-6 uppercase tracking-widest">購買須知</h3>
                <ul className="space-y-4">
                  {[
                    '購買後可立即於「我的課程」中開始觀看',
                    '線上課程不限觀看次數，永久有效',
                    '如需發票請於結帳後至訂單紀錄中申請',
                    '本課程受版權保護，嚴禁側錄或分享帳號'
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-xs text-content font-bold leading-relaxed">
                      <div className="w-1.5 h-1.5 bg-accent rounded-full mt-1.5 shrink-0"></div>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
