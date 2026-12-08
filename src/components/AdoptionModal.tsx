import {useEffect, useState, type FormEvent} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {CheckCircle2, Sparkles, X} from 'lucide-react';
import type {Animal} from '../data/animals';

interface AdoptionModalProps {
  isOpen: boolean;
  selectedAnimal: Animal | null;
  onClose: () => void;
}

interface FormState {
  applicantName: string;
  phone: string;
  email: string;
  housing: string;
  experience: string;
  message: string;
}

interface FormErrors {
  applicantName?: string;
  phone?: string;
  email?: string;
}

const INITIAL_FORM: FormState = {
  applicantName: '',
  phone: '',
  email: '',
  housing: '電梯大樓 / 公寓（已確認可飼養寵物）',
  experience: '首次飼養（已完成功課準備）',
  message: '',
};

export function AdoptionModal({isOpen, selectedAnimal, onClose}: AdoptionModalProps) {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setForm(INITIAL_FORM);
    setErrors({});
    setSubmitted(false);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, selectedAnimal?.id, onClose]);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (!form.applicantName.trim()) {
      nextErrors.applicantName = '請填寫您的姓名';
    }
    const cleanPhone = form.phone.replace(/[\s-]/g, '');
    if (!cleanPhone || !/^(09\d{8}|0\d{8,9})$/.test(cleanPhone)) {
      nextErrors.phone = '請輸入有效的台灣聯絡電話（如 0912-345-678）';
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = '請輸入有效的電子信箱';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  const thumbnailSrc =
    selectedAnimal?.slides.find((s) => s.kind === 'photo' && s.src)?.src ?? null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="adoption-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          {/* Backdrop */}
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.2}}
            onClick={onClose}
            className="fixed inset-0 bg-[#1F2421]/50 backdrop-blur-xs"
          />

          {/* Modal Surface */}
          <motion.div
            initial={{opacity: 0, scale: 0.95, y: 16}}
            animate={{opacity: 1, scale: 1, y: 0}}
            exit={{opacity: 0, scale: 0.96, y: 12}}
            transition={{type: 'spring', stiffness: 360, damping: 28}}
            className="relative z-10 max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-[24px] border border-[#E6E0D4] bg-[#FCFBF8] p-6 sm:p-8 shadow-xl"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2
                  id="adoption-modal-title"
                  className="text-xl sm:text-2xl font-bold tracking-tight text-[#1F2421]"
                >
                  {selectedAnimal ? `申請認養「${selectedAnimal.name}」` : '預約暖窩探訪互動'}
                </h2>
                <p className="mt-1 text-sm text-[#575D59]">
                  {selectedAnimal
                    ? '留下您的聯絡方式，志工將在 24 小時內與您聯繫安排見面。'
                    : '歡迎預約來暖窩看看毛孩們，現場有專人為您介紹每一隻寶貝。'}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="關閉視窗"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#E6E0D4] bg-white text-[#575D59] transition-colors hover:bg-[#F4F1EA] hover:text-[#1F2421] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D14D15]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {selectedAnimal && !submitted && (
              <div className="mt-5 flex items-center gap-4 rounded-2xl border border-[#E6E0D4] bg-white p-3.5">
                {thumbnailSrc && (
                  <img
                    src={thumbnailSrc}
                    alt={selectedAnimal.name}
                    referrerPolicy="no-referrer"
                    className="h-16 w-16 shrink-0 rounded-xl object-cover"
                  />
                )}
                <div className="min-w-0">
                  <div className="font-bold text-[#1F2421]">{selectedAnimal.name}</div>
                  <div className="mt-0.5 text-xs font-medium text-[#575D59]">
                    {selectedAnimal.breed} · {selectedAnimal.age} · {selectedAnimal.gender}
                  </div>
                </div>
              </div>
            )}

            {submitted ? (
              <motion.div
                initial={{opacity: 0, scale: 0.94}}
                animate={{opacity: 1, scale: 1}}
                transition={{type: 'spring', stiffness: 320, damping: 24}}
                className="mt-6 rounded-2xl border border-[#D8E8DD] bg-[#F4FAF6] p-6 text-center"
              >
                <motion.div
                  initial={{scale: 0.6, rotate: -12}}
                  animate={{scale: 1, rotate: 0}}
                  transition={{type: 'spring', stiffness: 400, damping: 18, delay: 0.05}}
                  className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#156C3B] text-white"
                >
                  <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                </motion.div>

                <h3 className="mt-4 text-xl font-bold text-[#1F2421]">
                  {selectedAnimal
                    ? `已收到您想認養「${selectedAnimal.name}」的心意！`
                    : '探訪預約已順利送出！'}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#383F3A]">
                  謝謝 {form.applicantName}，暖窩志工將會透過電話（
                  <span className="tabular-nums font-medium">{form.phone}</span>）或 Email（
                  <span className="font-medium">{form.email}</span>）與您確認互動時間。
                </p>

                <div className="mt-5 flex items-center justify-center gap-2 text-xs font-medium text-[#156C3B]">
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  <span>期待在暖窩與您相見</span>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  className="mt-6 min-h-[44px] w-full rounded-xl bg-[#1F2421] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#323A35] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F2421]"
                >
                  回到毛孩列表
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="applicant-name"
                      className="block text-xs font-semibold text-[#383F3A]"
                    >
                      您的姓名 *
                    </label>
                    <input
                      id="applicant-name"
                      type="text"
                      value={form.applicantName}
                      onChange={(e) => {
                        setForm({...form, applicantName: e.target.value});
                        if (errors.applicantName) setErrors({...errors, applicantName: undefined});
                      }}
                      placeholder="例：陳小晴"
                      className="mt-1.5 w-full rounded-xl border border-[#DDD6C8] bg-white px-3.5 py-2.5 text-sm text-[#1F2421] placeholder:text-[#9CA39E] focus:border-[#D14D15] focus:outline-none focus:ring-2 focus:ring-[#D14D15]/20"
                    />
                    {errors.applicantName && (
                      <p className="mt-1 text-xs font-medium text-[#B91C1C]">
                        {errors.applicantName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="applicant-phone"
                      className="block text-xs font-semibold text-[#383F3A]"
                    >
                      聯絡電話 *
                    </label>
                    <input
                      id="applicant-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => {
                        setForm({...form, phone: e.target.value});
                        if (errors.phone) setErrors({...errors, phone: undefined});
                      }}
                      placeholder="0912-345-678"
                      className="mt-1.5 w-full rounded-xl border border-[#DDD6C8] bg-white px-3.5 py-2.5 text-sm text-[#1F2421] tabular-nums placeholder:text-[#9CA39E] focus:border-[#D14D15] focus:outline-none focus:ring-2 focus:ring-[#D14D15]/20"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs font-medium text-[#B91C1C]">{errors.phone}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="applicant-email"
                    className="block text-xs font-semibold text-[#383F3A]"
                  >
                    電子信箱 *
                  </label>
                  <input
                    id="applicant-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => {
                      setForm({...form, email: e.target.value});
                      if (errors.email) setErrors({...errors, email: undefined});
                    }}
                    placeholder="name@example.com"
                    className="mt-1.5 w-full rounded-xl border border-[#DDD6C8] bg-white px-3.5 py-2.5 text-sm text-[#1F2421] placeholder:text-[#9CA39E] focus:border-[#D14D15] focus:outline-none focus:ring-2 focus:ring-[#D14D15]/20"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs font-medium text-[#B91C1C]">{errors.email}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="applicant-housing"
                      className="block text-xs font-semibold text-[#383F3A]"
                    >
                      目前居住環境
                    </label>
                    <select
                      id="applicant-housing"
                      value={form.housing}
                      onChange={(e) => setForm({...form, housing: e.target.value})}
                      className="mt-1.5 w-full rounded-xl border border-[#DDD6C8] bg-white px-3.5 py-2.5 text-sm text-[#1F2421] focus:border-[#D14D15] focus:outline-none focus:ring-2 focus:ring-[#D14D15]/20"
                    >
                      <option>電梯大樓 / 公寓（已確認可飼養寵物）</option>
                      <option>透天厝 / 獨棟住宅</option>
                      <option>租屋處（已獲房東書面同意）</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="applicant-experience"
                      className="block text-xs font-semibold text-[#383F3A]"
                    >
                      養寵經驗
                    </label>
                    <select
                      id="applicant-experience"
                      value={form.experience}
                      onChange={(e) => setForm({...form, experience: e.target.value})}
                      className="mt-1.5 w-full rounded-xl border border-[#DDD6C8] bg-white px-3.5 py-2.5 text-sm text-[#1F2421] focus:border-[#D14D15] focus:outline-none focus:ring-2 focus:ring-[#D14D15]/20"
                    >
                      <option>首次飼養（已完成功課準備）</option>
                      <option>曾經飼養過狗或貓</option>
                      <option>家中目前已有其他毛孩同伴</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="applicant-message"
                    className="block text-xs font-semibold text-[#383F3A]"
                  >
                    預計探訪時段或想告訴我們的話
                  </label>
                  <textarea
                    id="applicant-message"
                    rows={3}
                    value={form.message}
                    onChange={(e) => setForm({...form, message: e.target.value})}
                    placeholder="例如：希望預約本週六下午 2 點來看看麻糬，家裡成員都同意一起照顧牠..."
                    className="mt-1.5 w-full rounded-xl border border-[#DDD6C8] bg-white px-3.5 py-2.5 text-sm text-[#1F2421] placeholder:text-[#9CA39E] focus:border-[#D14D15] focus:outline-none focus:ring-2 focus:ring-[#D14D15]/20"
                  />
                </div>

                <div className="flex items-center justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={onClose}
                    className="min-h-[44px] rounded-xl border border-[#DDD6C8] bg-white px-5 py-2.5 text-sm font-medium text-[#575D59] transition-colors hover:bg-[#F4F1EA] hover:text-[#1F2421] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    取消
                  </button>
                  <button
                    type="submit"
                    className="min-h-[44px] rounded-xl bg-[#D14D15] px-6 py-2.5 text-sm font-semibold text-white transition-all duration-150 hover:bg-[#B8400F] active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D14D15] focus-visible:ring-offset-2"
                  >
                    送出認養意願
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
