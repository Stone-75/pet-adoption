import {useMemo, useState} from 'react';
import {AnimatePresence, MotionConfig, motion} from 'motion/react';
import {ArrowRight, Clock, Mail, MapPin, PawPrint, Phone} from 'lucide-react';
import {ANIMALS, HERO_IMAGE, type Animal, type Species} from './data/animals';
import {Navbar} from './components/Navbar';
import {AnimalCard} from './components/AnimalCard';
import {AdoptionModal} from './components/AdoptionModal';

type FilterOption = 'all' | Species;

const FILTER_TABS: {key: FilterOption; label: string}[] = [
  {key: 'all', label: '全部'},
  {key: 'dog', label: '狗'},
  {key: 'cat', label: '貓'},
];

const ADOPTION_STEPS = [
  {
    number: '01',
    title: '線上填寫認養意願',
    description:
      '瀏覽每隻毛孩的照片與個性介紹，點擊「我想認養」留下聯絡方式與居住環境說明。',
  },
  {
    number: '02',
    title: '預約暖窩見面互動',
    description:
      '志工會在 24 小時內聯繫您，安排合適時段來暖窩與毛孩面對面相處、培養默契。',
  },
  {
    number: '03',
    title: '環境諮詢與照顧溝通',
    description:
      '由照護員分享毛孩的飲食習慣、健康紀錄與居家安全建議，協助您做好迎接準備。',
  },
  {
    number: '04',
    title: '簽署認養協議帶牠回家',
    description:
      '完成晶片轉移與認養約定，毛孩正式成為您的家人，暖窩也將持續提供後續飼養諮詢。',
  },
];

const TRUST_METRICS = [
  {value: '142 隻', label: '已成功媒合的溫暖家庭'},
  {value: '100%', label: '入園完成基礎健檢與驅蟲'},
  {value: '24 小時', label: '線上申請志工專人回覆'},
  {value: '終身陪伴', label: '認養後免費行為與照護諮詢'},
];

