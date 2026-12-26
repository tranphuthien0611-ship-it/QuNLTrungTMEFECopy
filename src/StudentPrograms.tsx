import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { Icon, action, fee } from './StudentUi'
import { StudentFees, StudentRoadmap, StudentSchedule, dateLabel, foundation, type StudentEnrollment } from './StudentLearning'

const studentPages = [
  { id: 'courses', label: 'Chương trình', icon: 'book' },
  { id: 'schedule', label: 'Thời khóa biểu', icon: 'calendar' },
  { id: 'fees', label: 'Học phí', icon: 'wallet' },
  { id: 'roadmap', label: 'Lộ trình học', icon: 'route' },
] as const
type StudentPage = (typeof studentPages)[number]['id']

const levels = [
  { code: 'A1', name: 'Cơ bản', bg: 'bg-[#e4f5e9]', text: 'text-[#176540]' },
  { code: 'A2', name: 'Sơ cấp', bg: 'bg-[#e5f1ff]', text: 'text-[#244e85]' },
  { code: 'B1', name: 'Trung cấp', bg: 'bg-[#fdf0da]', text: 'text-[#80520d]' },
  { code: 'B2', name: 'Trung cấp cao', bg: 'bg-[#eee8fd]', text: 'text-[#614198]' },
  { code: 'C1', name: 'Nâng cao', bg: 'bg-[#fbe9e5]', text: 'text-[#883d37]' },
  { code: 'C2', name: 'Thành thạo', bg: 'bg-[#dff3f1]', text: 'text-[#1c6661]' },
] as const

const tracks = ['Tiếng Anh tổng quát', 'Giao tiếp', 'IELTS', 'TOEIC', 'Cambridge'] as const
const colors = [
  ['#dff4e8', '#206444', '#a4dbba', '#f6fffa'],
  ['#e1edfc', '#294d86', '#a9c4ef', '#f6faff'],
  ['#f1e9fc', '#67408f', '#d6baff', '#fcf8ff'],
  ['#fff0da', '#81531c', '#edc68c', '#fffaf1'],
  ['#ffede6', '#8c4536', '#efb4a0', '#fff8f5'],
] as const

type Course = {
  title: string
  track: (typeof tracks)[number]
  level: (typeof levels)[number]['code']
  description: string
  weeks: number
  price: number
  starts: number | Date
  art: string
}

const courses: Course[] = [
  { title: foundation.title, track: 'Tiếng Anh tổng quát', level: foundation.level, description: 'Làm quen với phát âm, từ vựng và những mẫu câu dùng hằng ngày.', weeks: foundation.weeks, price: foundation.tuition, starts: foundation.start, art: 'Aa' },
  { title: 'Giao tiếp trong đời sống', track: 'Giao tiếp', level: 'A2', description: 'Luyện phản xạ qua tình huống mua sắm, đi lại và trò chuyện hằng ngày.', weeks: 8, price: 2800000, starts: 13, art: 'Hi!' },
  { title: 'IELTS Foundation', track: 'IELTS', level: 'B1', description: 'Xây nền bốn kỹ năng và làm quen với các dạng bài trong kỳ thi IELTS.', weeks: 12, price: 4500000, starts: 16, art: 'IELTS' },
  { title: 'TOEIC Nghe & Đọc', track: 'TOEIC', level: 'B1', description: 'Luyện nghe thông báo, đọc email và xử lý các tình huống công sở.', weeks: 10, price: 3600000, starts: 19, art: 'TOEIC' },
  { title: 'Cambridge B2 First', track: 'Cambridge', level: 'B2', description: 'Luyện viết bài luận, thảo luận và thực hành theo cấu trúc đề B2 First.', weeks: 12, price: 4800000, starts: 23, art: 'B2' },
  { title: 'Tiếng Anh học thuật', track: 'Tiếng Anh tổng quát', level: 'C1', description: 'Đọc tài liệu chuyên sâu, viết có dẫn chứng và trình bày lập luận rõ ràng.', weeks: 10, price: 4200000, starts: 26, art: 'C1' },
  { title: 'Thuyết trình & tranh biện', track: 'Giao tiếp', level: 'C2', description: 'Thực hành diễn đạt sắc thái, phản biện và điều chỉnh giọng điệu theo ngữ cảnh.', weeks: 8, price: 3900000, starts: 30, art: 'C2' },
]

