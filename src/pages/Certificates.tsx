import { Award, Download, ArrowLeft, Clock, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';

interface Certificate {
  id: string;
  title: string;
  date: string;
  issuer: string;
  type: string;
  recipient?: string;
}

const mockCertificates: Certificate[] = [
  {
    id: 'cert1',
    title: 'EFT 基礎認證課程 (Level 1) 結業證書',
    date: '2025-12-20',
    issuer: '臺灣EFT治療學會',
    type: '結業證書',
    recipient: '學員姓名',
  },
  {
    id: 'cert2',
    title: '情緒調節與依附重建專題 研習證明',
    date: '2026-01-15',
    issuer: '臺灣EFT治療學會',
    type: '研習證明',
    recipient: '學員姓名',
  },
];

export function Certificates() {
  const handleDownload = (cert: Certificate) => {
    const params = new URLSearchParams({
      title: cert.title,
      date: cert.date,
      type: cert.type,
      issuer: cert.issuer,
      recipient: cert.recipient || '學員',
    });
    window.open(`/certificates/print/${cert.id}?${params.toString()}`, '_blank');
  };

  return (
    <div className="pt-20 pb-24 bg-ivory min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          to="/portal"
          className="flex items-center gap-2 text-muted hover:text-primary font-black mb-8 transition-colors uppercase tracking-widest text-xs"
        >
          <ArrowLeft size={16} /> 返回個人儀表板
        </Link>

        <div className="bg-white p-12 md:p-20 rounded-[4rem] shadow-2xl border border-border">
          <div className="flex items-center gap-6 mb-12">
            <div className="w-20 h-20 bg-accent text-white rounded-3xl flex items-center justify-center shadow-lg shadow-accent/20">
              <Award size={36} />
            </div>
            <div>
              <h1 className="text-4xl font-black text-deep mb-2 tracking-tight">完訓證書管理</h1>
              <p className="text-muted font-medium">您可以在此查看並下載已完成課程的電子證書</p>
            </div>
          </div>

          {mockCertificates.length === 0 ? (
            <div className="text-center py-24 bg-secondary rounded-[3rem] border-4 border-dashed border-border">
              <Award size={64} className="text-muted/20 mx-auto mb-6" />
              <p className="text-muted font-black text-xl tracking-tight">目前尚無可下載的證書</p>
            </div>
          ) : (
            <div className="space-y-6">
              {mockCertificates.map((cert) => (
                <div
                  key={cert.id}
                  className="p-8 bg-secondary border border-border rounded-[2.5rem] hover:shadow-xl transition-all flex flex-col md:flex-row justify-between items-center gap-6 shadow-sm"
                >
                  <div className="flex items-center gap-6">
                    <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-primary shadow-sm border border-border">
                      <FileText size={32} />
                    </div>
                    <div>
                      <h3 className="text-xl font-black text-deep mb-1 tracking-tight">{cert.title}</h3>
                      <div className="flex items-center gap-4 text-[10px] text-muted font-black uppercase tracking-widest">
                        <span className="flex items-center gap-1">
                          <Clock size={14} /> 頒發日期: {cert.date}
                        </span>
                        <span className="w-1.5 h-1.5 bg-border rounded-full" />
                        <span>{cert.type}</span>
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => handleDownload(cert)}
                    className="flex items-center gap-2 px-8 py-4 bg-primary text-white font-black rounded-2xl hover:shadow-lg hover:bg-primary-dark transition-all uppercase tracking-widest text-xs"
                  >
                    <Download size={20} /> 下載 PDF
                  </button>
                </div>
              ))}
            </div>
          )}

          <div className="mt-16 p-10 bg-secondary rounded-[3rem] border border-border shadow-inner">
            <h4 className="font-black text-primary mb-6 uppercase tracking-widest text-xs">證書說明</h4>
            <ul className="space-y-4 text-sm text-content font-medium">
              <li className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 bg-accent rounded-full mt-1.5 shrink-0" />
                電子證書與紙本證書具同等效力。
              </li>
              <li className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 bg-accent rounded-full mt-1.5 shrink-0" />
                若課程包含協會認證時數，證書將於課程結束後 14 個工作天內核發。
              </li>
              <li className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 bg-accent rounded-full mt-1.5 shrink-0" />
                如有證書資訊錯誤，請聯繫學會秘書處進行更正。
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