export default function App() {
  const [filter, setFilter] = useState<FilterOption>('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedAnimal, setSelectedAnimal] = useState<Animal | null>(null);
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const counts = useMemo(() => {
    const dogs = ANIMALS.filter((a) => a.species === 'dog').length;
    const cats = ANIMALS.filter((a) => a.species === 'cat').length;
    return {
      all: ANIMALS.length,
      dog: dogs,
      cat: cats,
    };
  }, []);

  const filteredAnimals = useMemo(() => {
    if (filter === 'all') return ANIMALS;
    return ANIMALS.filter((animal) => animal.species === filter);
  }, [filter]);

  const handleAdoptClick = (animal: Animal) => {
    setSelectedAnimal(animal);
    setModalOpen(true);
  };

  const handleOpenGeneralVisit = () => {
    setSelectedAnimal(null);
    setModalOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#FCFBF8] text-[#1F2421]">
        <Navbar onOpenGeneralVisit={handleOpenGeneralVisit} />

        <main className="flex-1">
          {/* Hero Section: 2-Column Split + 4-Column Trust Strip */}
          <section className="mx-auto max-w-6xl px-6 pt-10 pb-14 lg:pt-14 lg:pb-16">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch lg:gap-10">
              {/* Left Narrative Column */}
              <motion.div
                initial={{opacity: 0, y: 18}}
                animate={{opacity: 1, y: 0}}
                transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
                className="flex flex-col justify-center lg:col-span-6"
              >
                <p className="text-sm font-semibold tracking-wide text-[#D14D15]">
                  台北市大安區 · 暖陽中途與動物認養空間
                </p>

                <h1 className="mt-3 text-[clamp(2.25rem,4vw,3.75rem)] font-bold leading-[1.15] tracking-tight text-[#1F2421] text-balance">
                  每一次溫柔相遇，都是新生活的開始
                </h1>

                <p className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-[#575D59]">
                  在毛孩暖窩，每隻狗狗與貓咪都經過完整的健康檢查、疫苗施打與親人社會化照護。瀏覽牠們的生活日常，找到那位正好在等你的家庭成員。
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href="#animals"
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#D14D15] px-6 py-3 text-base font-semibold text-white transition-all duration-150 hover:bg-[#B8400F] active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D14D15] focus-visible:ring-offset-2"
                  >
                    <span>認識待認養毛孩</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>

                  <a
                    href="#process"
                    className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-[#DDD6C8] bg-white px-5 py-3 text-base font-medium text-[#1F2421] transition-colors hover:bg-[#F4F1EA] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F2421]"
                  >
                    了解認養流程
                  </a>
                </div>
              </motion.div>

              {/* Right 16:9 Visual Column */}
              <motion.div
                initial={{opacity: 0, scale: 0.97, y: 14}}
                animate={{opacity: 1, scale: 1, y: 0}}
                transition={{duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
                className="relative lg:col-span-6"
              >
                <div className="relative h-full min-h-[280px] sm:min-h-[360px] overflow-hidden rounded-[24px] border border-[#E6E0D4] bg-[#F4F1EA]">
                  {!heroImgFailed ? (
                    <img
                      src={HERO_IMAGE}
                      alt="陽光午後並肩坐在暖窩木頭陽台上的橘貓與柴犬"
                      referrerPolicy="no-referrer"
                      onError={() => setHeroImgFailed(true)}
                      className="h-full w-full object-cover lg:h-full"
                    />
                  ) : (
                    <div className="flex h-full min-h-[320px] flex-col items-center justify-center bg-gradient-to-br from-[#FFF4E6] to-[#FDEBD3] p-8 text-center">
                      <PawPrint className="h-12 w-12 text-[#D14D15]" aria-hidden="true" />
                      <p className="mt-3 text-lg font-semibold text-[#1F2421]">毛孩暖窩</p>
                      <p className="mt-1 text-sm text-[#575D59]">給浪浪一個溫暖安全的家</p>
                    </div>
                  )}

                  {/* Measured bottom scrim & natural photo caption */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/75 via-black/30 to-transparent"
                  />
                  <div className="absolute inset-x-5 bottom-4 flex items-end justify-between gap-4 text-white">
                    <div>
                      <p className="text-sm font-semibold">每日陽光庭院放風時間</p>
                      <p className="text-xs text-white/85">
                        所有毛孩均由專任照護員陪伴社會化訓練
                      </p>
                    </div>
                    <motion.div
                      animate={{y: [0, -4, 0]}}
                      transition={{duration: 3.2, repeat: Infinity, ease: 'easeInOut'}}
                      aria-hidden="true"
                      className="hidden sm:flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm"
                    >
                      <PawPrint className="h-5 w-5 text-white" />
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Full-Width 4-Column Trust Strip below the Hero Split */}
            <motion.div
              initial={{opacity: 0, y: 16}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.45, delay: 0.16, ease: [0.16, 1, 0.3, 1]}}
              className="mt-10 grid grid-cols-2 gap-4 rounded-[20px] border border-[#E6E0D4] bg-white p-6 md:grid-cols-4 md:gap-8"
            >
              {TRUST_METRICS.map((item) => (
                <div key={item.label} className="space-y-1">
                  <div className="text-2xl font-bold tracking-tight text-[#1F2421] tabular-nums">
                    {item.value}
                  </div>
                  <div className="text-xs sm:text-sm text-[#575D59]">{item.label}</div>
                </div>
              ))}
            </motion.div>
          </section>

          {/* Animal Filter & Adoption Cards Section */}
          <section id="animals" className="border-t border-[#EAE4D7] bg-[#F6F3EC] py-16 lg:py-20">
            <div className="mx-auto max-w-6xl px-6">
              <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#1F2421] text-balance">
                    正在等家的毛孩夥伴
                  </h2>
                  <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-[#575D59]">
                    點擊照片左右箭頭可瀏覽每隻毛孩的多張日常寫真，找到有緣的牠並點選「我想認養」。
                  </p>
                </div>

                {/* Segmented Filter Controls: 全部 / 狗 / 貓 */}
                <div
                  role="group"
                  aria-label="篩選動物種類"
                  className="inline-flex items-center gap-1 rounded-2xl border border-[#E2DCCE] bg-[#ECE7DC] p-1.5 self-start md:self-auto"
                >
                  {FILTER_TABS.map((tab) => {
                    const isActive = filter === tab.key;
                    return (
                      <button
                        key={tab.key}
                        type="button"
                        onClick={() => setFilter(tab.key)}
                        aria-pressed={isActive}
                        className={`relative min-h-[40px] rounded-xl px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D14D15] ${
                          isActive ? 'text-[#1F2421]' : 'text-[#575D59] hover:text-[#1F2421]'
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="activeFilterBackground"
                            transition={{type: 'spring', stiffness: 380, damping: 30}}
                            className="absolute inset-0 rounded-xl bg-white shadow-sm"
                          />
                        )}
                        <span className="relative z-10 flex items-center gap-1.5">
                          <span>{tab.label}</span>
                          <span className="text-xs font-medium text-[#717873] tabular-nums">
                            ({counts[tab.key]})
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Animated Grid */}
              <motion.div
                layout
                className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3"
              >
                <AnimatePresence mode="popLayout">
                  {filteredAnimals.map((animal, index) => (
                    <AnimalCard
                      key={animal.id}
                      animal={animal}
                      index={index}
                      onAdoptClick={handleAdoptClick}
                    />
                  ))}
                </AnimatePresence>
              </motion.div>
            </div>
          </section>

          {/* Adoption Process Section */}
          <section id="process" className="mx-auto max-w-6xl px-6 py-16 lg:py-20">
            <div className="max-w-2xl">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#1F2421] text-balance">
                透明且安心的四步驟認養流程
              </h2>
              <p className="mt-2.5 text-[15px] leading-relaxed text-[#575D59]">
                我們希望每一次媒合都建立在充分了解與彼此信任之上，讓毛孩與您的家庭都能自在適應。
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {ADOPTION_STEPS.map((step, idx) => (
                <motion.div
                  key={step.number}
                  initial={{opacity: 0, y: 20}}
                  whileInView={{opacity: 1, y: 0}}
                  viewport={{once: true, amount: 0.25}}
                  transition={{
                    duration: 0.4,
                    delay: idx * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="rounded-[20px] border border-[#E6E0D4] bg-white p-6"
                >
                  <div className="text-sm font-bold text-[#D14D15] tabular-nums">
                    {step.number}.
                  </div>
                  <h3 className="mt-2 text-lg font-bold text-[#1F2421]">{step.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#575D59]">
                    {step.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </section>

          {/* Warm Story / Shelter Mission Section */}
          <section id="story" className="border-t border-[#EAE4D7] bg-[#F6F3EC] py-16">
            <div className="mx-auto max-w-6xl px-6">
              <motion.div
                initial={{opacity: 0, y: 18}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, amount: 0.25}}
                transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
                className="flex flex-col justify-between gap-8 rounded-[24px] border border-[#E2DCCE] bg-white p-8 sm:p-12 lg:flex-row lg:items-center"
              >
                <div className="max-w-2xl">
                  <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#1F2421] text-balance">
                    還沒決定好要帶哪位毛孩回家嗎？歡迎先來交個朋友
                  </h2>
                  <p className="mt-3 text-[15px] leading-relaxed text-[#575D59]">
                    暖窩每週二至週日開放預約互動，現場不收取任何入場費。您可以安靜地陪貓咪喝杯熱茶，或與狗狗在庭院散步認識彼此，找到真正契合的生活步調。
                  </p>
                </div>

                <div className="shrink-0">
                  <button
                    type="button"
                    onClick={handleOpenGeneralVisit}
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#1F2421] px-6 py-3 text-sm font-semibold text-white transition-all duration-150 hover:bg-[#343D38] active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F2421] focus-visible:ring-offset-2"
                  >
                    <span>預約現場探訪互動</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </motion.div>
            </div>
          </section>
        </main>

        {/* Footer with Contact Info */}
        <footer id="contact" className="bg-[#1B231E] text-[#E6ECE7]">
          <div className="mx-auto max-w-6xl px-6 py-14 lg:py-16">
            <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
              {/* Brand Summary */}
              <div className="md:col-span-5">
                <div className="text-xl font-bold tracking-tight text-white">毛孩暖窩</div>
                <p className="mt-3 max-w-sm text-sm leading-relaxed tracking-wide text-[#B7C3BA]">
                  致力於流浪犬貓的醫療照護、親人訓練與安心媒合，讓每一個等待愛的小生命，都能遇見屬於自己的溫暖歸宿。
                </p>
              </div>

              {/* Contact Details */}
              <div className="md:col-span-4 space-y-3.5">
                <h3 className="text-sm font-semibold tracking-wide text-white">聯絡資訊</h3>
                <ul className="space-y-3 text-sm text-[#C8D2CA]">
                  <li className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F28B50]" aria-hidden="true" />
                    <span>台北市大安區暖陽巷 28 號 1 樓</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Phone className="h-4 w-4 shrink-0 text-[#F28B50]" aria-hidden="true" />
                    <a
                      href="tel:0227085520"
                      className="tabular-nums hover:text-white transition-colors"
                    >
                      (02) 2708-5520
                    </a>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Mail className="h-4 w-4 shrink-0 text-[#F28B50]" aria-hidden="true" />
                    <a
                      href="mailto:hello@warmpaws.tw"
                      className="hover:text-white transition-colors"
                    >
                      hello@warmpaws.tw
                    </a>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#F28B50]" aria-hidden="true" />
                    <span className="tabular-nums">
                      週二至週日 11:00 – 19:00（週一消毒公休）
                    </span>
                  </li>
                </ul>
              </div>

              {/* Quick Navigation */}
              <div className="md:col-span-3 space-y-3.5">
                <h3 className="text-sm font-semibold tracking-wide text-white">快速導覽</h3>
                <ul className="space-y-2.5 text-sm text-[#C8D2CA]">
                  <li>
                    <a href="#animals" className="hover:text-white transition-colors">
                      待認養毛孩
                    </a>
                  </li>
                  <li>
                    <a href="#process" className="hover:text-white transition-colors">
                      認養流程說明
                    </a>
                  </li>
                  <li>
                    <a href="#story" className="hover:text-white transition-colors">
                      暖窩理念與預約
                    </a>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={handleOpenGeneralVisit}
                      className="text-left hover:text-white transition-colors cursor-pointer"
                    >
                      線上預約參觀
                    </button>
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/12 pt-6 text-xs text-[#94A398] sm:flex-row sm:items-center">
              <p>© 2026 毛孩暖窩動物認養與中途之家．用認養代替購買</p>
              <p>所有認養申請皆採免費預約制</p>
            </div>
          </div>
        </footer>

        <AdoptionModal
          isOpen={modalOpen}
          selectedAnimal={selectedAnimal}
          onClose={() => setModalOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
