import { Icon, StudentHeading, action, panel } from './StudentUi'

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

export const dateLabel = (date: Date) => date.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' })
type RoadmapLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2'

export type StudentEnrollment = { courseName: string; price: number; registeredAt: string }

export function StudentSchedule({ enrollments = [] }: { enrollments?: StudentEnrollment[] }) {
  return <>
    <StudentHeading title="Thời khóa biểu" description="Theo dõi trạng thái xếp lớp cho các khóa học đã đăng ký."/>
    <section className={panel + ' min-h-[220px] p-5'}>
      {enrollments.length ? <div className="grid gap-3">{enrollments.map((item, index) => <article key={item.courseName + index} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-efe-line p-4"><div><h2 className="font-bold">{item.courseName}</h2><p className="mt-1 text-sm text-efe-muted">Đăng ký ngày {item.registeredAt}</p></div><span className="rounded-full bg-[#fff1d8] px-3 py-1.5 text-xs font-bold text-[#704700]">Chờ xếp lớp</span></article>)}</div> : <div className="grid min-h-[190px] place-items-center text-center"><div><span className="mx-auto grid size-14 place-items-center rounded-2xl bg-[#e8f5eb] text-[#18613d]"><Icon name="calendar" size={24}/></span><h2 className="mt-4 text-xl font-bold tracking-tight">Bạn chưa có lịch học</h2><p className="mt-2 text-sm leading-6 text-efe-muted">Khi đăng ký khóa học, trạng thái xếp lớp sẽ hiển thị tại đây.</p></div></div>}
    </section>
  </>
}

export function StudentFees({ enrollments = [] }: { enrollments?: StudentEnrollment[] }) {
  return <>
    <StudentHeading title="Học phí" description="Các khoản học phí mẫu được tạo khi bạn gửi đăng ký khóa học."/>
    <section className={panel + ' min-h-[220px] p-5'}>
      {enrollments.length ? <div className="grid gap-3">{enrollments.map((item, index) => <article key={item.courseName + index} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-efe-line p-4"><div><h2 className="font-bold">{item.courseName}</h2><p className="mt-1 text-sm text-efe-muted">Đăng ký ngày {item.registeredAt}</p><p className="mt-2 text-lg font-extrabold text-[#18613d]">{item.price.toLocaleString('vi-VN')} ₫</p></div><span className="rounded-full bg-[#fff1d8] px-3 py-1.5 text-xs font-bold text-[#704700]">Chờ thanh toán</span></article>)}</div> : <div className="grid min-h-[190px] place-items-center text-center"><div><span className="mx-auto grid size-14 place-items-center rounded-2xl bg-[#e8f5eb] text-[#18613d]"><Icon name="wallet" size={24}/></span><h2 className="mt-4 text-xl font-bold tracking-tight">Chưa có thông tin học phí</h2><p className="mt-2 text-sm leading-6 text-efe-muted">Khoản học phí sẽ xuất hiện sau khi bạn đăng ký khóa học.</p></div></div>}
    </section>
  </>
}

export function StudentRoadmap({ openCourses, enrollments = [] }: { openCourses: (level: RoadmapLevel) => void; enrollments?: StudentEnrollment[] }) {
  return <>
    <StudentHeading title="Lộ trình học" description="Lộ trình cá nhân sẽ được hiển thị theo khóa học bạn đăng ký và cấp độ đầu vào."/>
    <section className={panel + ' min-h-[280px] p-5'}>
      {enrollments.length ? <div className="grid gap-4">{enrollments.map((item,index)=><article key={item.courseName+index} className="rounded-xl border border-efe-line p-4"><div className="flex flex-wrap items-center justify-between gap-3"><h2 className="font-bold">{item.courseName}</h2><span className="rounded-full bg-[#fff1d8] px-3 py-1.5 text-xs font-bold text-[#704700]">Chờ xếp lớp</span></div><p className="mt-2 text-sm text-efe-muted">Ngày đăng ký: {item.registeredAt}</p><div className="mt-4 h-2 overflow-hidden rounded-full bg-[#edf1ef]"><div className="h-full w-[15%] rounded-full bg-efe"/></div><p className="mt-2 text-xs text-efe-muted">Đã ghi nhận đăng ký · Chưa bắt đầu học</p></article>)}</div> : <div className="grid min-h-[240px] place-items-center text-center"><div className="max-w-md"><span className="mx-auto grid size-14 place-items-center rounded-2xl bg-[#e8f5eb] text-[#18613d]"><Icon name="route" size={24}/></span><h2 className="mt-4 text-xl font-bold tracking-tight">Chưa có lộ trình cá nhân</h2><p className="mt-2 text-sm leading-6 text-efe-muted">Chọn một chương trình để bắt đầu quy trình tư vấn và xếp lớp.</p><button type="button" onClick={() => openCourses('A1')} className={action + ' mt-5'}>Xem chương trình học <Icon name="arrow" size={17}/></button></div></div>}
    </section>
  </>
}