function HeroArt() {
  return <svg aria-hidden="true" viewBox="0 0 520 290" className="h-auto w-full max-w-[515px]" fill="none">
    <defs>
      <linearGradient id="heroDisc" x1="198" y1="12" x2="469" y2="282" gradientUnits="userSpaceOnUse"><stop stopColor="#d4f2e0"/><stop offset="1" stopColor="#9cd7b2"/></linearGradient>
      <linearGradient id="bookPage" x1="285" y1="145" x2="369" y2="240" gradientUnits="userSpaceOnUse"><stop stopColor="#fffff7"/><stop offset="1" stopColor="#e9f5e7"/></linearGradient>
      <pattern id="heroDots" width="9" height="9" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.15" fill="#569975"/></pattern>
      <filter id="artShadow" x="-40%" y="-30%" width="180%" height="180%"><feDropShadow dx="0" dy="8" stdDeviation="7" floodColor="#225c3d" floodOpacity=".18"/></filter>
    </defs>
    <circle cx="342" cy="135" r="126" fill="url(#heroDisc)"/>
    <circle cx="342" cy="135" r="111" stroke="#fff" strokeOpacity=".62"/>
    <path d="M58 182c21-75 139-128 266-118 114 8 189 44 170 81-16 30-95 52-159 46" stroke="#4d9b71" strokeDasharray="4 7" strokeLinecap="round"/>
    <circle cx="104" cy="105" r="28" fill="url(#heroDots)" opacity=".8"/>
    <ellipse cx="324" cy="259" rx="148" ry="13" fill="#238052" opacity=".13"/>
    <g transform="rotate(-13 176 123)" filter="url(#artShadow)">
      <rect x="128" y="76" width="94" height="87" rx="19" fill="#fffdf0"/>
      <path d="M147 154v22l24-17" fill="#fffdf0"/>
      <text x="175" y="130" textAnchor="middle" fill="#207249" fontSize="37" fontWeight="800">Aa</text>
    </g>
    <g transform="rotate(12 416 85)" filter="url(#artShadow)">
      <rect x="380" y="51" width="89" height="58" rx="16" fill="#f7d888"/>
      <path d="M445 102v19l-22-15" fill="#f7d888"/>
      <text x="425" y="88" textAnchor="middle" fill="#543b16" fontSize="24" fontWeight="800">Hi!</text>
    </g>
    <path d="M477 188v20m-10-10h20M246 28v23m-12-11h24M96 201v14m-7-7h14" stroke="#347d58" strokeWidth="2" strokeLinecap="round"/>
    <path d="M276 82c17-5 27 5 34 19 4-20 17-27 31-25" stroke="#508f67" strokeWidth="2" strokeLinecap="round"/>
    <g filter="url(#artShadow)">
      <path d="M319 173c-34-27-73-35-124-25l-15 69c49-4 92 6 130 30 43-24 87-28 141-17l-4-73c-51-18-92-13-128 16Z" fill="#185b3b" stroke="#125135" strokeWidth="4" strokeLinejoin="round"/>
      <path d="M317 169c-36-28-72-38-119-30l-7 72c48-7 85 3 120 27 38-21 81-29 130-16l-5-73c-46-15-85-8-119 20Z" fill="#b7d9ad" stroke="#30764e" strokeWidth="2" strokeLinejoin="round"/>
      <path d="M317 168c-33-28-70-40-116-35l-7 70c47-5 83 8 117 34Z" fill="url(#bookPage)" stroke="#81a986" strokeWidth="1.5"/>
      <path d="M317 168c37-30 77-41 117-26l4 71c-45-12-87 0-127 24Z" fill="url(#bookPage)" stroke="#81a986" strokeWidth="1.5"/>
      <path d="M217 153c30 1 53 8 80 25m-82-10c32 1 54 10 80 25m-81-10c30 1 50 8 77 24m43-29c28-19 53-24 82-20m-83 34c27-17 54-23 84-20m-85 34c25-16 47-21 76-20" stroke="#98b99a" strokeWidth="2" strokeLinecap="round"/>
      <path d="m382 141 1 54 10-8 11 5-1-54c-8 0-13 1-21 3Z" fill="#e9b957"/>
    </g>
  </svg>
}

