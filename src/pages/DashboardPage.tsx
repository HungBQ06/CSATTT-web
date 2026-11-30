import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Database,
  FileText,
  PenTool,
  Target,
} from 'lucide-react';
import type { Chapter, NavTab, PdfTarget, Question, StudyProgress } from '../types';

interface DashboardPageProps {
  chapters: Chapter[];
  questions: Question[];
  progress: StudyProgress;
  onNavigate: (tab: NavTab) => void;
  onOpenChapter: (chapterId: number) => void;
  onOpenPdf: (target: PdfTarget) => void;
}

export function DashboardPage({
  chapters,
  questions,
  progress,
  onNavigate,
  onOpenChapter,
  onOpenPdf,
}: DashboardPageProps) {
  const totalQuestions = questions.length;
  const answeredEntries = Object.entries(progress.answered);
  const answeredCount = answeredEntries.length;
  const correctCount = answeredEntries.filter(([, v]) => v.isCorrect).length;
  const accuracy = answeredCount > 0 ? Math.round((correctCount / answeredCount) * 100) : 0;

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
            Tổng quan ôn tập CSATTT
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Cơ sở An toàn thông tin – Học viện Công nghệ Bưu chính Viễn thông (PTIT)
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={() => onNavigate('practice')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium bg-blue-600 text-white hover:bg-blue-700 transition-colors cursor-pointer"
          >
            <PenTool className="w-4 h-4" />
            Luyện tập nhanh
          </button>
          <button
            onClick={() => onNavigate('exam')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <ClipboardCheck className="w-4 h-4" />
            Thi thử
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs font-medium">
            <span>Tổng ngân hàng câu hỏi</span>
            <Database className="w-4 h-4 text-blue-600 dark:text-blue-400" />
          </div>
          <div className="text-2xl font-bold text-slate-900 dark:text-white mt-2">
            {totalQuestions}
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            {questions.filter((q) => q.origin === 'extracted').length} đề gốc •{' '}
            {questions.filter((q) => q.origin === 'compiled').length} biên soạn
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs font-medium">
            <span>Số câu đã làm</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          </div>
          <div className="text-2xl font-bold text-slate-900 dark:text-white mt-2">
            {answeredCount}
            <span className="text-sm font-normal text-slate-400"> / {totalQuestions}</span>
          </div>
          <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full mt-2.5 overflow-hidden">
            <div
              className="h-full bg-emerald-500 rounded-full transition-all"
              style={{
                width: `${totalQuestions ? Math.round((answeredCount / totalQuestions) * 100) : 0}%`,
              }}
            />
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs font-medium">
            <span>Tỷ lệ trả lời đúng</span>
            <Target className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
          </div>
          <div className="text-2xl font-bold text-slate-900 dark:text-white mt-2">
            {answeredCount > 0 ? `${accuracy}%` : '—'}
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            {correctCount} đúng / {answeredCount} câu đã làm
          </p>
        </div>

        <button
          onClick={() => onNavigate('wrong')}
          className="text-left bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-rose-300 dark:hover:border-rose-800 rounded-xl p-4 transition-colors cursor-pointer"
        >
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs font-medium">
            <span>Câu hỏi cần ôn lại</span>
            <AlertCircle className="w-4 h-4 text-rose-500" />
          </div>
          <div className="text-2xl font-bold text-rose-600 dark:text-rose-400 mt-2">
            {progress.wrongIds.length}
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Nhấn để xem và làm lại câu sai
          </p>
        </button>
      </div>

      {/* 6 Chapters Overview */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-semibold text-slate-900 dark:text-white">
            Tiến độ theo 6 chương học
          </h3>
          <button
            onClick={() =>
              onOpenPdf({
                title: 'Bài giảng Cơ sở ATTT 2016 – TS. Hoàng Xuân Dậu',
                url: '/pdfs/bai-giang-2016.pdf',
                initialPage: 1,
              })
            }
            className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5" />
            Mở giáo trình Đậu Hoàng (2016)
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {chapters.map((ch) => {
            const chQuestions = questions.filter((q) => q.chapter === ch.id);
            const chAnswered = chQuestions.filter((q) => progress.answered[q.id]);
            const chCorrect = chAnswered.filter((q) => progress.answered[q.id]?.isCorrect);
            const doneSections = ch.sections.filter((s) =>
              progress.completedSections.includes(s.id)
            ).length;
            const qPct = chQuestions.length
              ? Math.round((chAnswered.length / chQuestions.length) * 100)
              : 0;

            return (
              <div
                key={ch.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 flex flex-col justify-between gap-4 hover:border-blue-300 dark:hover:border-blue-800 transition-colors"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold uppercase tracking-wide text-blue-600 dark:text-blue-400">
                      {ch.code}
                    </span>
                    <span className="text-xs text-slate-400 dark:text-slate-500">
                      {chQuestions.length} câu hỏi
                    </span>
                  </div>
                  <h4 className="font-semibold text-sm text-slate-900 dark:text-white leading-snug">
                    {ch.title}
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                    {ch.summary}
                  </p>
                </div>

                <div className="space-y-2.5">
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                      <span>
                        Lý thuyết: {doneSections}/{ch.sections.length} mục
                      </span>
                      <span>
                        Câu hỏi: {chAnswered.length}/{chQuestions.length}
                        {chAnswered.length > 0 &&
                          ` (${Math.round((chCorrect.length / chAnswered.length) * 100)}% đúng)`}
                      </span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-blue-600 dark:bg-blue-500 rounded-full transition-all"
                        style={{ width: `${qPct}%` }}
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <button
                      onClick={() => onOpenChapter(ch.id)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      Vào học chương
                      <ArrowRight className="w-3 h-3" />
                    </button>
                    <button
                      onClick={() =>
                        onOpenPdf({
                          title: ch.pdfFile,
                          url: ch.pdfUrl,
                          initialPage: 1,
                        })
                      }
                      className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 cursor-pointer"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      Slide PDF
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Recent Exam History */}
      {progress.examHistory.length > 0 && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
              Lịch sử thi thử gần đây
            </h3>
            <button
              onClick={() => onNavigate('exam')}
              className="text-xs font-medium text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
            >
              Làm bài thi mới
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400">
                  <th className="py-2 pr-4 font-medium">Thời gian</th>
                  <th className="py-2 pr-4 font-medium">Phạm vi</th>
                  <th className="py-2 pr-4 font-medium">Kết quả</th>
                  <th className="py-2 font-medium">Điểm (hệ 10)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70">
                {progress.examHistory.slice(0, 5).map((ex) => (
                  <tr key={ex.id}>
                    <td className="py-2.5 pr-4 text-slate-600 dark:text-slate-300">
                      {new Date(ex.date).toLocaleString('vi-VN')}
                    </td>
                    <td className="py-2.5 pr-4 text-slate-600 dark:text-slate-300">
                      Chương {ex.chapters.join(', ')}
                    </td>
                    <td className="py-2.5 pr-4 text-slate-700 dark:text-slate-200 font-medium">
                      {ex.correctCount}/{ex.totalQuestions} câu đúng
                    </td>
                    <td className="py-2.5 font-bold text-blue-600 dark:text-blue-400">
                      {ex.score10.toFixed(1)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
