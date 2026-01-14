
import React, { useState } from 'react';
import { Database, LinkItem, UserProfile } from '../types';
import { storageService } from '../services/storageService';
import { aiService } from '../services/geminiService';

interface AdminPanelProps {
  db: Database;
  onUpdate: () => void;
  onLogout: () => void;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ db, onUpdate, onLogout }) => {
  const [editingProfile, setEditingProfile] = useState<UserProfile>(db.profile);
  const [newLink, setNewLink] = useState({ title: '', url: '', imageUrl: '' });
  const [isAiLoading, setIsAiLoading] = useState(false);

  const handleSaveProfile = () => {
    storageService.updateProfile(editingProfile);
    onUpdate();
    alert('Hồ sơ đã được cập nhật!');
  };

  const handleAddLink = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLink.title || !newLink.url) return;

    const link: LinkItem = {
      id: Date.now().toString(),
      title: newLink.title,
      url: newLink.url,
      imageUrl: newLink.imageUrl || `https://picsum.photos/seed/${Date.now()}/100/100`,
      clickCount: 0,
      order: db.links.length
    };

    storageService.updateLinks([...db.links, link]);
    setNewLink({ title: '', url: '', imageUrl: '' });
    onUpdate();
  };

  const handleDeleteLink = (id: string) => {
    const filtered = db.links.filter(l => l.id !== id);
    storageService.updateLinks(filtered);
    onUpdate();
  };

  const handleAiOptimizeBio = async () => {
    setIsAiLoading(true);
    const newBio = await aiService.generateBio(editingProfile.bio, editingProfile.name);
    setEditingProfile({ ...editingProfile, bio: newBio });
    setIsAiLoading(false);
  };

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-8 pb-20">
      <header className="flex justify-between items-center bg-indigo-900/40 p-6 rounded-2xl glass">
        <div>
          <h1 className="text-2xl font-bold text-white">Quản trị viên: {db.profile.name}</h1>
          <p className="text-indigo-300 text-sm">Quản lý các liên kết và hồ sơ của bạn</p>
        </div>
        <button 
          onClick={onLogout}
          className="bg-red-500/20 hover:bg-red-500/40 text-red-200 px-4 py-2 rounded-lg border border-red-500/30 transition-all"
        >
          Đăng xuất
        </button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Profile Management */}
        <section className="glass p-6 rounded-2xl space-y-4">
          <h2 className="text-xl font-semibold border-b border-white/10 pb-2 flex items-center gap-2">
            <span>👤</span> Cập nhật Hồ sơ
          </h2>
          <div className="space-y-3">
            <div>
              <label className="text-xs text-gray-400 block mb-1">Họ tên</label>
              <input 
                type="text" 
                value={editingProfile.name}
                onChange={e => setEditingProfile({...editingProfile, name: e.target.value})}
                className="w-full bg-slate-800 border border-white/10 rounded-lg p-2 focus:ring-2 focus:ring-indigo-500 outline-none"
              />
            </div>
            <div>
              <label className="text-xs text-gray-400 block mb-1">Tiểu sử</label>
              <textarea 
                rows={3}
                value={editingProfile.bio}
                onChange={e => setEditingProfile({...editingProfile, bio: e.target.value})}
                className="w-full bg-slate-800 border border-white/10 rounded-lg p-2 focus:ring-2 focus:ring-indigo-500 outline-none"
              />
              <button 
                onClick={handleAiOptimizeBio}
                disabled={isAiLoading}
                className="mt-2 text-xs bg-indigo-500/20 hover:bg-indigo-500/30 text-indigo-300 px-2 py-1 rounded flex items-center gap-1 transition-all"
              >
                {isAiLoading ? '⌛ Đang tối ưu...' : '✨ Tối ưu bằng Gemini AI'}
              </button>
            </div>
            <button 
              onClick={handleSaveProfile}
              className="w-full bg-indigo-600 hover:bg-indigo-500 text-white py-2 rounded-lg font-medium transition-all"
            >
              Lưu thay đổi hồ sơ
            </button>
          </div>
        </section>

        {/* Analytics Summary */}
        <section className="glass p-6 rounded-2xl space-y-4">
          <h2 className="text-xl font-semibold border-b border-white/10 pb-2 flex items-center gap-2">
            <span>📊</span> Thống kê nhanh
          </h2>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-slate-800/50 p-4 rounded-xl border border-white/5 text-center">
              <span className="block text-2xl font-bold text-indigo-400">
                {db.links.reduce((acc, l) => acc + l.clickCount, 0)}
              </span>
              <span className="text-xs text-gray-400">Tổng lượt click</span>
            </div>
            <div className="bg-slate-800/50 p-4 rounded-xl border border-white/5 text-center">
              <span className="block text-2xl font-bold text-green-400">
                {db.links.length}
              </span>
              <span className="text-xs text-gray-400">Số liên kết</span>
            </div>
          </div>
          <div className="mt-4">
            <h3 className="text-sm font-medium mb-2">Link hiệu quả nhất:</h3>
            {[...db.links].sort((a,b) => b.clickCount - a.clickCount).slice(0, 3).map(link => (
              <div key={link.id} className="flex justify-between items-center text-xs py-1 border-b border-white/5">
                <span>{link.title}</span>
                <span className="font-bold text-indigo-400">{link.clickCount} clicks</span>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Link CRUD */}
      <section className="glass p-6 rounded-2xl space-y-6">
        <h2 className="text-xl font-semibold border-b border-white/10 pb-2">🔗 Quản lý danh sách Link</h2>
        
        <form onSubmit={handleAddLink} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end bg-slate-800/30 p-4 rounded-xl border border-white/5">
          <div className="md:col-span-1">
            <label className="text-xs text-gray-400 block mb-1">Tiêu đề sản phẩm</label>
            <input 
              placeholder="Ví dụ: Váy hoa mùa hè"
              value={newLink.title}
              onChange={e => setNewLink({...newLink, title: e.target.value})}
              className="w-full bg-slate-800 border border-white/10 rounded-lg p-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>
          <div className="md:col-span-1">
            <label className="text-xs text-gray-400 block mb-1">URL đích</label>
            <input 
              placeholder="https://shopee.vn/..."
              value={newLink.url}
              onChange={e => setNewLink({...newLink, url: e.target.value})}
              className="w-full bg-slate-800 border border-white/10 rounded-lg p-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>
          <div className="md:col-span-1">
            <label className="text-xs text-gray-400 block mb-1">Ảnh (URL)</label>
            <input 
              placeholder="https://..."
              value={newLink.imageUrl}
              onChange={e => setNewLink({...newLink, imageUrl: e.target.value})}
              className="w-full bg-slate-800 border border-white/10 rounded-lg p-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>
          <button 
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-500 text-white py-2 rounded-lg font-medium text-sm transition-all shadow-lg"
          >
            Thêm Link mới
          </button>
        </form>

        <div className="space-y-3">
          {db.links.map(link => (
            <div key={link.id} className="flex items-center gap-4 bg-slate-800/50 p-4 rounded-xl border border-white/5 group hover:border-indigo-500/30 transition-all">
              <img src={link.imageUrl} alt="" className="w-12 h-12 rounded-lg object-cover bg-slate-700" />
              <div className="flex-1 min-w-0">
                <h4 className="font-medium text-sm truncate">{link.title}</h4>
                <p className="text-xs text-gray-500 truncate">{link.url}</p>
                <span className="text-[10px] uppercase font-bold text-indigo-400">{link.clickCount} Lượt click</span>
              </div>
              <div className="flex gap-2">
                 <button 
                  onClick={() => handleDeleteLink(link.id)}
                  className="p-2 text-red-400 hover:bg-red-400/10 rounded-lg transition-all"
                >
                  🗑️
                </button>
              </div>
            </div>
          ))}
          {db.links.length === 0 && (
            <div className="text-center py-10 text-gray-500 italic">Chưa có liên kết nào. Hãy thêm một cái ở trên!</div>
          )}
        </div>
      </section>
    </div>
  );
};

export default AdminPanel;
