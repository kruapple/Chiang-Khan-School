import React from "react";
import { AppData } from "@/types";
import { User, BookOpen, Lightbulb, Presentation, TrendingUp, Trophy, ClipboardList } from "lucide-react";

interface Props {
  data: AppData;
}

export const ReportPreview = React.forwardRef<HTMLDivElement, Props>(({ data }, ref) => {
  const { profile, teachingLoads, researches, teachingMethods, achievements, outstandingWorks, projects, photos } = data;

  return (
    <div className="bg-white text-black p-6 md:p-10 max-w-[210mm] mx-auto min-h-[297mm] shadow-lg print:shadow-none print:p-0 print:m-0 relative overflow-hidden text-[16px] print:text-[16px]" ref={ref}>

      {/* Header */}
      <div className="flex flex-col items-center mb-8 text-center space-y-2 mt-2 relative">
        <img 
          src="https://lh3.googleusercontent.com/d/1udn9EwYUbQoIPgBuww36IwCCbipHxMKl" 
          alt="School Logo" 
          className="w-28 h-28 object-contain drop-shadow-md"
          onError={(e) => {
            // Fallback if Google Drive link fails to load
            (e.target as HTMLImageElement).src = "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/React-icon.svg/1200px-React-icon.svg.png";
          }}
        />
        <div className="mt-1">
          <h1 className="text-[25px] print:text-[25px] font-bold text-blue-900 mb-1 whitespace-nowrap">รายงานการประเมินตนเองของครูผู้สอน (T-SAR)</h1>
          <h2 className="text-[22px] print:text-[22px] font-semibold text-slate-700">Teacher's Self Assessment Report</h2>
          <p className="text-[20px] print:text-[20px] mt-1 font-bold text-blue-800">ปีการศึกษา {profile.academicYear || "2567"}</p>
          <p className="text-[20px] print:text-[20px] mt-1 text-slate-600">โรงเรียนเชียงคาน อำเภอเชียงคาน จังหวัดเลย</p>
          <p className="text-[20px] print:text-[20px] text-slate-500">สำนักงานเขตพื้นที่การศึกษามัธยมศึกษาเลย หนองบัวลำภู</p>
        </div>
      </div>

      <div className="space-y-8 text-[16px] print:text-[16px]">
        {/* Section 1: Profile */}
        <section>
          <h3 className="text-[18px] print:text-[18px] font-bold bg-blue-600 text-white px-4 py-2 rounded-t-lg shadow-sm print:shadow-none print:bg-blue-600 print:text-white flex items-center gap-2">
            <User className="w-6 h-6" />
            1. ข้อมูลส่วนตัว (Teacher Profile)
          </h3>
          <div className="border-2 border-blue-600 rounded-b-lg p-6 bg-blue-50/30 relative">
            {profile.profileImage && (
              <div className="absolute top-4 right-4 w-28 h-36 border-4 border-white shadow-md shrink-0 rounded-md overflow-hidden transform rotate-2 print:rotate-0 print:border-slate-300 print:shadow-none z-10">
                <img src={profile.profileImage} alt="Profile" className="w-full h-full object-cover" />
              </div>
            )}
            <div className="flex flex-col md:flex-row gap-6">
              <div className="flex-1 grid grid-cols-[220px_1fr] gap-y-2 gap-x-4 pr-32">
                <div className="font-bold text-blue-900">ชื่อ-สกุล:</div><div>{profile.fullName || "-"}</div>
                <div className="font-bold text-blue-900">กลุ่มสาระการเรียนรู้:</div><div>{profile.department || "-"}</div>
                <div className="font-bold text-blue-900">ตำแหน่งและวิทยฐานะ:</div><div>{profile.position || "-"}</div>
                <div className="font-bold text-blue-900">อายุ:</div><div>{profile.age ? `${profile.age} ปี` : "-"}</div>
                <div className="font-bold text-blue-900">ประสบการณ์สอน:</div><div>{profile.experience || "-"}</div>
                <div className="font-bold text-blue-900">วุฒิสูงสุด / วิชาเอก:</div><div>{profile.degree || "-"} / {profile.major || "-"}</div>
                <div className="font-bold text-blue-900">ชั่วโมงพัฒนา / ชั่วโมง PLC:</div><div>{profile.developmentHours || "-"}</div>
                <div className="font-bold text-blue-900">หน้าที่พิเศษในโรงเรียน:</div>
                <div>
                  {profile.schoolSpecialDuties && profile.schoolSpecialDuties.length > 0 && profile.schoolSpecialDuties[0] !== "" 
                    ? profile.schoolSpecialDuties.map((duty, i) => <div key={i}>- {duty}</div>) 
                    : "-"}
                </div>
                <div className="font-bold text-blue-900">หน้าที่พิเศษในกลุ่มสาระฯ:</div>
                <div>
                  {profile.departmentSpecialDuties && profile.departmentSpecialDuties.length > 0 && profile.departmentSpecialDuties[0] !== "" 
                    ? profile.departmentSpecialDuties.map((duty, i) => <div key={i}>- {duty}</div>) 
                    : "-"}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Teaching Load */}
        <section className="print:break-before-page">
          <h3 className="text-[18px] print:text-[18px] font-bold bg-emerald-600 text-white px-4 py-2 rounded-t-lg shadow-sm print:shadow-none print:bg-emerald-600 print:text-white flex items-center gap-2">
            <BookOpen className="w-6 h-6" />
            2. ภาระงานสอนและกิจกรรม (Teaching Load)
          </h3>
          <div className="border-2 border-emerald-600 rounded-b-lg p-6 bg-emerald-50/30 space-y-6">
            
            {/* Semester 1 */}
            <div>
              <h4 className="font-bold text-emerald-800 mb-2 text-[16px] print:text-[16px]">ภาคเรียนที่ 1</h4>
              <table className="w-full border-collapse border border-emerald-300 bg-white">
                <thead>
                  <tr className="bg-emerald-100 text-emerald-900 print:bg-emerald-100">
                    <th className="border border-emerald-300 p-2 py-3 w-24">รหัสวิชา</th>
                    <th className="border border-emerald-300 p-2 py-3">ชื่อวิชา</th>
                    <th className="border border-emerald-300 p-2 py-3">ระดับชั้น</th>
                    <th className="border border-emerald-300 p-2 py-3 w-32">ชั่วโมง/สัปดาห์</th>
                  </tr>
                </thead>
                <tbody>
                  {teachingLoads.filter(l => l.semester === "1").length > 0 ? 
                    teachingLoads.filter(l => l.semester === "1").map((load) => (
                    <tr key={load.id} className="hover:bg-emerald-50">
                      <td className="border border-emerald-300 p-2 text-center font-semibold">{load.subjectCode}</td>
                      <td className="border border-emerald-300 p-2 text-left">{load.subjectName}</td>
                      <td className="border border-emerald-300 p-2 text-center">{load.gradeLevel.join(", ")}</td>
                      <td className="border border-emerald-300 p-2 text-center font-bold text-emerald-700">{load.hoursPerWeek}</td>
                    </tr>
                  )) : (
                    <tr><td colSpan={4} className="border border-emerald-300 p-4 text-center text-gray-500">ไม่มีข้อมูล</td></tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Semester 2 */}
            <div>
              <h4 className="font-bold text-emerald-800 mb-2 text-[16px] print:text-[16px]">ภาคเรียนที่ 2</h4>
              <table className="w-full border-collapse border border-emerald-300 bg-white">
                <thead>
                  <tr className="bg-emerald-100 text-emerald-900 print:bg-emerald-100">
                    <th className="border border-emerald-300 p-2 py-3 w-24">รหัสวิชา</th>
                    <th className="border border-emerald-300 p-2 py-3">ชื่อวิชา</th>
                    <th className="border border-emerald-300 p-2 py-3">ระดับชั้น</th>
                    <th className="border border-emerald-300 p-2 py-3 w-32">ชั่วโมง/สัปดาห์</th>
                  </tr>
                </thead>
                <tbody>
                  {teachingLoads.filter(l => l.semester === "2").length > 0 ? 
                    teachingLoads.filter(l => l.semester === "2").map((load) => (
                    <tr key={load.id} className="hover:bg-emerald-50">
                      <td className="border border-emerald-300 p-2 text-center font-semibold">{load.subjectCode}</td>
                      <td className="border border-emerald-300 p-2 text-left">{load.subjectName}</td>
                      <td className="border border-emerald-300 p-2 text-center">{load.gradeLevel.join(", ")}</td>
                      <td className="border border-emerald-300 p-2 text-center font-bold text-emerald-700">{load.hoursPerWeek}</td>
                    </tr>
                  )) : (
                    <tr><td colSpan={4} className="border border-emerald-300 p-4 text-center text-gray-500">ไม่มีข้อมูล</td></tr>
                  )}
                </tbody>
              </table>
            </div>

          </div>
        </section>

        {/* Section 3: Research */}
        <section>
          <h3 className="text-[18px] print:text-[18px] font-bold bg-purple-600 text-white px-4 py-2 rounded-t-lg shadow-sm print:shadow-none print:bg-purple-600 print:text-white flex items-center gap-2">
            <Lightbulb className="w-6 h-6" />
            3. นวัตกรรมและงานวิจัย (Research & Best Practice)
          </h3>
          <table className="w-full border-collapse border-2 border-purple-600 bg-white">
            <thead>
              <tr className="bg-purple-100 text-purple-900 print:bg-purple-100">
                <th className="border border-purple-600 p-2 py-3">ประเภท</th>
                <th className="border border-purple-600 p-2 py-3">ชื่อเรื่อง</th>
                <th className="border border-purple-600 p-2 py-3">ผลการวิจัย</th>
                <th className="border border-purple-600 p-2 py-3">ร้อยละความสำเร็จ</th>
              </tr>
            </thead>
            <tbody>
              {researches.length > 0 ? researches.map((res) => (
                <tr key={res.id} className="hover:bg-purple-50">
                  <td className="border border-purple-600 p-2 text-center align-top">{res.type}</td>
                  <td className="border border-purple-600 p-2 align-top whitespace-pre-wrap">{res.title}</td>
                  <td className="border border-purple-600 p-2 align-top whitespace-pre-wrap">{res.result}</td>
                  <td className="border border-purple-600 p-2 text-center font-bold text-purple-700 align-top">{res.successRate}</td>
                </tr>
              )) : (
                <tr><td colSpan={4} className="border border-purple-600 p-4 text-center text-gray-500">ไม่มีข้อมูล</td></tr>
              )}
            </tbody>
          </table>
        </section>

        {/* Section 4: Teaching Methods */}
        <section>
          <h3 className="text-[18px] print:text-[18px] font-bold bg-orange-500 text-white px-4 py-2 rounded-t-lg shadow-sm print:shadow-none print:bg-orange-500 print:text-white flex items-center gap-2">
            <Presentation className="w-6 h-6" />
            4. รูปแบบการสอน/สื่อ (Teaching Methods & Media)
          </h3>
          <table className="w-full border-collapse border-2 border-orange-500 bg-white">
            <thead>
              <tr className="bg-orange-100 text-orange-900 print:bg-orange-100">
                <th className="border border-orange-500 p-2 py-3">รูปแบบการสอน/เทคนิคการสอน</th>
                <th className="border border-orange-500 p-2 py-3">สื่อนวัตกรรม</th>
                <th className="border border-orange-500 p-2 py-3">แหล่งเรียนรู้</th>
              </tr>
            </thead>
            <tbody>
              {teachingMethods.length > 0 ? teachingMethods.map((method) => (
                <tr key={method.id} className="hover:bg-orange-50">
                  <td className="border border-orange-500 p-2">{Array.isArray(method.methods) ? method.methods.join(", ") : method.methods}</td>
                  <td className="border border-orange-500 p-2">{Array.isArray(method.media) ? method.media.join(", ") : method.media}</td>
                  <td className="border border-orange-500 p-2">{Array.isArray(method.resources) ? method.resources.join(", ") : method.resources}</td>
                </tr>
              )) : (
                <tr><td colSpan={3} className="border border-orange-500 p-4 text-center text-gray-500">ไม่มีข้อมูล</td></tr>
              )}
            </tbody>
          </table>
        </section>

        {/* Section 5: Achievements */}
        <section className="break-inside-avoid">
          <h3 className="text-[18px] print:text-[18px] font-bold bg-rose-600 text-white px-4 py-2 rounded-t-lg shadow-sm print:shadow-none print:bg-rose-600 print:text-white flex items-center gap-2">
            <TrendingUp className="w-6 h-6" />
            5. ผลสัมฤทธิ์ทางการเรียน (Student Achievement)
          </h3>
          <div className="border-2 border-rose-600 rounded-b-lg p-6 bg-rose-50/30 space-y-6">
            
            {["1", "2"].map(semester => {
              const semesterAchs = achievements.filter(a => a.semester === semester);
              if (semesterAchs.length === 0) return null;
              
              let sumTotal = 0, sum1_4 = 0, sum2_plus = 0, sum3_plus = 0, sum0_R_MS = 0;
              
              return (
                <div key={semester} className="overflow-x-auto">
                  <h4 className="font-bold text-blue-700 mb-2 text-[16px] print:text-[16px]">
                    ภาคเรียน {semester} ปีการศึกษา {semesterAchs[0]?.academicYear || "........"}
                  </h4>
                  <table className="w-full border-collapse border border-rose-300 bg-white text-sm print:text-[12px]">
                    <thead>
                      <tr className="bg-rose-100 text-rose-900 print:bg-rose-100">
                        <th className="border border-rose-300 p-1">รหัสวิชา</th>
                        <th className="border border-rose-300 p-1">ชื่อวิชา</th>
                        <th className="border border-rose-300 p-1">ห้อง</th>
                        <th className="border border-rose-300 p-1">4</th>
                        <th className="border border-rose-300 p-1">3.5</th>
                        <th className="border border-rose-300 p-1">3</th>
                        <th className="border border-rose-300 p-1">2.5</th>
                        <th className="border border-rose-300 p-1">2</th>
                        <th className="border border-rose-300 p-1">1.5</th>
                        <th className="border border-rose-300 p-1">1</th>
                        <th className="border border-rose-300 p-1">0</th>
                        <th className="border border-rose-300 p-1">ร</th>
                        <th className="border border-rose-300 p-1">มส</th>
                        <th className="border border-rose-300 p-1">รวม</th>
                        <th className="border border-rose-300 p-1">มีเกรด 1-4</th>
                        <th className="border border-rose-300 p-1">เกรด 2 ขึ้นไป</th>
                        <th className="border border-rose-300 p-1">เกรด 3 ขึ้นไป</th>
                        <th className="border border-rose-300 p-1">0 ร มส</th>
                      </tr>
                    </thead>
                    <tbody>
                      {semesterAchs.map((ach) => {
                        const num = (val: string | undefined) => parseInt(val || "0", 10) || 0;
                        const g4 = num(ach.grade4);
                        const g3_5 = num(ach.grade3_5);
                        const g3 = num(ach.grade3);
                        const g2_5 = num(ach.grade2_5);
                        const g2 = num(ach.grade2);
                        const g1_5 = num(ach.grade1_5);
                        const g1 = num(ach.grade1);
                        const g0 = num(ach.grade0);
                        const gR = num(ach.gradeR);
                        const gMS = num(ach.gradeMS);
                        
                        const total = g4 + g3_5 + g3 + g2_5 + g2 + g1_5 + g1 + g0 + gR + gMS;
                        const grades1_4 = g4 + g3_5 + g3 + g2_5 + g2 + g1_5 + g1;
                        const grades2_plus = g4 + g3_5 + g3 + g2_5 + g2;
                        const grades3_plus = g4 + g3_5 + g3;
                        const grades0_R_MS = g0 + gR + gMS;
                        
                        sumTotal += total;
                        sum1_4 += grades1_4;
                        sum2_plus += grades2_plus;
                        sum3_plus += grades3_plus;
                        sum0_R_MS += grades0_R_MS;

                        return (
                          <tr key={ach.id} className="hover:bg-rose-50 text-center">
                            <td className="border border-rose-300 p-1 text-left">{ach.subjectCode}</td>
                            <td className="border border-rose-300 p-1 text-left">{ach.subjectName}</td>
                            <td className="border border-rose-300 p-1 text-center">{ach.roomName}</td>
                            <td className="border border-rose-300 p-1">{ach.grade4 || "-"}</td>
                            <td className="border border-rose-300 p-1">{ach.grade3_5 || "-"}</td>
                            <td className="border border-rose-300 p-1">{ach.grade3 || "-"}</td>
                            <td className="border border-rose-300 p-1">{ach.grade2_5 || "-"}</td>
                            <td className="border border-rose-300 p-1">{ach.grade2 || "-"}</td>
                            <td className="border border-rose-300 p-1">{ach.grade1_5 || "-"}</td>
                            <td className="border border-rose-300 p-1">{ach.grade1 || "-"}</td>
                            <td className="border border-rose-300 p-1">{ach.grade0 || "-"}</td>
                            <td className="border border-rose-300 p-1">{ach.gradeR || "-"}</td>
                            <td className="border border-rose-300 p-1">{ach.gradeMS || "-"}</td>
                            <td className="border border-rose-300 p-1 font-bold">{total}</td>
                            <td className="border border-rose-300 p-1 text-blue-600">{grades1_4}</td>
                            <td className="border border-rose-300 p-1 text-green-600">{grades2_plus}</td>
                            <td className="border border-rose-300 p-1 text-emerald-600 font-bold">{grades3_plus}</td>
                            <td className="border border-rose-300 p-1 text-red-600 font-bold">{grades0_R_MS}</td>
                          </tr>
                        );
                      })}
                      <tr className="bg-rose-50 font-bold text-center">
                        <td className="border border-rose-300 p-1 text-right" colSpan={13}>รวมทั้งสิ้น</td>
                        <td className="border border-rose-300 p-1">{sumTotal}</td>
                        <td className="border border-rose-300 p-1 text-blue-600">{sum1_4}</td>
                        <td className="border border-rose-300 p-1 text-green-600">{sum2_plus}</td>
                        <td className="border border-rose-300 p-1 text-emerald-600">{sum3_plus}</td>
                        <td className="border border-rose-300 p-1 text-red-600">{sum0_R_MS}</td>
                      </tr>
                      <tr className="bg-emerald-100 text-emerald-800 font-bold text-center print:bg-emerald-100">
                        <td className="border border-rose-300 p-1 text-right" colSpan={13}>คิดเป็นร้อยละ</td>
                        <td className="border border-rose-300 p-1">100.00</td>
                        <td className="border border-rose-300 p-1 text-blue-600">{sumTotal > 0 ? ((sum1_4 / sumTotal) * 100).toFixed(2) : "0.00"}</td>
                        <td className="border border-rose-300 p-1 text-green-600">{sumTotal > 0 ? ((sum2_plus / sumTotal) * 100).toFixed(2) : "0.00"}</td>
                        <td className="border border-rose-300 p-1 text-emerald-600">{sumTotal > 0 ? ((sum3_plus / sumTotal) * 100).toFixed(2) : "0.00"}</td>
                        <td className="border border-rose-300 p-1 text-red-600">{sumTotal > 0 ? ((sum0_R_MS / sumTotal) * 100).toFixed(2) : "0.00"}</td>
                      </tr>
                    </tbody>
                  </table>
                  <div className="mt-4 p-4 bg-emerald-50 border border-emerald-200 rounded-md">
                    <p className="text-emerald-800 font-semibold">
                      เป้าหมายกลุ่มสาระฯของโรงเรียน อย่างน้อย ร้อยละ 70 ค่าเป้าหมายของคุณ คือ ร้อยละ {profile.targetPercentage || "70"}
                    </p>
                    <p className="text-emerald-700 mt-1">
                      ผลสัมฤทธิ์ทางการเรียน (ระดับผลการเรียน 3 ขึ้นไป) คิดเป็นร้อยละ <span className="font-bold text-lg">{sumTotal > 0 ? ((sum3_plus / sumTotal) * 100).toFixed(2) : "0.00"}</span>
                    </p>
                  </div>
                </div>
              );
            })}

            {/* Summary Table */}
            <div className="mt-8 overflow-x-auto">
              <h4 className="font-bold text-blue-700 mb-2 text-[16px] print:text-[16px]">สรุปผลสัมฤทธิ์ทางการเรียน</h4>
              <table className="w-full border-collapse border border-rose-300 bg-white text-sm print:text-[12px] text-center">
                <thead>
                  <tr className="bg-rose-100 text-rose-900 print:bg-rose-100">
                    <th className="border border-rose-300 p-2" colSpan={4}>เป้า 3 ขึ้นไป เอามาจากค่า เป้าหมายกลุ่มสาระฯของโรงเรียน อย่างน้อย ร้อยละ 70 ค่าเป้าหมายของคุณ คือ {profile.targetPercentage || "70"}%</th>
                    <th className="border border-rose-300 p-2" colSpan={4}>เป้า 0 ร มส</th>
                    <th className="border border-rose-300 p-2 align-middle" rowSpan={2}>เกรด 3 ขึ้นไป</th>
                    <th className="border border-rose-300 p-2 align-middle" rowSpan={2}>0 ร มส</th>
                  </tr>
                  <tr className="bg-rose-50 text-rose-800 print:bg-rose-50">
                    <th className="border border-rose-300 p-1">เทอม 1</th>
                    <th className="border border-rose-300 p-1">เทอม 2</th>
                    <th className="border border-rose-300 p-1">เทอม 1 + 2</th>
                    <th className="border border-rose-300 p-1">ผ/มผ</th>
                    
                    <th className="border border-rose-300 p-1">เทอม 1</th>
                    <th className="border border-rose-300 p-1">เทอม 2</th>
                    <th className="border border-rose-300 p-1">เทอม 1 + 2</th>
                    <th className="border border-rose-300 p-1">ผ/มผ</th>
                  </tr>
                </thead>
                <tbody>
                  {(() => {
                    const num = (val: string | undefined) => parseInt(val || "0", 10) || 0;
                    
                    let t1_total = 0, t1_0rms = 0, t1_3plus = 0, t1_p_mp = 0;
                    achievements.filter(a => a.semester === "1").forEach(ach => {
                      t1_total += num(ach.grade4) + num(ach.grade3_5) + num(ach.grade3) + num(ach.grade2_5) + num(ach.grade2) + num(ach.grade1_5) + num(ach.grade1) + num(ach.grade0) + num(ach.gradeR) + num(ach.gradeMS);
                      t1_0rms += num(ach.grade0) + num(ach.gradeR) + num(ach.gradeMS);
                      t1_3plus += num(ach.grade4) + num(ach.grade3_5) + num(ach.grade3);
                      t1_p_mp += num(ach.gradeP) + num(ach.gradeMP);
                    });
                    
                    let t2_total = 0, t2_0rms = 0, t2_3plus = 0, t2_p_mp = 0;
                    achievements.filter(a => a.semester === "2").forEach(ach => {
                      t2_total += num(ach.grade4) + num(ach.grade3_5) + num(ach.grade3) + num(ach.grade2_5) + num(ach.grade2) + num(ach.grade1_5) + num(ach.grade1) + num(ach.grade0) + num(ach.gradeR) + num(ach.gradeMS);
                      t2_0rms += num(ach.grade0) + num(ach.gradeR) + num(ach.gradeMS);
                      t2_3plus += num(ach.grade4) + num(ach.grade3_5) + num(ach.grade3);
                      t2_p_mp += num(ach.gradeP) + num(ach.gradeMP);
                    });

                    const t12_total = t1_total + t2_total;
                    const t12_0rms = t1_0rms + t2_0rms;
                    const t12_3plus = t1_3plus + t2_3plus;
                    const t12_p_mp = t1_p_mp + t2_p_mp;

                    return (
                      <tr>
                        <td className="border border-rose-300 p-2">{t1_3plus}</td>
                        <td className="border border-rose-300 p-2">{t2_3plus}</td>
                        <td className="border border-rose-300 p-2">{t12_3plus}</td>
                        <td className="border border-rose-300 p-2">{t12_p_mp}</td>

                        <td className="border border-rose-300 p-2">{t1_0rms}</td>
                        <td className="border border-rose-300 p-2">{t2_0rms}</td>
                        <td className="border border-rose-300 p-2">{t12_0rms}</td>
                        <td className="border border-rose-300 p-2">{t12_p_mp}</td>

                        <td className="border border-rose-300 p-2 font-bold text-emerald-600">{t12_total > 0 ? ((t12_3plus / t12_total) * 100).toFixed(2) + "%" : "-"}</td>
                        <td className="border border-rose-300 p-2 font-bold text-red-600">{t12_total > 0 ? ((t12_0rms / t12_total) * 100).toFixed(2) + "%" : "-"}</td>
                      </tr>
                    );
                  })()}
                </tbody>
              </table>
            </div>

          </div>
        </section>

        {/* Section 6: Outstanding Works */}
        <section className="break-inside-avoid">
          <h3 className="text-[18px] print:text-[18px] font-bold bg-amber-600 text-white px-4 py-2 rounded-t-lg shadow-sm print:shadow-none print:bg-amber-600 print:text-white flex items-center gap-2">
            <Trophy className="w-6 h-6" />
            6. รางวัลและผลงานในรอบปี (Outstanding Achievements)
          </h3>
          <div className="border-2 border-amber-600 rounded-b-lg p-6 bg-amber-50/30 space-y-6">
            
            <div>
              <h4 className="font-bold text-amber-900 mb-2">6.1 รางวัลที่ตนเองได้รับ</h4>
              <table className="w-full border-collapse border border-amber-300 bg-white">
                <thead>
                  <tr className="bg-amber-100 text-amber-900 print:bg-amber-100">
                    <th className="border border-amber-300 p-2 py-2">ชื่อรางวัล / รายการ</th>
                    <th className="border border-amber-300 p-2 py-2 w-32">ระดับ</th>
                  </tr>
                </thead>
                <tbody>
                  {outstandingWorks.filter(w => w.type === "รางวัลที่ตนเองได้รับ").length > 0 ? 
                    outstandingWorks.filter(w => w.type === "รางวัลที่ตนเองได้รับ").map((work) => (
                    <React.Fragment key={work.id}>
                      <tr className="hover:bg-amber-50">
                        <td className="border border-amber-300 p-2">{work.name}</td>
                        <td className="border border-amber-300 p-2 text-center">{work.level}</td>
                      </tr>
                      {work.images && work.images.length > 0 && (
                        <tr>
                          <td colSpan={2} className="border border-amber-300 p-4">
                            <div className="flex justify-center gap-4">
                              {work.images.map((img, idx) => (
                                <img key={idx} src={img} alt={`Achievement ${idx + 1}`} className="max-h-48 object-contain rounded shadow-sm" />
                              ))}
                            </div>
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  )) : (
                    <tr><td colSpan={2} className="border border-amber-300 p-4 text-center text-gray-500">ไม่มีข้อมูล</td></tr>
                  )}
                </tbody>
              </table>
            </div>

            <div>
              <h4 className="font-bold text-amber-900 mb-2">6.2 รางวัลที่เกิดกับนักเรียน</h4>
              <table className="w-full border-collapse border border-amber-300 bg-white">
                <thead>
                  <tr className="bg-amber-100 text-amber-900 print:bg-amber-100">
                    <th className="border border-amber-300 p-2 py-2">ชื่อรางวัล / รายการ</th>
                    <th className="border border-amber-300 p-2 py-2 w-32">ระดับ</th>
                  </tr>
                </thead>
                <tbody>
                  {outstandingWorks.filter(w => w.type === "รางวัลที่เกิดนักเรียน").length > 0 ? 
                    outstandingWorks.filter(w => w.type === "รางวัลที่เกิดนักเรียน").map((work) => (
                    <React.Fragment key={work.id}>
                      <tr className="hover:bg-amber-50">
                        <td className="border border-amber-300 p-2">{work.name}</td>
                        <td className="border border-amber-300 p-2 text-center">{work.level}</td>
                      </tr>
                      {work.images && work.images.length > 0 && (
                        <tr>
                          <td colSpan={2} className="border border-amber-300 p-4">
                            <div className="flex justify-center gap-4">
                              {work.images.map((img, idx) => (
                                <img key={idx} src={img} alt={`Achievement ${idx + 1}`} className="max-h-48 object-contain rounded shadow-sm" />
                              ))}
                            </div>
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  )) : (
                    <tr><td colSpan={2} className="border border-amber-300 p-4 text-center text-gray-500">ไม่มีข้อมูล</td></tr>
                  )}
                </tbody>
              </table>
            </div>

            <div>
              <h4 className="font-bold text-amber-900 mb-2">6.3 การเป็นวิทยากร</h4>
              <table className="w-full border-collapse border border-amber-300 bg-white">
                <thead>
                  <tr className="bg-amber-100 text-amber-900 print:bg-amber-100">
                    <th className="border border-amber-300 p-2 py-2">เรื่อง</th>
                    <th className="border border-amber-300 p-2 py-2 w-48">หน่วยงาน</th>
                  </tr>
                </thead>
                <tbody>
                  {outstandingWorks.filter(w => w.type === "การเป็นวิทยากร").length > 0 ? 
                    outstandingWorks.filter(w => w.type === "การเป็นวิทยากร").map((work) => (
                    <React.Fragment key={work.id}>
                      <tr className="hover:bg-amber-50">
                        <td className="border border-amber-300 p-2">{work.name}</td>
                        <td className="border border-amber-300 p-2 text-center">{work.level}</td>
                      </tr>
                      {work.images && work.images.length > 0 && (
                        <tr>
                          <td colSpan={2} className="border border-amber-300 p-4">
                            <div className="flex justify-center gap-4">
                              {work.images.map((img, idx) => (
                                <img key={idx} src={img} alt={`Achievement ${idx + 1}`} className="max-h-48 object-contain rounded shadow-sm" />
                              ))}
                            </div>
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  )) : (
                    <tr><td colSpan={2} className="border border-amber-300 p-4 text-center text-gray-500">ไม่มีข้อมูล</td></tr>
                  )}
                </tbody>
              </table>
            </div>

          </div>
        </section>

        {/* Section 7: Projects */}
        <section className="break-inside-avoid">
          <h3 className="text-[18px] print:text-[18px] font-bold bg-indigo-600 text-white px-4 py-2 rounded-t-lg shadow-sm print:shadow-none print:bg-indigo-600 print:text-white flex items-center gap-2">
            <ClipboardList className="w-6 h-6" />
            7. โครงการ/กิจกรรมที่รับผิดชอบ (Projects & Activities)
          </h3>
          <table className="w-full border-collapse border-2 border-indigo-600 bg-white">
            <thead>
              <tr className="bg-indigo-100 text-indigo-900 print:bg-indigo-100">
                <th className="border border-indigo-600 p-2 py-3 w-16 text-center">ที่</th>
                <th className="border border-indigo-600 p-2 py-3">ชื่อโครงการ / กิจกรรม</th>
                <th className="border border-indigo-600 p-2 py-3">สถานะการดำเนินการ</th>
                <th className="border border-indigo-600 p-2 py-3">ผลการประเมิน</th>
              </tr>
            </thead>
            <tbody>
              {projects.length > 0 ? projects.map((project, index) => (
                <tr key={project.id} className="hover:bg-indigo-50">
                  <td className="border border-indigo-600 p-2 text-center">{index + 1}</td>
                  <td className="border border-indigo-600 p-2">{project.name}</td>
                  <td className="border border-indigo-600 p-2 text-center">{project.status}</td>
                  <td className="border border-indigo-600 p-2 text-center">{project.objectiveStatus}</td>
                </tr>
              )) : (
                <tr><td colSpan={4} className="border border-indigo-600 p-4 text-center text-gray-500">ไม่มีข้อมูล</td></tr>
              )}
            </tbody>
          </table>
        </section>

        {/* Signature Section */}
        <section className="mt-16 break-inside-avoid">
          <div className="flex justify-end pr-12">
            <div className="text-center text-[16px] print:text-[16px] leading-tight">
              <p className="text-[16px] print:text-[16px]">ลงชื่อ {profile.fullName || "........................................................................"} ผู้รายงาน</p>
              <p className="text-[16px] print:text-[16px]">( {profile.fullName || "........................................................................"} )</p>
              <p className="text-[16px] print:text-[16px]">ตำแหน่ง ครูผู้ช่วย (ไม่มีวิทยะฐานะ)</p>
            </div>
          </div>
          
          <div className="mt-24 text-center text-slate-500 text-[16px] print:text-[16px] border-t border-slate-300 pt-6">
            <p>กลุ่มบริหารงานบุคคล และงานแผนงานและการประกันคุณภาพ</p>
            <p>โรงเรียนเชียงคาน สำนักงานเขตพื้นที่การศึกษามัธยมศึกษาเลย หนองบัวลำภู</p>
          </div>
        </section>
      </div>
    </div>
  );
});

ReportPreview.displayName = "ReportPreview";