function CourseArt({ course }: { course: Course }) {
  const [bg, dark, accent, paper] = colors[tracks.indexOf(course.track)]
  return <div className="relative grid h-[152px] place-items-center overflow-hidden" style={{ background: bg, color: dark }}>
    <svg aria-hidden="true" viewBox="0 0 350 152" fill="none" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice">
      <circle cx="227" cy="81" r="68" fill={accent} opacity=".45"/>
      <circle cx="227" cy="81" r="57" stroke={paper} strokeWidth="1.4"/>
      <path d="M59 126c29-64 143-105 242-103m-32 116c32-11 55-27 74-49" stroke={dark} opacity=".38" strokeDasharray="3 6" strokeLinecap="round"/>
      <path d="M119 89v16m-8-8h16m167-49v14m-7-7h14" stroke={dark} strokeWidth="1.6" strokeLinecap="round"/>
      <g transform="rotate(-12 200 85)">
        <rect x="141" y="52" width="119" height="75" rx="12" fill={accent} stroke={dark} strokeOpacity=".38"/>
      </g>
      <g transform="rotate(9 219 77)">
        <rect x="158" y="40" width="123" height="78" rx="13" fill={paper} stroke={dark} strokeOpacity=".44"/>
        <text x="219" y="91" textAnchor="middle" fill={dark} fontSize={course.art.length > 3 ? '25' : '38'} fontWeight="800">{course.art}</text>
      </g>
    </svg>
    <span className="absolute top-3.5 left-3.5 rounded-full bg-white px-3 py-1.5 text-xs font-bold">CEFR · {course.level}</span>
  </div>
}

const field = 'min-h-11 w-full rounded-xl border border-efe-line bg-white px-3.5 py-2.5 text-sm text-efe-ink focus-visible:outline-efe'
const normalized = (value: string) => value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').trim()
function startDate(days: number | Date) {
  if (days instanceof Date) return dateLabel(days)
  const date = new Date()
  date.setDate(date.getDate() + days)
  return dateLabel(date)
}

function Enrollment({ course, onClose, onSubmitted }: { course: Course; onClose: () => void; onSubmitted: (studentName: string) => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const confirmButton = useRef<HTMLButtonElement>(null)
  const [submitted, setSubmitted] = useState('')
  useEffect(() => {
    const element = dialog.current
    element?.showModal()
    return () => { element?.close() }
  }, [])
  useEffect(() => { if (submitted) confirmButton.current?.focus() }, [submitted])
  const close = () => {
    dialog.current?.close()
    onClose()
  }
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const studentName=String(form.get('name')).trim();onSubmitted(studentName);setSubmitted(studentName)
  }
  return <dialog ref={dialog} aria-labelledby="enrollment-title" onCancel={e => { e.preventDefault(); close() }} onClick={e => { if (e.target === e.currentTarget) close() }} className="fixed inset-0 m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-[475px] overflow-auto rounded-2xl border-0 bg-white p-0 text-efe-ink shadow-2xl backdrop:bg-[#122b21]/60">
    <section className="p-6 sm:p-8">
      <button type="button" onClick={close} aria-label="Đóng đăng ký" className="absolute top-3 right-3 grid size-11 cursor-pointer place-items-center rounded-xl text-efe-muted hover:bg-[#edf7f0]"><Icon name="close"/></button>
      {submitted ? <div className="text-center" role="status">
        <span className="mx-auto mb-4 grid size-14 place-items-center rounded-full bg-[#e6f5eb] text-[#176540]"><Icon name="check" size={26}/></span>
        <h2 id="enrollment-title" className="text-2xl font-bold tracking-tight">Đăng ký mẫu thành công</h2>
        <p className="mt-3 text-sm leading-6 text-efe-muted">Cảm ơn {submitted}! Bạn đã hoàn tất đăng ký mẫu cho khóa <strong>{course.title} · {course.level}</strong>. Thông tin không được gửi đến trung tâm.</p>
        <button type="button" ref={confirmButton} onClick={close} className={`${action} mt-6 w-full`}>Quay lại chương trình</button>
      </div> : <>
        <span className="mb-3 grid size-11 place-items-center rounded-xl bg-[#e6f5eb] text-[#176540]"><Icon name="book"/></span>
        <h2 id="enrollment-title" className="text-2xl font-bold tracking-tight">Đăng ký học</h2>
        <p className="mt-2 text-sm leading-6 text-efe-muted">Nhập thông tin liên hệ để trải nghiệm quy trình đăng ký mẫu.</p>
        <div className="mt-4 rounded-xl bg-[#edf7f0] p-4">
          <p className="font-bold">{course.title}</p>
          <p className="mt-1 text-sm text-efe-muted">{course.track} · Cấp độ {course.level}</p>
        </div>
        <form onSubmit={submit} className="mt-5 grid gap-4">
          <label className="grid gap-1.5 text-sm font-semibold">Họ và tên<input autoFocus name="name" required pattern=".*\S.*" autoComplete="name" placeholder="Ví dụ: Nguyễn Minh Anh" className={field}/></label>
          <label className="grid gap-1.5 text-sm font-semibold">Số điện thoại<input name="phone" type="tel" required pattern="(?:\+84|0)[0-9]{9}" title="Nhập số điện thoại Việt Nam, không có dấu cách (ví dụ: 0901234567)" autoComplete="tel" placeholder="Ví dụ: 0901234567" className={field}/></label>
          <div className="mt-1 flex flex-wrap justify-end gap-2">
            <button type="button" onClick={close} className="min-h-11 cursor-pointer rounded-xl border border-efe-line px-4 text-sm font-semibold hover:bg-[#f4f8f5]">Hủy</button>
            <button type="submit" className={action}>Xác nhận đăng ký <Icon name="arrow" size={17}/></button>
          </div>
        </form>
      </>}
    </section>
  </dialog>
}

