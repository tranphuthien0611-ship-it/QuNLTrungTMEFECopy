import { useEffect, useRef, useState } from 'react'
import { Icon, Pill, StudentHeading, action, fee, outline, panel } from './StudentUi'

export const foundation = {
  title: 'Tiếng Anh nền tảng',
  level: 'A1',
  code: 'EFE-A1-01',
  teacher: 'Nguyễn Thu Hà',
  room: 'P.203',
  start: new Date(2027, 0, 5),
  tuition: 2400000,
  due: new Date(2027, 0, 28),
  weeks: 8,
  time: '18:00–19:30',
} as const

const className = `${foundation.title} ${foundation.level}`
const weekdays = ['Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy', 'Chủ nhật']
const addDays = (date: Date, days: number) => new Date(date.getFullYear(), date.getMonth(), date.getDate() + days)
const monday = (date: Date) => addDays(date, -((date.getDay() + 6) % 7))
export const dateLabel = (date: Date) => date.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' })
const dayLabel = (date: Date) => `${String(date.getDate()).padStart(2, '0')}/${String(date.getMonth() + 1).padStart(2, '0')}`
const weekday = (date: Date) => weekdays[(date.getDay() + 6) % 7]
function vietnamClock() {
  const time = new Date(Date.now() + 7 * 3600000)
  return { day: new Date(time.getUTCFullYear(), time.getUTCMonth(), time.getUTCDate()), minutes: time.getUTCHours() * 60 + time.getUTCMinutes() }
}

const lessons = Array.from({ length: foundation.weeks * 2 }, (_, i) => addDays(foundation.start, Math.floor(i / 2) * 7 + (i % 2) * 2))
const firstWeek = monday(foundation.start)
const lastWeek = monday(lessons[lessons.length - 1])
const receipt = { id: 'PT-A1-0001', date: foundation.start, amount: 1200000, method: 'Chuyển khoản (mẫu)' }

