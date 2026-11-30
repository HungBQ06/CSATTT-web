import { useState } from 'react';
import {
  AlertTriangle,
  BookMarked,
  CheckCircle2,
  Eye,
  FileText,
  HelpCircle,
  RotateCcw,
  ShieldCheck,
  Star,
  XCircle,
} from 'lucide-react';
import type { PdfTarget, Question, VerificationStatus } from '../types';

const VERIFICATION_META: Record<
  VerificationStatus,
  { label: string; cls: string; Icon: typeof ShieldCheck }
> = {
  verified: {
    label: 'Đã xác minh',
    cls: 'bg-teal-50 text-teal-700 dark:bg-teal-950/60 dark:text-teal-300 border border-teal-200/70 dark:border-teal-900',
    Icon: ShieldCheck,
  },
  needs_review: {
    label: 'Cần xem xét',
    cls: 'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300 border border-amber-300/70 dark:border-amber-800',
    Icon: AlertTriangle,
  },
  conflict: {
    label: 'Có mâu thuẫn / Lỗi đề',
    cls: 'bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300 border border-rose-300/70 dark:border-rose-800',
    Icon: AlertTriangle,
  },
  unverified: {
    label: 'Chưa đủ căn cứ',
    cls: 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300 border border-slate-200 dark:border-slate-700',
    Icon: HelpCircle,
  },
};

interface QuestionCardProps {
  question: Question;
  indexLabel?: string;
  isFavorite: boolean;
  isWrong: boolean;
  onToggleFavorite: (id: string) => void;
  onRecordAnswer: (id: string, isCorrect: boolean, selectedIndex?: number) => void;
  onOpenPdf: (target: PdfTarget) => void;
  extraAction?: React.ReactNode;
}

const TYPE_LABEL: Record<Question['type'], string> = {
  mcq: 'Trắc nghiệm',
  true_false: 'Đúng / Sai',
  essay: 'Tự luận',
};

