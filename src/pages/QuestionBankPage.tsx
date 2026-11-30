import { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Filter, Search } from 'lucide-react';
import type {
  PdfTarget,
  Question,
  QuestionOrigin,
  QuestionType,
  StudyProgress,
  VerificationStatus,
} from '../types';
import { QuestionCard } from '../components/QuestionCard';

interface QuestionBankPageProps {
  questions: Question[];
  progress: StudyProgress;
  onToggleFavorite: (id: string) => void;
  onRecordAnswer: (id: string, isCorrect: boolean, selectedIndex?: number) => void;
  onOpenPdf: (target: PdfTarget) => void;
}

const PAGE_SIZE = 15;

export function QuestionBankPage({
  questions,
  progress,
  onToggleFavorite,
  onRecordAnswer,
  onOpenPdf,
}: QuestionBankPageProps) {
  const [search, setSearch] = useState('');
  const [chapter, setChapter] = useState<number | 'all'>('all');
  const [topic, setTopic] = useState<string>('all');
  const [type, setType] = useState<QuestionType | 'all'>('all');
  const [origin, setOrigin] = useState<QuestionOrigin | 'all'>('all');
  const [verification, setVerification] = useState<VerificationStatus | 'all'>('all');
  const [status, setStatus] = useState<'all' | 'favorite' | 'wrong' | 'unanswered'>('all');
  const [page, setPage] = useState(1);

  const verificationCounts = useMemo(
    () => ({
      verified: questions.filter((q) => q.verificationStatus === 'verified').length,
      conflict: questions.filter((q) => q.verificationStatus === 'conflict').length,
      unverified: questions.filter((q) => q.verificationStatus === 'unverified').length,
    }),
    [questions]
  );

  const topics = useMemo(() => {
    const set = new Set<string>();
    questions.forEach((q) => {
      if (chapter === 'all' || q.chapter === chapter) {
        set.add(q.topic);
      }
    });
    return Array.from(set).sort();
  }, [questions, chapter]);

  const filtered = useMemo(() => {
    const qText = search.trim().toLowerCase();
    return questions.filter((q) => {
      if (chapter !== 'all' && q.chapter !== chapter) return false;
      if (topic !== 'all' && q.topic !== topic) return false;
      if (type !== 'all' && q.type !== type) return false;
      if (origin !== 'all' && q.origin !== origin) return false;
      if (verification !== 'all' && q.verificationStatus !== verification) return false;
      if (status === 'favorite' && !progress.favoriteIds.includes(q.id)) return false;
      if (status === 'wrong' && !progress.wrongIds.includes(q.id)) return false;
      if (status === 'unanswered' && progress.answered[q.id]) return false;
      if (qText) {
        const hay = `${q.question} ${q.options.join(' ')} ${q.topic} ${q.explanation}`.toLowerCase();
        if (!hay.includes(qText)) return false;
      }
      return true;
    });
  }, [questions, chapter, topic, type, origin, verification, status, search, progress]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageItems = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const resetFilters = () => {
    setSearch('');
    setChapter('all');
    setTopic('all');
    setType('all');
    setOrigin('all');
    setVerification('all');
    setStatus('all');
    setPage(1);
  };

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
          Ngân hàng câu hỏi
        </h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Đáp án được ẩn mặc định — chọn phương án hoặc nhấn &ldquo;Xem đáp án&rdquo; để kiểm tra và
          đối chiếu nguồn PDF gốc.
        </p>
      </div>

      {/* Filter Panel */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 space-y-3">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Tìm kiếm câu hỏi, phương án hoặc từ khóa (VD: RSA, SYN Flood, CIA, Bell-LaPadula)..."
            className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-6 gap-2.5">
          <select
            value={chapter}
            onChange={(e) => {
              const val = e.target.value === 'all' ? 'all' : Number(e.target.value);
              setChapter(val);
              setTopic('all');
              setPage(1);
            }}
            className="text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-2.5 py-2 text-slate-700 dark:text-slate-200"
          >
            <option value="all">Tất cả chương (1–6)</option>
            {[1, 2, 3, 4, 5, 6].map((c) => (
              <option key={c} value={c}>
                Chương {c}
              </option>
            ))}
          </select>

          <select
            value={topic}
            onChange={(e) => {
              setTopic(e.target.value);
              setPage(1);
            }}
            className="text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-2.5 py-2 text-slate-700 dark:text-slate-200"
          >
            <option value="all">Tất cả chủ đề</option>
            {topics.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>

          <select
            value={type}
            onChange={(e) => {
              setType(e.target.value as QuestionType | 'all');
              setPage(1);
            }}
            className="text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-2.5 py-2 text-slate-700 dark:text-slate-200"
          >
            <option value="all">Mọi dạng câu hỏi</option>
            <option value="mcq">Trắc nghiệm nhiều lựa chọn</option>
            <option value="true_false">Đúng / Sai</option>
            <option value="essay">Tự luận</option>
          </select>

          <select
            value={origin}
            onChange={(e) => {
              setOrigin(e.target.value as QuestionOrigin | 'all');
              setPage(1);
            }}
            className="text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-2.5 py-2 text-slate-700 dark:text-slate-200"
          >
            <option value="all">Mọi nguồn câu hỏi</option>
            <option value="extracted">Trích từ đề gốc</option>
            <option value="compiled">Biên soạn từ giáo trình</option>
          </select>

          <select
            value={verification}
            onChange={(e) => {
              setVerification(e.target.value as VerificationStatus | 'all');
              setPage(1);
            }}
            className="text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-2.5 py-2 text-slate-700 dark:text-slate-200"
          >
            <option value="all">Mọi trạng thái xác minh</option>
            <option value="verified">Đã xác minh ({verificationCounts.verified})</option>
            <option value="conflict">Có mâu thuẫn / Lỗi đề ({verificationCounts.conflict})</option>
            <option value="unverified">Chưa đủ căn cứ ({verificationCounts.unverified})</option>
          </select>

          <select
            value={status}
            onChange={(e) => {
              setStatus(e.target.value as typeof status);
              setPage(1);
            }}
            className="text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-2.5 py-2 text-slate-700 dark:text-slate-200"
          >
            <option value="all">Mọi trạng thái</option>
            <option value="unanswered">Chưa làm</option>
            <option value="favorite">Yêu thích ({progress.favoriteIds.length})</option>
            <option value="wrong">Đã làm sai ({progress.wrongIds.length})</option>
          </select>
        </div>

        <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 pt-1">
          <span className="inline-flex items-center gap-1.5">
            <Filter className="w-3.5 h-3.5" />
            Hiển thị <strong className="text-slate-800 dark:text-slate-200">{filtered.length}</strong>{' '}
            / {questions.length} câu hỏi
          </span>
          {(search || chapter !== 'all' || topic !== 'all' || type !== 'all' || origin !== 'all' || verification !== 'all' || status !== 'all') && (
            <button
              onClick={resetFilters}
              className="text-blue-600 dark:text-blue-400 hover:underline font-medium cursor-pointer"
            >
              Xóa bộ lọc
            </button>
          )}
        </div>
      </div>

      {/* Question List */}
      {pageItems.length === 0 ? (
        <div className="p-10 text-center bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-sm text-slate-500">
          Không có câu hỏi nào phù hợp với điều kiện lọc.
        </div>
      ) : (
        <div className="space-y-3.5">
          {pageItems.map((q, idx) => (
            <QuestionCard
              key={q.id}
              question={q}
              indexLabel={`#${(safePage - 1) * PAGE_SIZE + idx + 1}`}
              isFavorite={progress.favoriteIds.includes(q.id)}
              isWrong={progress.wrongIds.includes(q.id)}
              onToggleFavorite={onToggleFavorite}
              onRecordAnswer={onRecordAnswer}
              onOpenPdf={onOpenPdf}
            />
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 pt-2">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={safePage <= 1}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 disabled:opacity-40 cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
            Trang trước
          </button>
          <span className="text-xs text-slate-600 dark:text-slate-300 px-2">
            Trang <strong>{safePage}</strong> / {totalPages}
          </span>
          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={safePage >= totalPages}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 disabled:opacity-40 cursor-pointer"
          >
            Trang sau
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}