export function StudentSchedule() {
  const now = vietnamClock()
  const thisWeek = monday(now.day)
  const [week, setWeek] = useState(() => thisWeek < firstWeek ? firstWeek : thisWeek > lastWeek ? lastWeek : thisWeek)
  const days = Array.from({ length: 7 }, (_, i) => addDays(week, i))
  const upcoming = (date: Date) => date > now.day || (+date === +now.day && now.minutes < 19 * 60 + 30)
  const nextLessons = lessons.filter(upcoming).slice(0, 3)
  const weekLessons = lessons.filter(date => date >= week && date <= days[6])
  const isCurrentWeek = +week === +thisWeek

  function lessonDetails(date: Date) {
    return <><p className="flex items-center gap-1.5 text-sm font-semibold text-[#18583a]"><Icon name="clock" size={15}/>{foundation.time}</p>
      <p className="mt-1.5 text-sm leading-5 font-bold">{className}</p>
      <p className="mt-1 text-sm leading-5 text-efe-muted">{foundation.teacher} · {foundation.room}</p>
      <div className="mt-2"><Pill tone={upcoming(date) ? 'mint' : 'neutral'}>{upcoming(date) ? 'Sắp tới' : 'Đã học'}</Pill></div></>
  }

  return <>
    <StudentHeading title="Thời khóa biểu" description="Xem lịch học theo tuần và chuẩn bị cho các buổi học tiếp theo."/>
    <div className="mb-5 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#c7e3d0] bg-[#e8f5eb] px-4 py-4 sm:px-6">
      <div className="flex items-center gap-3"><span className="grid size-11 shrink-0 place-items-center rounded-xl bg-white text-[#18613d]"><Icon name="book"/></span><div><p className="font-bold">{className}</p><p className="mt-1 text-sm text-efe-muted">{foundation.code} · Bắt đầu {dateLabel(foundation.start)}</p></div></div>
      <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm font-medium text-efe-muted"><span className="flex items-center gap-1.5"><Icon name="calendar" size={17}/>Thứ Ba, Thứ Năm</span><span className="flex items-center gap-1.5"><Icon name="clock" size={17}/>{foundation.time}</span><span className="flex items-center gap-1.5"><Icon name="pin" size={17}/>{foundation.room}</span></div>
    </div>
    <section className={`${panel} p-4 sm:p-5`} aria-labelledby="school-week-title">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div><h2 id="school-week-title" aria-live="polite" className="text-xl font-bold tracking-tight">{dayLabel(week)} – {dateLabel(days[6])}</h2><p className="mt-1 text-sm text-efe-muted">{isCurrentWeek ? 'Tuần hiện tại' : 'Lịch theo tuần'} · Giờ Việt Nam</p></div>
        <div className="flex flex-wrap gap-1.5">
          <button type="button" aria-label="Tuần trước" className={`${outline} px-3`} onClick={() => setWeek(date => addDays(date, -7))}><Icon name="left" size={18}/></button>
          <button type="button" className={outline} onClick={() => setWeek(thisWeek)}>Tuần hiện tại</button>
          <button type="button" aria-label="Tuần sau" className={`${outline} px-3`} onClick={() => setWeek(date => addDays(date, 7))}><Icon name="right" size={18}/></button>
        </div>
      </div>
      <ol className="hidden grid-cols-7 overflow-hidden rounded-xl border border-efe-line lg:grid">
        {days.map(date => {
          const today = +date === +now.day
          const hasClass = weekLessons.some(item => +item === +date)
          return <li key={+date} className="min-w-0 border-r border-efe-line last:border-r-0">
            <div className={`border-b border-efe-line px-2.5 py-2.5 ${today ? 'bg-[#e4f3e9] text-[#18613d]' : 'bg-[#f6f9f7]'}`}><p className="text-sm font-semibold">{weekday(date)}</p><p className="mt-0.5 text-sm text-efe-muted">{dayLabel(date)}</p></div>
            <div className="min-h-[160px] p-2">{hasClass ? <div className={`rounded-lg border-l-2 p-2 ${upcoming(date) ? 'border-efe bg-[#eaf6ee]' : 'border-[#9bb3a5] bg-[#f1f5f2]'}`}>{lessonDetails(date)}</div> : <p className="p-2 text-sm text-efe-muted">Không có lớp</p>}</div>
          </li>
        })}
      </ol>
      <ul className="grid gap-2 lg:hidden" aria-label="Buổi học trong tuần">
        {weekLessons.map(date => <li key={+date} className="rounded-xl border border-efe-line bg-[#f5faf6] p-3"><p className="mb-2 text-sm font-bold">{weekday(date)}, {dateLabel(date)}</p>{lessonDetails(date)}</li>)}
      </ul>
      {!weekLessons.length && <div className="mt-3 rounded-xl bg-[#f2f7f3] p-3 text-sm text-efe-muted">Không có buổi học trong tuần này. {thisWeek < firstWeek && <button type="button" onClick={() => setWeek(firstWeek)} className="ml-1 min-h-11 cursor-pointer font-bold text-[#18613d] underline underline-offset-4">Đến tuần khai giảng</button>}</div>}
    </section>
    <section className="mt-6" aria-labelledby="next-lessons-title">
      <h2 id="next-lessons-title" className="mb-3 text-xl font-bold tracking-tight">Buổi học sắp tới</h2>
      {nextLessons.length ? <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{nextLessons.map(date => <li key={+date} className={`${panel} flex items-start gap-3 p-4`}>
        <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#eaf6ee] text-[#18613d]"><Icon name="calendar"/></span><div><p className="font-bold">{weekday(date)}, {dateLabel(date)}</p><p className="mt-1 text-sm text-efe-muted">{foundation.time} · {foundation.teacher} · {foundation.room}</p></div>
      </li>)}</ul> : <p className={`${panel} p-4 text-sm text-efe-muted`}>Lịch mẫu của lớp đã kết thúc, không còn buổi học sắp tới.</p>}
    </section>
  </>
}

type Detail = 'tuition' | 'receipt'

