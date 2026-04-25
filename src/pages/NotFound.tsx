import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Home, ArrowLeft } from 'lucide-react';

export function NotFound() {
  return (
    <div className="min-h-screen bg-ivory flex items-center justify-center px-4">
      <div className="text-center max-w-lg">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-[10rem] font-black text-secondary leading-none select-none tracking-tighter">
            404
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="space-y-6"
        >
          <div className="w-16 h-1 bg-primary rounded-full mx-auto" />
          <h1 className="text-3xl font-black text-deep tracking-tight">找不到此頁面</h1>
          <p className="text-content font-medium leading-relaxed">
            您所尋找的頁面不存在或已被移除。<br />
            請確認網址是否正確，或返回首頁瀏覽。
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link
              to="/"
              className="flex items-center gap-2 px-8 py-4 bg-primary text-white font-black rounded-2xl hover:shadow-xl hover:shadow-primary/20 transition-all uppercase tracking-widest text-xs"
            >
              <Home size={16} />
              返回首頁
            </Link>
            <button
              onClick={() => window.history.back()}
              className="flex items-center gap-2 px-8 py-4 bg-white border border-border text-muted font-black rounded-2xl hover:bg-secondary transition-all uppercase tracking-widest text-xs"
            >
              <ArrowLeft size={16} />
              上一頁
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