export function QuestionCard({
  question,
  indexLabel,
  isFavorite,
  isWrong,
  onToggleFavorite,
  onRecordAnswer,
  onOpenPdf,
  extraAction,
}: QuestionCardProps) {
  const [selected, setSelected] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);

  const handleSelectOption = (idx: number) => {
    if (revealed) return;
    setSelected(idx);
    setRevealed(true);
    onRecordAnswer(question.id, idx === question.correctIndex, idx);
  };

  const handleReveal = () => {
    setRevealed(true);
  };

  const handleReset = () => {
    setSelected(null);
    setRevealed(false);
  };

  const optionLetters = ['A', 'B', 'C', 'D', 'E'];

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4 shadow-2xs">
      {/* Meta Row */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5 text-xs">
          {indexLabel && (
            <span className="font-semibold text-slate-700 dark:text-slate-200 mr-1">
              {indexLabel}
            </span>
          )}
          <span className="px-2 py-0.5 rounded-md font-medium bg-blue-50 text-blue-700 dark:bg-blue-950/70 dark:text-blue-300">
            Chương {question.chapter}
          </span>
          <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300">
            {TYPE_LABEL[question.type]}
          </span>
          <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300">
            {question.topic}
          </span>
          {question.origin === 'extracted' ? (
            <span className="px-2 py-0.5 rounded-md font-medium bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-200/70 dark:border-emerald-900">
              Trích từ đề gốc
            </span>
          ) : (
            <span className="px-2 py-0.5 rounded-md font-medium bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300 border border-amber-200/70 dark:border-amber-900">
              Biên soạn từ giáo trình
            </span>
          )}
          {question.verificationStatus && (() => {
            const meta = VERIFICATION_META[question.verificationStatus];
            const VIcon = meta.Icon;
            return (
              <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md font-medium ${meta.cls}`}>
                <VIcon className="w-3 h-3" />
                {meta.label}
              </span>
            );
          })()}
          {question.reasoningType === 'inferred' && (
            <span className="px-2 py-0.5 rounded-md font-medium bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300 border border-indigo-200/70 dark:border-indigo-900">
              Suy luận từ lý thuyết
            </span>
          )}
          {isWrong && (
            <span className="px-2 py-0.5 rounded-md font-medium bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300">
              Đã làm sai
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5">
          {extraAction}
          <button
            onClick={() => onToggleFavorite(question.id)}
            className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
              isFavorite
                ? 'border-amber-300 bg-amber-50 text-amber-500 dark:border-amber-800 dark:bg-amber-950/50'
                : 'border-slate-200 dark:border-slate-700 text-slate-400 hover:text-amber-500'
            }`}
            title={isFavorite ? 'Bỏ yêu thích' : 'Đánh dấu yêu thích'}
          >
            <Star className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
          </button>
        </div>
      </div>

      {/* Question Prompt */}
      <p className="text-[15px] font-medium text-slate-900 dark:text-slate-100 leading-relaxed">
        {question.question}
      </p>

      {/* Options for MCQ / True-False */}
      {question.type !== 'essay' ? (
        <div className="space-y-2">
          {question.options.map((opt, idx) => {
            const isCorrectOpt = idx === question.correctIndex;
            const isSelected = idx === selected;
            let stateClass =
              'border-slate-200 dark:border-slate-700 hover:border-blue-400 dark:hover:border-blue-500 hover:bg-slate-50 dark:hover:bg-slate-800/60';
            if (revealed) {
              if (isCorrectOpt) {
                stateClass =
                  'border-emerald-500 bg-emerald-50/80 dark:bg-emerald-950/40 text-emerald-950 dark:text-emerald-100';
              } else if (isSelected && !isCorrectOpt) {
                stateClass =
                  'border-rose-400 bg-rose-50/80 dark:bg-rose-950/40 text-rose-950 dark:text-rose-100';
              } else {
                stateClass = 'border-slate-200 dark:border-slate-800 opacity-65';
              }
            }

            return (
              <button
                key={idx}
                onClick={() => handleSelectOption(idx)}
                disabled={revealed}
                className={`w-full text-left flex items-start gap-3 px-3.5 py-2.5 rounded-lg border text-sm transition-colors ${
                  revealed ? 'cursor-default' : 'cursor-pointer'
                } ${stateClass}`}
              >
                <span className="font-semibold text-xs mt-0.5 w-5 h-5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 flex items-center justify-center shrink-0">
                  {optionLetters[idx] ?? idx + 1}
                </span>
                <span className="flex-1 leading-relaxed">{opt}</span>
                {revealed && isCorrectOpt && (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                )}
                {revealed && isSelected && !isCorrectOpt && (
                  <XCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                )}
              </button>
            );
          })}
        </div>
      ) : (
        /* Essay Answer Section */
        revealed && question.sampleAnswer && (
          <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 space-y-2">
            <div className="text-xs font-semibold uppercase tracking-wide text-blue-700 dark:text-blue-400">
              Gợi ý trả lời (theo giáo trình)
            </div>
            <div className="text-sm text-slate-800 dark:text-slate-200 whitespace-pre-line leading-relaxed">
              {question.sampleAnswer}
            </div>
            <div className="pt-2 flex items-center gap-2">
              <button
                onClick={() => onRecordAnswer(question.id, true)}
                className="px-3 py-1.5 rounded-lg text-xs font-medium bg-emerald-600 text-white hover:bg-emerald-700 cursor-pointer"
              >
                Đã nắm vững
              </button>
              <button
                onClick={() => onRecordAnswer(question.id, false)}
                className="px-3 py-1.5 rounded-lg text-xs font-medium bg-rose-100 text-rose-700 hover:bg-rose-200 dark:bg-rose-950 dark:text-rose-300 cursor-pointer"
              >
                Cần ôn lại
              </button>
            </div>
          </div>
        )
      )}

      {/* Explanation after reveal */}
      {revealed && question.explanation && (
        <div className="p-3.5 rounded-lg bg-blue-50/70 dark:bg-blue-950/30 border border-blue-200/70 dark:border-blue-900/70 text-sm space-y-1">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-blue-800 dark:text-blue-300">
            <BookMarked className="w-3.5 h-3.5" />
            Giải thích đáp án
          </div>
          <p className="text-slate-700 dark:text-slate-300 whitespace-pre-line leading-relaxed">
            {question.explanation}
          </p>
        </div>
      )}

      {/* Textbook / Slide Reference after reveal */}
      {revealed && question.reference ? (
        <div
          className={`p-3.5 rounded-lg border text-sm space-y-1.5 ${
            question.reference.isSupplementary
              ? 'bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700'
              : 'bg-emerald-50/60 dark:bg-emerald-950/25 border-emerald-200/80 dark:border-emerald-900/60'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div
              className={`flex items-center gap-1.5 text-xs font-semibold ${
                question.reference.isSupplementary
                  ? 'text-slate-700 dark:text-slate-200'
                  : 'text-emerald-800 dark:text-emerald-300'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              {question.reference.isSupplementary ? 'Nguồn bổ trợ' : 'Dẫn chứng chính'}:{' '}
              {question.reference.label} • Trang {question.reference.page}
            </div>
            <button
              onClick={() =>
                onOpenPdf({
                  title: `${question.reference!.file} (Trang ${question.reference!.page})`,
                  url: question.reference!.pdfUrl,
                  initialPage: question.reference!.page,
                })
              }
              className="text-xs font-semibold text-emerald-700 dark:text-emerald-300 hover:underline cursor-pointer"
            >
              Mở đúng trang PDF →
            </button>
          </div>
          <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed italic">
            &ldquo;{question.reference.excerpt.replace(/[]/g, '• ').trim()}&rdquo;
          </p>
        </div>
      ) : (
        revealed && (
          <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 text-xs text-slate-500 dark:text-slate-400">
            Chưa tìm thấy nguồn trích dẫn phù hợp trong tài liệu Chương {question.chapter}.
          </div>
        )
      )}

      {/* Audit / Review Note after reveal */}
      {revealed &&
        (question.auditNote ||
          question.originalCorrectIndex !== undefined ||
          question.previousCorrectIndex !== undefined ||
          (question.type !== 'essay' && question.correctIndex < 0)) && (
          <div className="p-3.5 rounded-lg bg-amber-50/70 dark:bg-amber-950/25 border border-amber-200/80 dark:border-amber-900/60 text-xs space-y-1">
            <div className="flex items-center gap-1.5 font-semibold text-amber-800 dark:text-amber-300">
              <AlertTriangle className="w-3.5 h-3.5" />
              Ghi chú rà soát theo giáo trình
            </div>
            {question.type !== 'essay' && question.correctIndex < 0 && (
              <p className="font-semibold text-rose-700 dark:text-rose-400">
                Chưa xác định được đáp án chắc chắn từ 6 slide &amp; giáo trình Đậu Hoàng (2016).
              </p>
            )}
            {question.auditNote && (
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                {question.auditNote}
              </p>
            )}
            {(() => {
              const prevIdx = question.previousCorrectIndex ?? question.originalCorrectIndex;
              if (prevIdx !== undefined && prevIdx !== question.correctIndex && prevIdx >= 0) {
                return (
                  <p className="text-slate-600 dark:text-slate-400">
                    Đáp án đề cũ:{' '}
                    <strong>
                      {optionLetters[prevIdx]}. {question.options[prevIdx]}
                    </strong>{' '}
                    → Đáp án sau khi giải lại:{' '}
                    <strong className="text-emerald-700 dark:text-emerald-400">
                      {question.correctIndex >= 0
                        ? `${optionLetters[question.correctIndex]}. ${question.options[question.correctIndex]}`
                        : 'Chưa đủ căn cứ / Không có đáp án hợp lệ'}
                    </strong>
                  </p>
                );
              }
              return null;
            })()}
          </div>
        )}

      {/* Edit History (for questions fixed from defective source PDFs) */}
      {revealed && question.editHistory && (
        <details className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 text-xs">
          <summary className="cursor-pointer font-semibold text-slate-700 dark:text-slate-200">
            Đã chỉnh sửa lỗi đề gốc (nhấn để đối chiếu bản gốc)
          </summary>
          <div className="mt-2 space-y-1.5 text-slate-600 dark:text-slate-300">
            <p>
              <strong>Lý do sửa:</strong> {question.editHistory.reason}
            </p>
            {question.editHistory.originalQuestion !== question.question && (
              <p>
                <strong>Câu hỏi gốc:</strong> {question.editHistory.originalQuestion}
              </p>
            )}
            <p>
              <strong>Phương án gốc:</strong>{' '}
              {question.editHistory.originalOptions
                .map((o, i) => `${optionLetters[i] ?? i + 1}. ${o}`)
                .join(' | ')}
            </p>
          </div>
        </details>
      )}

      {/* Footer Actions & Source Citation */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100 dark:border-slate-800/80 text-xs">
        <button
          onClick={() =>
            onOpenPdf({
              title: `${question.source.file} (Trang ${question.source.page})`,
              url: question.source.pdfUrl,
              initialPage: question.source.page,
            })
          }
          className="inline-flex items-center gap-1.5 text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer"
          title="Mở PDF gốc tại đúng trang trích dẫn"
        >
          <FileText className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate max-w-[340px]">
            Nguồn: {question.source.file} • Trang {question.source.page}
            {question.source.originalNumber ? ` (Câu ${question.source.originalNumber})` : ''}
          </span>
        </button>

        <div className="flex items-center gap-2">
          {!revealed ? (
            <button
              onClick={handleReveal}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-medium text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5" />
              Xem đáp án
            </button>
          ) : (
            <button
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Làm lại câu này
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