function FeeDialog({ detail, close }: { detail: Detail; close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const element = dialog.current
    element?.showModal()
    return () => { element?.close() }
  }, [])
  const dismiss = () => { dialog.current?.close(); close() }
  const rows = detail === 'receipt' ? [
    ['Mã biên nhận', receipt.id], ['Ngày ghi nhận', dateLabel(receipt.date)], ['Số tiền', fee(receipt.amount)], ['Hình thức', receipt.method],
  ] : [
    ['Tổng học phí', fee(foundation.tuition)], ['Đã đóng', fee(receipt.amount)], ['Còn phải đóng', fee(foundation.tuition - receipt.amount)], ['Hạn thanh toán', dateLabel(foundation.due)],
  ]
  return <dialog ref={dialog} aria-labelledby="fee-detail-title" onCancel={e => { e.preventDefault(); dismiss() }} onClick={e => { if (e.target === e.currentTarget) dismiss() }} className="fixed inset-0 m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-[460px] overflow-auto rounded-2xl border-0 bg-white p-0 text-efe-ink shadow-2xl backdrop:bg-[#122b21]/60">
    <section className="relative p-6">
      <button aria-label="Đóng chi tiết" type="button" onClick={dismiss} className="absolute top-3 right-3 grid size-11 cursor-pointer place-items-center rounded-xl text-efe-muted hover:bg-[#edf7f0]"><Icon name="close"/></button>
      <span className="mb-3 grid size-11 place-items-center rounded-xl bg-[#e8f5eb] text-[#18613d]"><Icon name="receipt"/></span>
      <h2 id="fee-detail-title" className="text-2xl font-bold tracking-tight">{detail === 'receipt' ? 'Biên nhận học phí' : 'Chi tiết học phí'}</h2>
      <p className="mt-2 text-sm text-efe-muted">{className} · {foundation.code}</p>
      <dl className="mt-4 divide-y divide-efe-line rounded-xl bg-[#f5f9f6] px-4">{rows.map(([label, value]) => <div key={label} className="flex flex-wrap justify-between gap-2 py-2.5 text-sm"><dt className="text-efe-muted">{label}</dt><dd className="font-bold">{value}</dd></div>)}</dl>
      <p className="mt-4 text-sm leading-6 text-efe-muted">Thông tin chỉ dùng để minh họa, không phải chứng từ thu phí thực tế.</p>
      <button type="button" onClick={dismiss} className={`${action} mt-4 w-full`}>Đóng</button>
    </section>
  </dialog>
}

