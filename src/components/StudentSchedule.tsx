import { Course, ScheduleItem, User } from '../types';

interface StudentScheduleProps {
  student?: User;
  courses: Course[];
  schedule: ScheduleItem[];
  title?: string;
}

export default function StudentSchedule({ schedule, title }: StudentScheduleProps) {
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'] as const;
  const periods = [
    { id: 1, label: 'Period 1', time: '7:30 AM - 10:00 AM' },
    { id: 2, label: 'Period 2', time: '10:15 AM - 12:45 PM' },
    { id: 3, label: 'Period 3', time: '1:00 PM - 3:30 PM' },
    { id: 4, label: 'Period 4', time: '3:45 PM - 6:15 PM' },
  ];

  // Helper function to find scheduled course for day and period
  const getSubjectAt = (day: string, periodNumber: number) => {
    return schedule.find(
      (item) => item.day === day && item.period === periodNumber
    );
  };

  return (
    <div className="space-y-6 animate-fade-in select-none">
      <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 overflow-hidden">
        {/* Timetable Header title */}
        <div className="flex items-center justify-between border-b border-gray-100 pb-5 mb-6">
          <h2 className="text-base font-extrabold text-[#242054]">
            {title || 'Class schedule 2 academic year 2025 - 2026'}
          </h2>
          <span className="text-xs bg-[#e4e1f7] text-[#4a3ab0] font-bold py-1 px-4 rounded-full">
            Semester 2 / 2025 - 2026
          </span>
        </div>

        {/* Timetable Grid mapping */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] border-collapse">
            <thead>
              <tr className="border-b border-gray-100 text-[#4c487c] font-bold text-xs uppercase tracking-wider">
                <th className="pb-4 text-left font-bold w-1/8 pl-2">Class period</th>
                {days.map((day) => (
                  <th key={day} className="pb-4 font-bold text-center w-1/8">
                    {day}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {periods.map((period) => (
                <tr key={period.id} className="h-32">
                  {/* Period indicator */}
                  <td className="py-4 pr-1 pl-2 text-left align-middle border-r border-gray-50">
                    <p className="text-[#242054] font-extrabold text-xs">{period.label}</p>
                    <p className="text-[10px] text-gray-400 font-bold mt-1 leading-tight">{period.time}</p>
                  </td>

                  {/* Day cells columns */}
                  {days.map((day) => {
                    const matchedSession = getSubjectAt(day, period.id);
                    return (
                      <td key={day} className="p-2 border-r border-gray-50 align-top relative">
                        {matchedSession ? (
                          /* Lavender subject session card matching Figma specs */
                          <div className="bg-[#cfcded] hover:bg-[#c2bfe8] transition-colors p-3.5 rounded-xl border border-purple-250 text-left h-full flex flex-col justify-between shadow-sm animate-scale-in">
                            <div>
                              <h4 className="font-extrabold text-xs text-[#242054] leading-tight mb-2 uppercase tracking-wide">
                                {matchedSession.courseName}
                              </h4>
                              <p className="text-[10px] bg-white/60 text-[#4a3ab0] font-extrabold py-0.5 px-2 rounded inline-block mb-1.5">
                                {matchedSession.courseCode}
                              </p>
                            </div>
                            <div className="space-y-0.5 text-[9px] text-[#4c487c] font-bold border-t border-purple-200/50 pt-1.5">
                              <p className="truncate" title={matchedSession.lecturer}>{matchedSession.lecturer}</p>
                              <p className="text-purple-900 font-extrabold">{matchedSession.room}</p>
                            </div>
                          </div>
                        ) : (
                          /* Empty slotted cell block */
                          <div className="w-full h-full rounded-xl bg-[#f8f9fe]/50 border border-dashed border-gray-100 hover:bg-[#f1f2f9]/30 transition-colors"></div>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