export default function StudentPrograms({ name, onLogout, onEnrollment }: { name: string; onLogout: () => void; onEnrollment: (studentName: string, courseName: string, price: number) => void }) {
  const [page, setPage] = useState<StudentPage>('courses')
  const pageFocus = useRef<'student-content' | 'course-catalog' | null>(null)
  const [query, setQuery] = useState('')
  const [level, setLevel] = useState('')
  const [track, setTrack] = useState('')
  const [selected, setSelected] = useState<Course | null>(null)
  const [myEnrollments, setMyEnrollments] = useState<StudentEnrollment[]>([])
  const enrollmentTrigger = useRef<HTMLButtonElement>(null)
  const filtered = courses.filter(course => (!level || course.level === level) && (!track || course.track === track) && normalized(`${course.title} ${course.track} ${course.level} ${course.description}`).includes(normalized(query)))
  const clear = () => { setQuery(''); setLevel(''); setTrack('') }
  const initials = name.trim().split(/\s+/).slice(-2).map(word => word[0]).join('').toUpperCase()
  const navigate = (next: StudentPage) => {
    if (next === page) return
    pageFocus.current = 'student-content'
    setPage(next)
  }
  useEffect(() => {
    if (!pageFocus.current) return
    const target = document.getElementById(pageFocus.current)
    if (pageFocus.current === 'student-content') window.scrollTo(0, 0)
    else target?.scrollIntoView({ block: 'start' })
    target?.focus({ preventScroll: true })
    pageFocus.current = null
  }, [page])

  return <div className="min-h-screen bg-[#f6f9f7] font-sans text-efe-ink">
    <header className="border-b border-efe-line bg-white">
      <div className={`mx-auto grid max-w-[1360px] grid-cols-[1fr_auto] items-center gap-x-4 gap-y-3 px-4 py-3 sm:px-8 md:gap-8 lg:px-10 ${page === 'courses' ? 'md:grid-cols-[auto_minmax(0,1fr)_auto]' : ''}`}>
        <div className="flex items-center gap-3">
          <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-efe text-sm font-extrabold tracking-tight text-white">EFE</span>
          <div><p className="text-base leading-tight font-bold">EFE Center</p><p className="mt-0.5 hidden text-sm text-efe-muted sm:block">English For Everyone</p></div>
        </div>
        {page === 'courses' && <form role="search" className="col-span-2 row-start-2 flex min-w-0 items-center rounded-xl border border-efe-line bg-[#f6f9f7] pl-3 text-efe-muted focus-within:border-efe md:col-span-1 md:row-auto" onSubmit={e => { e.preventDefault(); document.getElementById('course-catalog')?.focus() }}>
          <Icon name="search" size={19}/>
          <input type="search" aria-label="Tìm khóa học" value={query} onChange={e => setQuery(e.target.value)} placeholder="Tìm khóa học, cấp độ hoặc chương trình…" className="min-w-0 grow bg-transparent px-2 py-3 text-sm text-efe-ink placeholder:text-efe-muted"/>
          <button type="submit" className="m-1 min-h-11 shrink-0 cursor-pointer rounded-lg bg-[#e2f2e8] px-3 text-sm font-bold text-[#18613d] hover:bg-[#cce8d6]">Tìm kiếm</button>
        </form>}
        <div className="flex min-w-0 items-center gap-2 sm:gap-3">
          <span aria-hidden="true" className="hidden size-10 shrink-0 place-items-center rounded-full bg-[#e6f5eb] text-sm font-bold text-[#18613d] sm:grid">{initials}</span>
          <div className="hidden max-w-36 lg:block"><p className="truncate text-sm font-bold" title={name}>{name}</p><p className="text-sm text-efe-muted">Học viên</p></div>
          <button type="button" onClick={onLogout} className="flex min-h-11 shrink-0 cursor-pointer items-center gap-1.5 rounded-xl px-2 text-sm font-semibold text-efe-muted hover:bg-[#edf7f0]"><Icon name="exit" size={18}/>Đăng xuất</button>
        </div>
      </div>
      <div className="border-t border-efe-line">
        <nav aria-label="Điều hướng học viên" className="mx-auto grid max-w-[1360px] grid-cols-2 gap-1 px-4 py-1.5 sm:flex sm:gap-2 sm:px-8 lg:px-10">
          {studentPages.map(item => <button key={item.id} type="button" aria-current={page === item.id ? 'page' : undefined} onClick={() => navigate(item.id)} className={`flex min-h-11 cursor-pointer items-center gap-2 rounded-lg px-2.5 py-2 text-left text-sm font-semibold sm:px-4 ${page === item.id ? 'bg-[#e4f3e9] text-[#18583a]' : 'text-efe-muted hover:bg-[#f0f7f2]'}`}><Icon name={item.icon} size={18}/>{item.label}</button>)}
        </nav>
      </div>
    </header>

    <main id="student-content" tabIndex={-1} className="mx-auto max-w-[1360px] px-4 pt-5 pb-12 sm:px-8 lg:px-10">
      {page === 'schedule' && <StudentSchedule enrollments={myEnrollments}/>}
      {page === 'fees' && <StudentFees enrollments={myEnrollments}/>}
      {page === 'roadmap' && <StudentRoadmap enrollments={myEnrollments} openCourses={code => { clear(); setLevel(code); pageFocus.current = 'course-catalog'; setPage('courses') }}/>}
      {page === 'courses' && <>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-sm">
        <div className="flex items-center gap-2 font-semibold text-[#18613d]"><Icon name="book" size={18}/> Chương trình học</div>
        <p className="max-w-full text-efe-muted [overflow-wrap:anywhere]">Chào mừng, <strong className="text-efe-ink">{name}</strong></p>
      </div>
      <section aria-labelledby="hero-title" className="relative isolate grid overflow-hidden rounded-[20px] border border-[#c9e6d4] bg-[#e4f4e9] sm:grid-cols-[1.05fr_1fr]">
        <div className="z-10 self-center px-6 py-7 sm:py-8 lg:px-11">
          <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#c2decc] bg-white/65 px-3 py-1.5 text-xs font-bold tracking-[.12em] text-[#1b6240] uppercase"><span className="size-1.5 rounded-full bg-efe"/> Học tiếng Anh cùng EFE</p>
          <h1 id="hero-title" className="max-w-[660px] text-[clamp(2rem,3.55vw,3.25rem)] leading-[1.1] font-extrabold tracking-[-.045em] text-[#153c29]">Bắt đầu hành trình<br className="hidden lg:block"/> tiếng Anh của bạn</h1>
          <p className="mt-3 max-w-[420px] text-sm leading-6 text-[#3d5b4b] sm:text-base">Tìm lớp phù hợp với trình độ và mục tiêu, từ những câu giao tiếp đầu tiên đến các kỳ thi quốc tế.</p>
          <button type="button" onClick={() => navigate('roadmap')} className={`${action} mt-5`}>Khám phá lộ trình <Icon name="arrow" size={18}/></button>
        </div>
        <div className="hidden items-center justify-center pr-5 sm:flex"><HeroArt/></div>
      </section>

      <section id="course-levels" tabIndex={-1} aria-labelledby="levels-title" className="mt-7 scroll-mt-4">
        <div className="mb-3 flex flex-wrap items-end justify-between gap-1">
          <h2 id="levels-title" className="text-xl font-bold tracking-tight">Khám phá theo cấp độ</h2>
          <p className="text-sm text-efe-muted">6 cấp độ theo khung CEFR</p>
        </div>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
          {levels.map(item => <button type="button" key={item.code} aria-pressed={level === item.code} onClick={() => setLevel(level === item.code ? '' : item.code)} className={`flex min-h-[64px] min-w-0 cursor-pointer items-center gap-2.5 rounded-xl border px-3 py-2 text-left text-sm font-semibold transition-colors hover:border-efe ${level === item.code ? 'border-efe bg-[#eaf6ee] ring-1 ring-efe' : 'border-efe-line bg-white'}`}>
            <span className={`grid size-9 shrink-0 place-items-center rounded-lg text-sm font-extrabold ${item.bg} ${item.text}`}>{item.code}</span>{item.name}
          </button>)}
        </div>
      </section>

      <section id="course-catalog" tabIndex={-1} aria-labelledby="catalog-title" className="mt-7 scroll-mt-4 border-t border-efe-line pt-5">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <div><h2 id="catalog-title" className="text-[26px] leading-tight font-extrabold tracking-tight">Khóa học đang mở đăng ký</h2><p aria-live="polite" className="mt-1.5 text-sm text-efe-muted">{filtered.length} khóa học{query.trim() ? ` cho “${query.trim()}”` : ' phù hợp'} <span className="sr-only">với bộ lọc hiện tại</span></p></div>
          <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto">
            <span className="hidden text-efe-muted sm:block"><Icon name="filter" size={19}/></span>
            <label className="relative min-w-0 flex-auto sm:flex-initial"><span className="sr-only">Lọc theo cấp độ</span><select value={level} onChange={e => setLevel(e.target.value)} className={`${field} cursor-pointer appearance-none pr-9`}>
              <option value="">Tất cả cấp độ</option>{levels.map(item => <option key={item.code} value={item.code}>{item.name} {item.code}</option>)}
            </select><span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2"><Icon name="down" size={15}/></span></label>
            <label className="relative min-w-0 flex-auto sm:flex-initial"><span className="sr-only">Lọc theo chương trình</span><select value={track} onChange={e => setTrack(e.target.value)} className={`${field} cursor-pointer appearance-none pr-9`}>
              <option value="">Tất cả chương trình</option>{tracks.map(item => <option key={item}>{item}</option>)}
            </select><span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2"><Icon name="down" size={15}/></span></label>
            {(level || track || query) && <button type="button" onClick={clear} className="min-h-11 cursor-pointer rounded-lg px-2 text-sm font-semibold text-[#18613d] hover:bg-[#e4f3e9]">Xóa lọc</button>}
          </div>
        </div>
        {filtered.length ? <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map(course => <article key={course.title} className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-efe-line bg-white shadow-[0_3px_12px_#173c2409]">
            <CourseArt course={course}/>
            <div className="flex grow flex-col p-4 sm:p-5">
              <p className="text-sm font-semibold text-[#1c6942]">{course.track}</p>
              <h3 className="mt-1 text-xl font-bold tracking-tight">{course.title}</h3>
              <p className="mt-2 grow text-sm leading-6 text-efe-muted">{course.description}</p>
              <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm text-efe-muted"><span className="flex items-center gap-1.5"><Icon name="clock" size={16}/>{course.weeks} tuần</span><span className="flex items-center gap-1.5"><Icon name="calendar" size={16}/>Khai giảng {startDate(course.starts)}</span></div>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-efe-line pt-3"><div><p className="text-sm text-efe-muted">Học phí</p><p className="text-lg font-extrabold tracking-tight text-[#18613d]">{fee(course.price)}</p></div><button type="button" aria-label={`Đăng ký học: ${course.title}`} onClick={e => { enrollmentTrigger.current = e.currentTarget; setSelected(course) }} className={action}>Đăng ký học <Icon name="arrow" size={16}/></button></div>
            </div>
          </article>)}
        </div> : <div className="rounded-xl border border-dashed border-efe-line bg-white p-8 text-center"><h3 className="font-bold">Không tìm thấy khóa học</h3><p className="mt-2 text-sm text-efe-muted">Hãy thử từ khóa khác hoặc bỏ bớt bộ lọc.</p><button type="button" onClick={clear} className={`${action} mt-4`}>Xem tất cả khóa học</button></div>}
      </section>
      <p className="mt-7 text-sm text-efe-muted">Lịch khai giảng và học phí trên trang là dữ liệu minh họa.</p>
      </>}
    </main>
    {selected && <Enrollment course={selected} onClose={() => { setSelected(null); enrollmentTrigger.current?.focus() }} onSubmitted={studentName => {if(selected){const enrollment={courseName:selected.title,price:selected.price,registeredAt:new Date().toLocaleDateString("vi-VN")};setMyEnrollments([...myEnrollments,enrollment]);onEnrollment(studentName,selected.title,selected.price)}}}/>}
  </div>
}
