import { useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export function CertificatePrint() {
  const [params] = useSearchParams();
  const title = params.get('title') || '完訓證書';
  const date = params.get('date') || '';
  const type = params.get('type') || '結業證書';
  const issuer = params.get('issuer') || '臺灣EFT治療學會';
  const recipient = params.get('recipient') || '學員';

  useEffect(() => {
    // Small delay to allow fonts/styles to load before printing
    const t = setTimeout(() => window.print(), 600);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      {/* Back button — hidden during print */}
      <div className="no-print fixed top-4 left-4 z-50">
        <Link
          to="/portal/certificates"
          className="flex items-center gap-2 px-5 py-3 bg-white border border-border rounded-2xl text-xs font-black text-muted hover:text-primary transition-colors shadow-lg"
        >
          <ArrowLeft size={14} />
          返回證書列表
        </Link>
      </div>

      {/* Certificate */}
      <div className="certificate-page min-h-screen bg-white flex items-center justify-center p-8">
        <div
          className="certificate-body w-full max-w-3xl border-[12px] border-double relative overflow-hidden"
          style={{
            borderColor: '#2D5A8E',
            padding: '3rem 4rem',
            fontFamily: "'Noto Serif TC', serif",
          }}
        >
          {/* Corner ornaments */}
          <div className="absolute top-4 left-4 w-12 h-12 border-t-4 border-l-4 rounded-tl-lg" style={{ borderColor: '#2D5A8E' }} />
          <div className="absolute top-4 right-4 w-12 h-12 border-t-4 border-r-4 rounded-tr-lg" style={{ borderColor: '#2D5A8E' }} />
          <div className="absolute bottom-4 left-4 w-12 h-12 border-b-4 border-l-4 rounded-bl-lg" style={{ borderColor: '#2D5A8E' }} />
          <div className="absolute bottom-4 right-4 w-12 h-12 border-b-4 border-r-4 rounded-br-lg" style={{ borderColor: '#2D5A8E' }} />

          {/* Content */}
          <div className="text-center space-y-6 relative z-10">
            {/* Logo / org name */}
            <div>
              <p className="text-xs font-bold tracking-[0.3em] uppercase" style={{ color: '#7A9CC4' }}>
                Taiwan EFT Association
              </p>
              <h1 className="text-2xl font-black tracking-widest mt-1" style={{ color: '#1A3A5C' }}>
                臺灣EFT治療學會
              </h1>
            </div>

            {/* Divider */}
            <div className="flex items-center justify-center gap-3 py-2">
              <div className="h-px flex-1" style={{ background: '#2D5A8E' }} />
              <div className="w-2 h-2 rounded-full" style={{ background: '#2D5A8E' }} />
              <div className="h-px flex-1" style={{ background: '#2D5A8E' }} />
            </div>

            {/* Certificate type badge */}
            <div
              className="inline-block px-8 py-2 text-white text-sm font-black tracking-[0.2em] uppercase rounded-full"
              style={{ background: '#2D5A8E' }}
            >
              {type}
            </div>

            {/* Main title */}
            <div className="py-4">
              <h2
                className="text-3xl md:text-4xl font-black leading-tight tracking-tight"
                style={{ color: '#1A3A5C' }}
              >
                {title}
              </h2>
            </div>

            {/* Recipient */}
            <div className="py-4">
              <p className="text-sm tracking-widest" style={{ color: '#5A7A9C' }}>茲證明</p>
              <p
                className="text-3xl font-black mt-2 pb-2 border-b-2 inline-block min-w-[200px]"
                style={{ color: '#1A3A5C', borderColor: '#2D5A8E' }}
              >
                {recipient}
              </p>
              <p className="text-sm tracking-widest mt-2" style={{ color: '#5A7A9C' }}>已完成上列課程並通過審核</p>
            </div>

            {/* Divider */}
            <div className="flex items-center justify-center gap-3">
              <div className="h-px flex-1" style={{ background: '#C9D8E8' }} />
              <div className="w-1.5 h-1.5 rounded-full" style={{ background: '#7A9CC4' }} />
              <div className="h-px flex-1" style={{ background: '#C9D8E8' }} />
            </div>

            {/* Date and signatures */}
            <div className="flex justify-between items-end pt-4">
              <div className="text-left">
                <p className="text-xs font-bold tracking-widest" style={{ color: '#7A9CC4' }}>頒發日期</p>
                <p className="text-lg font-black mt-1" style={{ color: '#1A3A5C' }}>{date}</p>
              </div>
              <div
                className="text-3xl font-black opacity-10 select-none"
                style={{ color: '#2D5A8E', fontFamily: 'serif' }}
              >
                ✦
              </div>
              <div className="text-right">
                <p className="text-xs font-bold tracking-widest" style={{ color: '#7A9CC4' }}>頒發單位</p>
                <p className="text-sm font-black mt-1" style={{ color: '#1A3A5C' }}>{issuer}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