export function StudentFees() {
  const [detail, setDetail] = useState<Detail | null>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const balance = foundation.tuition - receipt.amount
  const overdue = balance > 0 && vietnamClock().day > foundation.due
  const status = balance === 0 ? 'Đã thu' : overdue ? 'Quá hạn' : 'Chờ thanh toán'
  const metrics = [
    { label: 'Tổng học phí', value: foundation.tuition, icon: 'wallet', hint: 'Học phí toàn khóa' },
    { label: 'Đã đóng', value: receipt.amount, icon: 'check', hint: 'Đã ghi nhận 1 giao dịch' },
    { label: 'Còn phải đóng', value: balance, icon: 'clock', hint: `Hạn ${dateLabel(foundation.due)}` },
  ]
  return <>
    <StudentHeading title="Học phí" description="Theo dõi số tiền đã đóng, khoản còn lại và biên nhận theo lớp."/>
    <div className="mb-5 grid gap-3 sm:grid-cols-3">{metrics.map((item, i) => <div key={item.label} className={`${panel} ${i === 2 ? 'border-[#c7e3d0] bg-[#e8f5eb]' : ''} p-4 sm:p-5`}>
      <div className="flex items-center gap-2.5 text-sm font-semibold text-efe-muted"><span className={`grid size-9 place-items-center rounded-lg text-[#18613d] ${i === 2 ? 'bg-white' : 'bg-[#e8f5eb]'}`}><Icon name={item.icon} size={18}/></span>{item.label}</div>
      <p className="mt-3 text-[clamp(1.35rem,2.1vw,1.9rem)] font-extrabold tracking-tight">{fee(item.value)}</p><p className="mt-0.5 text-sm text-efe-muted">{item.hint}</p>
    </div>)}</div>
    <div className="grid items-start gap-4 lg:grid-cols-2">
      <section className={`${panel} p-4 sm:p-5`} aria-labelledby="class-fees-title">
        <h2 id="class-fees-title" className="text-xl font-bold tracking-tight">Học phí theo lớp</h2>
        <div className="mt-4 rounded-xl border border-efe-line bg-[#f7faf8] p-4">
          <div className="flex flex-wrap items-start justify-between gap-2"><div><h3 className="font-bold">{className}</h3><p className="mt-1 text-sm text-efe-muted">{foundation.code} · {foundation.weeks} tuần</p></div><Pill tone={balance === 0 ? 'mint' : overdue ? 'rose' : 'amber'}>{status}</Pill></div>
          <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-efe-line pt-3 text-sm"><div><dt className="text-efe-muted">Hạn thanh toán</dt><dd className="mt-1 font-bold">{dateLabel(foundation.due)}</dd></div><div><dt className="text-efe-muted">Còn phải đóng</dt><dd className="mt-1 font-bold">{fee(balance)}</dd></div></dl>
        </div>
        <button type="button" onClick={e => { trigger.current = e.currentTarget; setDetail('tuition') }} className={`${outline} mt-4`}>Xem chi tiết <Icon name="arrow" size={16}/></button>
      </section>
      <section className={`${panel} p-4 sm:p-5`} aria-labelledby="receipts-title">
        <h2 id="receipts-title" className="text-xl font-bold tracking-tight">Lịch sử giao dịch</h2>
        <div className="mt-4 rounded-xl border border-efe-line bg-[#f7faf8] p-4">
          <div className="flex flex-wrap items-start justify-between gap-2"><div className="flex items-center gap-2.5"><span className="grid size-9 shrink-0 place-items-center rounded-lg bg-[#e5f3ea] text-[#18613d]"><Icon name="receipt" size={18}/></span><div><h3 className="font-bold">{receipt.id}</h3><p className="mt-1 text-sm text-efe-muted">{dateLabel(receipt.date)}</p></div></div><Pill>Đã thu</Pill></div>
          <p className="mt-4 border-t border-efe-line pt-3 text-sm font-bold">{fee(receipt.amount)} <span className="font-medium text-efe-muted">· {receipt.method}</span></p>
        </div>
        <button type="button" onClick={e => { trigger.current = e.currentTarget; setDetail('receipt') }} className={`${outline} mt-4`}>Xem biên nhận <Icon name="arrow" size={16}/></button>
      </section>
    </div>
    <p className="mt-4 flex items-start gap-2 rounded-xl bg-[#eaf6ee] p-4 text-sm leading-6 text-efe-muted"><Icon name="info" size={19}/> Đây là dữ liệu minh họa. Ứng dụng không gửi yêu cầu hoặc thực hiện thanh toán.</p>
    {detail && <FeeDialog detail={detail} close={() => { setDetail(null); requestAnimationFrame(() => trigger.current?.focus()) }}/>}
  </>
}

