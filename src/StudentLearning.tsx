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

export function StudentSchedule() {
  return <>
    <StudentHeading title="Thời khóa biểu" description="Lịch học sẽ xuất hiện sau khi bạn đăng ký khóa học và được trung tâm xác nhận."/>
    <section className={panel + ' grid min-h-[280px] place-items-center p-6'}>
      <div className="max-w-md text-center">
        <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-[#e8f5eb] text-[#18613d]"><Icon name="calendar" size={24}/></span>
        <h2 className="mt-4 text-xl font-bold tracking-tight">Bạn chưa có lịch học</h2>
        <p className="mt-2 text-sm leading-6 text-efe-muted">Khi có khóa học được xác nhận, lịch buổi học, giáo viên và phòng học sẽ hiển thị ở đây.</p>
      </div>
    </section>
  </>
}

export function StudentFees() {
  return <>
    <StudentHeading title="Học phí" description="Các khoản học phí và biên nhận sẽ hiển thị sau khi trung tâm ghi nhận đăng ký của bạn."/>
    <section className={panel + ' grid min-h-[280px] place-items-center p-6'}>
      <div className="max-w-md text-center">
        <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-[#e8f5eb] text-[#18613d]"><Icon name="wallet" size={24}/></span>
        <h2 className="mt-4 text-xl font-bold tracking-tight">Chưa có thông tin học phí</h2>
        <p className="mt-2 text-sm leading-6 text-efe-muted">Tài khoản chưa có khóa học hoặc giao dịch nào được ghi nhận. Vì vậy, hiện chưa có khoản phải đóng hay biên nhận.</p>
      </div>
    </section>
  </>
}

export function StudentRoadmap({ openCourses }: { openCourses: (level: RoadmapLevel) => void }) {
  return <>
    <StudentHeading title="Lộ trình học" description="Lộ trình cá nhân sẽ được hiển thị theo khóa học bạn đăng ký và cấp độ đầu vào."/>
    <section className={panel + ' grid min-h-[280px] place-items-center p-6'}>
      <div className="max-w-md text-center">
        <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-[#e8f5eb] text-[#18613d]"><Icon name="route" size={24}/></span>
        <h2 className="mt-4 text-xl font-bold tracking-tight">Chưa có lộ trình cá nhân</h2>
        <p className="mt-2 text-sm leading-6 text-efe-muted">Chọn một chương trình để trung tâm xếp lộ trình phù hợp. Các cấp độ A1 đến C2 trong danh mục là lựa chọn tham khảo, chưa phải tiến độ của bạn.</p>
        <button type="button" onClick={() => openCourses('A1')} className={action + ' mt-5'}>Xem chương trình học <Icon name="arrow" size={17}/></button>
      </div>
    </section>
  </>
}
