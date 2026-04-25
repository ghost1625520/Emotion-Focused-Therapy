import React, { useState, useEffect } from 'react';
import { Settings, Save, Shield, Globe, Bell, Mail, Key, Eye, EyeOff, Check, Lock } from 'lucide-react';
import { dataService, PageContent } from '../../lib/dataService';
import { useAuth } from '../../hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import { cn } from '../../lib/utils';

const NOTIF_SETTINGS_KEY = 'admin_notification_settings';
const API_KEYS_KEY = 'admin_api_keys';

interface NotifItem {
  id: string;
  label: string;
  description: string;
  enabled: boolean;
}

interface ApiKeyItem {
  id: string;
  label: string;
  value: string;
  editing: boolean;
  draft: string;
  visible: boolean;
}

function loadNotifSettings(): NotifItem[] {
  try {
    const raw = localStorage.getItem(NOTIF_SETTINGS_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return [
    { id: 'new_application', label: '新會員入會申請時', description: '當獲取新申請案時立即發送電子郵件通知秘書處', enabled: true },
    { id: 'course_quota', label: '課程名額剩下 10% 時', description: '自動提醒課程管理員進行推廣或結業準備', enabled: false },
    { id: 'system_error', label: '系統發生異常報錯時', description: '將系統層級錯誤即時同步至開發維護團隊', enabled: true },
  ];
}

function saveNotifSettings(items: NotifItem[]) {
  localStorage.setItem(NOTIF_SETTINGS_KEY, JSON.stringify(items));
}

function loadApiKeys(): ApiKeyItem[] {
  try {
    const raw = localStorage.getItem(API_KEYS_KEY);
    if (raw) {
      const saved = JSON.parse(raw);
      return saved.map((k: ApiKeyItem) => ({ ...k, editing: false, visible: false }));
    }
  } catch {}
  return [
    { id: 'firebase', label: 'Firebase Project ID', value: 't-eft-association-prod', editing: false, draft: '', visible: false },
    { id: 'gmaps', label: 'Google Maps API Key', value: 'AIzaSyA_****************', editing: false, draft: '', visible: false },
  ];
}

function saveApiKeys(keys: ApiKeyItem[]) {
  localStorage.setItem(API_KEYS_KEY, JSON.stringify(keys));
}

export function SystemSettings() {
  const { hasPermission, loading } = useAuth();
  const navigate = useNavigate();
  const [content, setContent] = useState<PageContent[]>([]);
  const [activeTab, setActiveTab] = useState<'general' | 'auth' | 'notification'>('general');
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [twoFAEnabled, setTwoFAEnabled] = useState(true);
  const [notifItems, setNotifItems] = useState<NotifItem[]>(loadNotifSettings);
  const [apiKeys, setApiKeys] = useState<ApiKeyItem[]>(loadApiKeys);

  const [pwForm, setPwForm] = useState({ current: '', next: '', confirm: '' });
  const [pwShowCurrent, setPwShowCurrent] = useState(false);
  const [pwShowNext, setPwShowNext] = useState(false);
  const [pwSaving, setPwSaving] = useState(false);
  const [pwMessage, setPwMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  useEffect(() => {
    if (!loading && !hasPermission('manageSettings')) {
      navigate('/admin/dashboard');
    }
  }, [hasPermission, loading, navigate]);

  useEffect(() => {
    const fetchContent = async () => {
      try {
        const data = await dataService.getContent();
        setContent(data);
      } catch (err) {
        console.error('Failed to fetch system content:', err);
      }
    };
    fetchContent();
  }, []);

  const handleContentUpdate = (id: string, value: string) => {
    setContent(prev => prev.map(c => c.id === id ? { ...c, value } : c));
  };

  const handleSave = async () => {
    try {
      await Promise.all(content.map(item => dataService.saveContent(item)));
      saveNotifSettings(notifItems);
      saveApiKeys(apiKeys);
      setMessage({ type: 'success', text: '所有系統設定已成功儲存' });
      await dataService.logActivity({ 
        action: '更新系統核心設定與 API 金鑰', 
        module: 'System', 
        status: 'success' 
      });
      setTimeout(() => setMessage(null), 3000);
    } catch (err) {
      setMessage({ type: 'error', text: '儲存失敗，請再試一次' });
    }
  };

  const toggleNotif = (id: string) => {
    setNotifItems(prev => prev.map(n => n.id === id ? { ...n, enabled: !n.enabled } : n));
  };

  const startEditKey = (id: string) => {
    setApiKeys(prev => prev.map(k => k.id === id ? { ...k, editing: true, draft: k.value } : k));
  };

  const confirmEditKey = (id: string) => {
    setApiKeys(prev => prev.map(k => k.id === id ? { ...k, editing: false, value: k.draft } : k));
  };

  const cancelEditKey = (id: string) => {
    setApiKeys(prev => prev.map(k => k.id === id ? { ...k, editing: false, draft: '' } : k));
  };

  const toggleKeyVisibility = (id: string) => {
    setApiKeys(prev => prev.map(k => k.id === id ? { ...k, visible: !k.visible } : k));
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (pwForm.next !== pwForm.confirm) {
      setPwMessage({ type: 'error', text: '新密碼與確認密碼不相符' });
      return;
    }
    if (pwForm.next.length < 8) {
      setPwMessage({ type: 'error', text: '新密碼至少需要 8 個字元' });
      return;
    }
    setPwSaving(true);
    setPwMessage(null);
    try {
      await dataService.updateAdminPassword(pwForm.current, pwForm.next);
      setPwMessage({ type: 'success', text: '密碼已成功更新，下次登入請使用新密碼' });
      setPwForm({ current: '', next: '', confirm: '' });
      await dataService.logActivity({ action: '管理員修改登入密碼', module: 'System', status: 'success' });
    } catch (err: any) {
      setPwMessage({ type: 'error', text: err.message || '密碼更新失敗，請稍後再試' });
    } finally {
      setPwSaving(false);
    }
  };

  const generalSettings = content.filter(c => c.section === '全域設定');

  return (
    <div className="space-y-10">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-black text-deep flex items-center gap-4 tracking-tight">
            <Settings className="text-accent" size={32} /> 系統核心設定
          </h1>
          <p className="text-muted font-medium mt-1">管理網站全域參數、認證密鑰與通知偏好</p>
        </div>
        <button
          onClick={handleSave}
          className="flex items-center gap-2 px-10 py-5 bg-primary text-white font-black rounded-2xl hover:bg-primary-dark transition-all shadow-xl shadow-primary/20 uppercase tracking-widest text-xs"
        >
          <Save size={18} /> 儲存所有變更
        </button>
      </div>

      {message && (
        <div className={cn(
          "p-6 rounded-[2rem] font-black text-center border uppercase tracking-widest text-[10px]",
          message.type === 'success'
            ? "bg-green-50 text-green-600 border-green-100 shadow-sm"
            : "bg-red-50 text-red-600 border-red-100 shadow-sm"
        )}>
          {message.text}
        </div>
      )}

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Sidebar Tabs */}
        <div className="lg:w-1/4 space-y-4">
          {[
            { id: 'general',      label: '基礎設定',   icon: Globe  },
            { id: 'auth',         label: '安全與權限', icon: Shield },
            { id: 'notification', label: '郵件與通知', icon: Mail   },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as typeof activeTab)}
              className={cn(
                "w-full flex items-center gap-4 p-6 rounded-[2rem] transition-all font-black text-xs uppercase tracking-widest border border-transparent",
                activeTab === tab.id
                  ? "bg-white text-primary border-border shadow-xl"
                  : "text-muted hover:bg-secondary/50"
              )}
            >
              <tab.icon size={18} />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="lg:w-3/4 bg-white p-12 rounded-[4rem] border border-border shadow-sm">

          {/* === General === */}
          {activeTab === 'general' && (
            <div className="space-y-12">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                {generalSettings.map((item) => (
                  <div key={item.id} className="space-y-4 group">
                    <div className="flex justify-between items-center px-2">
                      <label className="text-[10px] font-black text-muted uppercase tracking-widest">{item.label}</label>
                      <span className="text-[10px] font-mono font-bold text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity">#{item.key}</span>
                    </div>
                    {item.type === 'textarea' ? (
                      <textarea
                        value={item.value}
                        onChange={(e) => handleContentUpdate(item.id, e.target.value)}
                        className="w-full px-8 py-5 bg-secondary/30 border border-border rounded-3xl outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary transition-all font-medium text-content resize-none h-32"
                      />
                    ) : (
                      <div className="relative">
                        <input
                          type="text"
                          value={item.value}
                          onChange={(e) => handleContentUpdate(item.id, e.target.value)}
                          className="w-full px-8 py-5 bg-secondary/30 border border-border rounded-2xl outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary transition-all font-black text-deep tracking-tight"
                        />
                        {item.type === 'image' && item.value && (
                          <div className="absolute right-4 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg overflow-hidden border border-border bg-white">
                            <img src={item.value} alt="Logo" className="w-full h-full object-contain" />
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* === Auth === */}
          {activeTab === 'auth' && (
            <div className="space-y-10">
              {/* API Keys */}
              <div className="p-10 bg-ivory rounded-[3rem] border border-border">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 bg-primary text-white rounded-2xl flex items-center justify-center">
                    <Key size={20} />
                  </div>
                  <div>
                    <h4 className="text-lg font-black text-deep tracking-tight">API 端點與金鑰</h4>
                    <p className="text-xs text-muted font-bold uppercase tracking-widest">系統敏感資訊配置</p>
                  </div>
                </div>
                <div className="space-y-6">
                  {apiKeys.map(key => (
                    <div key={key.id} className="space-y-2">
                      <label className="text-[10px] font-black text-muted uppercase tracking-widest">{key.label}</label>
                      {key.editing ? (
                        <div className="flex gap-3">
                          <input
                            type="text"
                            value={key.draft}
                            onChange={e => setApiKeys(prev => prev.map(k => k.id === key.id ? { ...k, draft: e.target.value } : k))}
                            className="flex-grow p-4 bg-white border-2 border-primary rounded-xl font-mono text-xs outline-none"
                            autoFocus
                          />
                          <button
                            onClick={() => confirmEditKey(key.id)}
                            className="px-4 bg-green-500 text-white rounded-xl text-xs font-black uppercase tracking-widest flex items-center gap-1 hover:bg-green-600 transition-all"
                          >
                            <Check size={14} /> 確認
                          </button>
                          <button
                            onClick={() => cancelEditKey(key.id)}
                            className="px-4 bg-secondary text-muted rounded-xl text-xs font-black uppercase tracking-widest hover:bg-border transition-all"
                          >
                            取消
                          </button>
                        </div>
                      ) : (
                        <div className="flex gap-3">
                          <div className="relative flex-grow">
                            <input
                              type={key.visible ? 'text' : 'password'}
                              value={key.value}
                              readOnly
                              className="w-full p-4 bg-white border border-border rounded-xl font-mono text-xs pr-12"
                            />
                            <button
                              onClick={() => toggleKeyVisibility(key.id)}
                              className="absolute right-4 top-1/2 -translate-y-1/2 text-muted hover:text-primary transition-colors"
                            >
                              {key.visible ? <EyeOff size={16} /> : <Eye size={16} />}
                            </button>
                          </div>
                          <button
                            onClick={() => startEditKey(key.id)}
                            className="px-6 bg-primary text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-primary-dark transition-all"
                          >
                            更新
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* 2FA Toggle */}
              <div className="flex items-center justify-between p-8 border border-border rounded-3xl">
                <div>
                  <h5 className="font-black text-deep tracking-tight">雙重認證 (2FA)</h5>
                  <p className="text-xs text-muted">所有管理員登入時強制進行雙重認證</p>
                </div>
                <button
                  onClick={() => setTwoFAEnabled(v => !v)}
                  className={cn(
                    "w-14 h-8 rounded-full relative p-1 transition-all duration-300",
                    twoFAEnabled ? "bg-green-500" : "bg-slate-200"
                  )}
                >
                  <div className={cn(
                    "w-6 h-6 bg-white rounded-full shadow-sm transition-all duration-300",
                    twoFAEnabled ? "translate-x-6" : "translate-x-0"
                  )} />
                </button>
              </div>

              {/* Change Password */}
              <div className="p-10 bg-ivory rounded-[3rem] border border-border">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 bg-deep text-white rounded-2xl flex items-center justify-center">
                    <Lock size={20} />
                  </div>
                  <div>
                    <h4 className="text-lg font-black text-deep tracking-tight">修改管理員密碼</h4>
                    <p className="text-xs text-muted font-bold uppercase tracking-widest">變更後立即生效</p>
                  </div>
                </div>

                {pwMessage && (
                  <div className={cn(
                    "mb-6 p-5 rounded-2xl font-black text-xs uppercase tracking-widest border",
                    pwMessage.type === 'success'
                      ? "bg-green-50 text-green-600 border-green-100"
                      : "bg-red-50 text-red-600 border-red-100"
                  )}>
                    {pwMessage.text}
                  </div>
                )}

                <form onSubmit={handleChangePassword} className="space-y-6">
                  {/* Current password */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-muted uppercase tracking-widest">目前密碼</label>
                    <div className="relative">
                      <input
                        type={pwShowCurrent ? 'text' : 'password'}
                        value={pwForm.current}
                        onChange={e => setPwForm(p => ({ ...p, current: e.target.value }))}
                        required
                        placeholder="請輸入目前使用的密碼"
                        className="w-full px-6 py-4 pr-14 bg-white border border-border rounded-2xl outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary font-medium text-content"
                      />
                      <button type="button" onClick={() => setPwShowCurrent(v => !v)}
                        className="absolute right-5 top-1/2 -translate-y-1/2 text-muted hover:text-primary transition-colors">
                        {pwShowCurrent ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </div>
                  </div>

                  {/* New password */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-muted uppercase tracking-widest">新密碼 (至少 8 碼)</label>
                    <div className="relative">
                      <input
                        type={pwShowNext ? 'text' : 'password'}
                        value={pwForm.next}
                        onChange={e => setPwForm(p => ({ ...p, next: e.target.value }))}
                        required
                        minLength={8}
                        placeholder="請輸入新密碼"
                        className="w-full px-6 py-4 pr-14 bg-white border border-border rounded-2xl outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary font-medium text-content"
                      />
                      <button type="button" onClick={() => setPwShowNext(v => !v)}
                        className="absolute right-5 top-1/2 -translate-y-1/2 text-muted hover:text-primary transition-colors">
                        {pwShowNext ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </div>
                  </div>

                  {/* Confirm password */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-muted uppercase tracking-widest">確認新密碼</label>
                    <input
                      type="password"
                      value={pwForm.confirm}
                      onChange={e => setPwForm(p => ({ ...p, confirm: e.target.value }))}
                      required
                      placeholder="再次輸入新密碼"
                      className={cn(
                        "w-full px-6 py-4 bg-white border rounded-2xl outline-none focus:ring-4 focus:ring-primary/5 font-medium text-content transition-colors",
                        pwForm.confirm && pwForm.next !== pwForm.confirm
                          ? "border-red-300 focus:border-red-400"
                          : "border-border focus:border-primary"
                      )}
                    />
                    {pwForm.confirm && pwForm.next !== pwForm.confirm && (
                      <p className="text-[10px] text-red-500 font-black uppercase tracking-widest pl-2">密碼不相符</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={pwSaving || (!!pwForm.confirm && pwForm.next !== pwForm.confirm)}
                    className="w-full py-4 bg-deep text-white font-black rounded-2xl hover:bg-primary transition-all shadow-lg disabled:opacity-50 uppercase tracking-widest text-xs flex items-center justify-center gap-2"
                  >
                    {pwSaving ? (
                      <><div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> 更新中...</>
                    ) : (
                      <><Lock size={16} /> 確認更新密碼</>
                    )}
                  </button>
                </form>
              </div>
            </div>
          )}

          {/* === Notifications === */}
          {activeTab === 'notification' && (
            <div className="space-y-10">
              <div className="space-y-6">
                <h4 className="text-lg font-black text-deep tracking-tight flex items-center gap-2">
                  <Bell className="text-primary" size={20} /> 管理員提醒通知
                </h4>
                <div className="space-y-4">
                  {notifItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between p-6 bg-secondary/30 rounded-[2rem] border border-border"
                    >
                      <div className="max-w-md">
                        <h6 className="text-sm font-black text-deep mb-1 tracking-tight">{item.label}</h6>
                        <p className="text-xs text-muted">{item.description}</p>
                      </div>
                      <button
                        onClick={() => toggleNotif(item.id)}
                        className={cn(
                          "w-12 h-7 rounded-full relative p-1 transition-all duration-300 shrink-0",
                          item.enabled ? "bg-primary" : "bg-slate-200"
                        )}
                      >
                        <div className={cn(
                          "w-5 h-5 bg-white rounded-full shadow-sm transition-all duration-300",
                          item.enabled ? "translate-x-5" : "translate-x-0"
                        )} />
                      </button>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-muted font-medium px-2">
                  * 變更通知設定後請點擊「儲存所有變更」以永久保存。
                </p>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