const roadmap = [
  { code: 'A1', title: 'Cơ bản', weeks: foundation.weeks, goal: 'Giới thiệu bản thân, hiểu câu hỏi quen thuộc và trao đổi nhu cầu đơn giản trong đời sống.', skills: ['Nhận ra tên, số và lời chào trong hội thoại chậm.', 'Tự giới thiệu và hỏi thông tin cá nhân.', 'Hiểu biển báo và hướng dẫn rất ngắn.', 'Điền biểu mẫu và viết lời nhắn ngắn.'], topics: ['Chào hỏi và giới thiệu', 'Gia đình và bạn bè', 'Thói quen hằng ngày', 'Mua sắm và hỏi đường'], lesson: 'Thói quen hằng ngày: nói về lịch sinh hoạt', progress: [38, 25, 25, 12] },
  { code: 'A2', title: 'Sơ cấp', weeks: 8, goal: 'Trao đổi thông tin trong các tình huống quen thuộc như đặt lịch, đi lại và mua sắm.', skills: ['Hiểu ý chính của thông báo ngắn.', 'Trao đổi về kế hoạch, thói quen và sở thích.', 'Tìm thông tin cụ thể trong thực đơn và lịch trình.', 'Viết email xác nhận hoặc đổi lịch.'], topics: ['Di chuyển trong thành phố', 'Đặt lịch và gọi điện', 'Trải nghiệm cuối tuần', 'Mô tả nơi ở'] },
  { code: 'B1', title: 'Trung cấp', weeks: 12, goal: 'Xử lý tình huống khi đi xa và trình bày ý kiến, trải nghiệm bằng ngôn ngữ mạch lạc.', skills: ['Theo dõi ý chính của cuộc trò chuyện quen thuộc.', 'Kể lại trải nghiệm và giải thích kế hoạch.', 'Hiểu bài viết về công việc hoặc đời sống.', 'Viết một đoạn liền mạch có lý do và ví dụ.'], topics: ['Du lịch và tình huống phát sinh', 'Công việc và học tập', 'Sức khỏe và lối sống', 'Kể chuyện theo trình tự'] },
  { code: 'B2', title: 'Trung cấp cao', weeks: 12, goal: 'Thảo luận tương đối lưu loát và trình bày được ưu, nhược điểm của các lựa chọn.', skills: ['Theo dõi lập luận trong bài nói rõ cấu trúc.', 'Bảo vệ quan điểm và phản hồi ý kiến trái chiều.', 'Nhận ra lập trường của tác giả trong bài phân tích.', 'Viết bài luận có mở bài, lập luận và kết luận.'], topics: ['Công nghệ và xã hội', 'Môi trường và tiêu dùng', 'Thảo luận nhóm', 'Bài luận so sánh'] },
  { code: 'C1', title: 'Nâng cao', weeks: 10, goal: 'Sử dụng tiếng Anh linh hoạt trong học thuật và công việc, kể cả khi ý không được nói trực tiếp.', skills: ['Suy ra hàm ý trong bài nói dài.', 'Điều chỉnh cách nói cho cuộc họp và thuyết trình.', 'Đánh giá nguồn và tổng hợp tài liệu học thuật.', 'Viết báo cáo có cấu trúc và dẫn chứng rõ.'], topics: ['Đọc tài liệu học thuật', 'Tổng hợp và trích dẫn nguồn', 'Thuyết trình chuyên đề', 'Viết báo cáo'] },
  { code: 'C2', title: 'Thành thạo', weeks: 8, goal: 'Hiểu và diễn đạt sắc thái tinh tế trong giao tiếp chuyên sâu, kể cả khi chủ đề phức tạp.', skills: ['Hiểu hài hước và ẩn ý trong lời nói tự nhiên.', 'Tranh biện và thay đổi giọng điệu theo người nghe.', 'Phân tích hàm ý và phong cách của văn bản khó.', 'Biên tập văn bản chuyên sâu cho nhiều độc giả.'], topics: ['Sắc thái và hàm ý', 'Tranh biện chuyên sâu', 'Phân tích phong cách', 'Biên tập theo đối tượng'] },
] as const

const skillNames = ['Nghe', 'Nói', 'Đọc', 'Viết']
type RoadmapLevel = (typeof roadmap)[number]['code']

function Progress({ label, value }: { label: string; value: number }) {
  return <div><div className="mb-1.5 flex justify-between gap-2 text-sm"><span className="font-semibold">{label}</span><span className="font-bold text-[#18613d]">{value}%</span></div><div role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={value} className="h-2 overflow-hidden rounded-full bg-[#e1ece5]"><div className="h-full rounded-full bg-efe" style={{ width: `${value}%` }}/></div></div>
}

