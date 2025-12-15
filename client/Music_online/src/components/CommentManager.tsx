import { useState, useEffect } from 'react';
import { Search, Trash2, Music, User, Calendar, MessageCircle, Flag, CheckCircle, XCircle } from 'lucide-react';

interface Comment {
  postId: number;
  id: number;
  user: string;
  songTitle: string;
  content: string;
  date: string;
  likes: number;
  status: 'approved' | 'pending' | 'flagged' | 'removed';
  reports?: number;
}

export default function  CommentManager() {
  const [comments, setComments] = useState<Comment[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'approved' | 'pending' | 'flagged' | 'removed'>('all');

  useEffect(() => {
    fetch("http://localhost:8080/comment")
      .then(res => res.json())
      .then(data => setComments(data))
      .catch(err => console.error("Lỗi tải comments:", err));
  }, []);

  const filteredComments = comments.filter(comment => {
    const matchesSearch =
      comment.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
      comment.songTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
      comment.content.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = filterStatus === 'all' || comment.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const handleApprove = (id: number) => {
    setComments(comments.map(comment =>
      comment.id === id ? { ...comment, status: 'approved' } : comment
    ));
  };

  const handleRemove = (id: number) => {
    if (confirm('Bạn có chắc chắn muốn xóa bình luận này?')) {
      setComments(comments.map(comment =>
        comment.id === id ? { ...comment, status: 'removed' } : comment
      ));
    }
  };

  const handleDelete = (id: number) => {
    if (confirm('Bạn có chắc chắn muốn xóa vĩnh viễn bình luận này?')) {
      setComments(comments.filter(comment => comment.id !== id));
    }
  };

  const getStatusBadge = (status: string) => {
    const badges = {
      approved: { bg: 'bg-green-500/20', text: 'text-green-400', label: 'Đã duyệt' },
      pending: { bg: 'bg-yellow-500/20', text: 'text-yellow-400', label: 'Chờ duyệt' },
      flagged: { bg: 'bg-red-500/20', text: 'text-red-400', label: 'Bị báo cáo' },
      removed: { bg: 'bg-gray-500/20', text: 'text-gray-400', label: 'Đã xóa' },
    };
    const badge = badges[status as keyof typeof badges];
    return (
      <span className={`px-3 py-1 rounded-full text-xs ${badge.bg} ${badge.text}`}>
        {badge.label}
      </span>
    );
  };

  const approvedCount = comments.filter(c => c.status === 'approved').length;
  const pendingCount = comments.filter(c => c.status === 'pending').length;
  const flaggedCount = comments.filter(c => c.status === 'flagged').length;
  const removedCount = comments.filter(c => c.status === 'removed').length;

  return (
    <div className="p-6 bg-[#14182A] min-h-screen">
      <div className="mb-6">
        <h2 className="text-2xl text-white mb-2">Quản lý Bình luận</h2>
        <p className="text-gray-400">Xem xét và quản lý bình luận của người dùng</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-[#1A1F3A] p-4 rounded-lg border border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Đã duyệt</p>
              <p className="text-2xl text-green-400 mt-1">{approvedCount}</p>
            </div>
            <CheckCircle className="text-green-400" size={32} />
          </div>
        </div>

        <div className="bg-[#1A1F3A] p-4 rounded-lg border border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Chờ duyệt</p>
              <p className="text-2xl text-yellow-400 mt-1">{pendingCount}</p>
            </div>
            <MessageCircle className="text-yellow-400" size={32} />
          </div>
        </div>

        <div className="bg-[#1A1F3A] p-4 rounded-lg border border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Bị báo cáo</p>
              <p className="text-2xl text-red-400 mt-1">{flaggedCount}</p>
            </div>
            <Flag className="text-red-400" size={32} />
          </div>
        </div>

        <div className="bg-[#1A1F3A] p-4 rounded-lg border border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Đã xóa</p>
              <p className="text-2xl text-gray-400 mt-1">{removedCount}</p>
            </div>
            <XCircle className="text-gray-400" size={32} />
          </div>
        </div>
      </div>

      {/* Filters + Search */}
      <div className="bg-[#1A1F3A] p-4 rounded-lg border border-gray-700 mb-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Tìm kiếm theo người dùng, bài hát hoặc nội dung..."
              className="w-full pl-10 pr-4 py-2 bg-[#14182A] border border-gray-600 rounded-lg text-white placeholder-gray-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="flex gap-2 flex-wrap">
            <button
              onClick={() => setFilterStatus('all')}
              className={`px-4 py-2 rounded-lg ${
                filterStatus === 'all' ? 'bg-blue-600 text-white' : 'bg-[#14182A] text-gray-400 hover:bg-gray-700'
              }`}
            >
              Tất cả
            </button>
            <button
              onClick={() => setFilterStatus('approved')}
              className={`px-4 py-2 rounded-lg ${
                filterStatus === 'approved' ? 'bg-green-600 text-white' : 'bg-[#14182A] text-gray-400 hover:bg-gray-700'
              }`}
            >
              Đã duyệt
            </button>
            <button
              onClick={() => setFilterStatus('pending')}
              className={`px-4 py-2 rounded-lg ${
                filterStatus === 'pending' ? 'bg-yellow-600 text-white' : 'bg-[#14182A] text-gray-400 hover:bg-gray-700'
              }`}
            >
              Chờ duyệt
            </button>
            <button
              onClick={() => setFilterStatus('flagged')}
              className={`px-4 py-2 rounded-lg ${
                filterStatus === 'flagged' ? 'bg-red-600 text-white' : 'bg-[#14182A] text-gray-400 hover:bg-gray-700'
              }`}
            >
              Bị báo cáo
            </button>
          </div>
        </div>
      </div>

      {/* Comments List */}
      <div className="bg-[#1A1F3A] rounded-lg border border-gray-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#14182A] border-b border-gray-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs text-gray-400 uppercase">Người dùng</th>
                <th className="px-6 py-3 text-left text-xs text-gray-400 uppercase">Bài hát</th>
                <th className="px-6 py-3 text-left text-xs text-gray-400 uppercase">Nội dung</th>
                <th className="px-6 py-3 text-left text-xs text-gray-400 uppercase">Ngày</th>
                <th className="px-6 py-3 text-left text-xs text-gray-400 uppercase">Thích</th>
                <th className="px-6 py-3 text-left text-xs text-gray-400 uppercase">Trạng thái</th>
                <th className="px-6 py-3 text-center text-xs text-gray-400 uppercase">Thao tác</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-700">
              {filteredComments.map((comment) => (
                <tr key={comment.id} className="hover:bg-[#14182A] transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-gray-300">
                      <User size={16} />
                      {comment.user}
                    </div>
                  </td>

                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-gray-300">
                      <Music size={16} className="text-blue-400" />
                      {comment.songTitle}
                    </div>
                  </td>

                  <td className="px-6 py-4">
                    <div className="text-white max-w-md">
                      <p className="line-clamp-2">{comment.content}</p>

                      {comment.reports && comment.reports > 0 && (
                        <div className="flex items-center gap-1 mt-1 text-red-400 text-xs">
                          <Flag size={12} />
                          {comment.reports} báo cáo
                        </div>
                      )}
                    </div>
                  </td>

                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-gray-400 text-sm">
                      <Calendar size={16} />
                      {comment.date}
                    </div>
                  </td>

                  <td className="px-6 py-4 text-gray-300">{comment.likes}</td>

                  <td className="px-6 py-4">{getStatusBadge(comment.status)}</td>

                  <td className="px-6 py-4">
                    <div className="flex gap-2 justify-center">
                      {comment.status !== 'approved' && comment.status !== 'removed' && (
                        <button
                          onClick={() => handleApprove(comment.id)}
                          className="p-2 hover:bg-green-600/20 text-green-400 rounded-lg"
                        >
                          <CheckCircle size={18} />
                        </button>
                      )}

                      {comment.status !== 'removed' && (
                        <button
                          onClick={() => handleRemove(comment.id)}
                          className="p-2 hover:bg-red-600/20 text-red-400 rounded-lg"
                        >
                          <XCircle size={18} />
                        </button>
                      )}

                      <button
                        onClick={() => handleDelete(comment.id)}
                        className="p-2 hover:bg-red-600/20 text-red-400 rounded-lg"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>

        {filteredComments.length === 0 && (
          <div className="text-center py-12 text-gray-400">
            Không tìm thấy bình luận nào
          </div>
        )}
      </div>
    </div>
  );
}