export function StudentRoadmap({ openCourses }: { openCourses: (level: RoadmapLevel) => void }) {
  const [selected, setSelected] = useState<RoadmapLevel>('A1')
  const current = roadmap.find(item => item.code === selected) ?? roadmap[0]
  const completed = 4
  const total = lessons.length
  return <>
    <StudentHeading title="Lộ trình học" description="Xem tiến độ cá nhân và mục tiêu học tập từ A1 đến C2 theo khung CEFR."/>
    <div className="mb-5 grid gap-4 rounded-xl border border-[#c7e3d0] bg-[#e8f5eb] p-4 sm:grid-cols-[1fr_1fr] sm:p-6">
      <div className="flex items-center gap-3"><span className="grid size-12 shrink-0 place-items-center rounded-xl bg-white font-extrabold text-[#18613d]">A1</span><div><p className="text-sm text-efe-muted">Cấp độ hiện tại</p><p className="mt-0.5 font-bold">{className}</p></div></div>
      <div><Progress label="Tiến độ A1" value={Math.round(completed / total * 100)}/><p className="mt-1.5 text-sm text-efe-muted">{completed}/{total} buổi đã hoàn thành · Dữ liệu tiến độ mẫu</p></div>
    </div>
    <div className="grid items-start gap-4 md:grid-cols-[245px_minmax(0,1fr)] lg:grid-cols-[290px_minmax(0,1fr)]">
      <section className={`${panel} p-4`} aria-labelledby="cefr-title">
        <h2 id="cefr-title" className="mb-3 text-lg font-bold tracking-tight">Các cấp độ CEFR</h2>
        <ol className="grid grid-cols-2 gap-2 md:grid-cols-1">{roadmap.map(item => <li key={item.code}>
          <button type="button" aria-pressed={selected === item.code} aria-controls="roadmap-level" onClick={() => setSelected(item.code)} className={`flex h-full min-h-[58px] w-full cursor-pointer items-center gap-2.5 rounded-xl border p-2 text-left hover:border-efe ${selected === item.code ? 'border-efe bg-[#eaf6ee] ring-1 ring-efe' : 'border-efe-line bg-white'}`}>
            <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-[#e1f0e6] text-sm font-extrabold text-[#18613d]">{item.code}</span><span><span className="block text-sm font-bold">{item.title}</span><span className="block text-xs font-semibold text-efe-muted">{item.code === 'A1' ? 'Đang học' : 'Chưa bắt đầu'}</span></span>
          </button>
        </li>)}</ol>
      </section>
      <section id="roadmap-level" aria-labelledby="level-detail-title" className={`${panel} p-4 sm:p-5`}>
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div><h2 id="level-detail-title" className="text-2xl font-extrabold tracking-tight">{current.code} · {current.title}</h2><p className="mt-1.5 flex items-center gap-1.5 text-sm text-efe-muted"><Icon name="clock" size={16}/>Thời lượng dự kiến: {current.weeks} tuần</p></div>
          <Pill tone={selected === 'A1' ? 'mint' : 'neutral'}>{selected === 'A1' ? 'Đang học' : 'Chưa bắt đầu'}</Pill>
        </div>
        <p className="mt-4 text-sm leading-6 text-efe-muted"><strong className="text-efe-ink">Mục tiêu:</strong> {current.goal}</p>
        {'lesson' in current && <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-[#c7e3d0] bg-[#edf7f0] p-3"><span className="grid size-9 shrink-0 place-items-center rounded-lg bg-white text-[#18613d]"><Icon name="book" size={18}/></span><div><p className="text-sm font-semibold text-[#18613d]">Bài kế tiếp</p><p className="mt-0.5 font-bold">{current.lesson}</p></div></div>}
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-efe-line p-3.5"><h3 className="mb-3 font-bold">Bốn kỹ năng</h3><div className="grid gap-3">{current.skills.map((skill, i) => <div key={skillNames[i]}>{'progress' in current ? <Progress label={skillNames[i]} value={current.progress[i]}/> : <p className="text-sm font-bold">{skillNames[i]}</p>}<p className="mt-1 text-sm leading-5 text-efe-muted">{skill}</p></div>)}</div></div>
          <div className="rounded-xl border border-efe-line p-3.5"><h3 className="mb-3 font-bold">Chủ đề học tập</h3><ol className="grid gap-2.5">{current.topics.map((topic, i) => <li key={topic} className="flex items-start gap-2 text-sm leading-6"><span aria-hidden="true" className="grid size-6 shrink-0 place-items-center rounded-md bg-[#edf7f0] text-xs font-bold text-[#18613d]">{i + 1}</span><div>{topic}{selected === 'A1' && i === 0 && <p className="text-sm font-semibold text-[#18613d]">Hoàn thành</p>}</div></li>)}</ol></div>
        </div>
        {selected !== 'A1' && <button type="button" onClick={() => openCourses(selected)} className={`${action} mt-4`}>Xem khóa học {selected} <Icon name="arrow" size={17}/></button>}
      </section>
    </div>
    <p className="mt-4 flex items-start gap-2 rounded-xl bg-[#eaf6ee] p-4 text-sm leading-6 text-efe-muted"><Icon name="info" size={19}/> Vị trí A1 là minh họa. Cấp độ và lộ trình thực tế có thể thay đổi theo kết quả kiểm tra đầu vào.</p>
  </>
}
