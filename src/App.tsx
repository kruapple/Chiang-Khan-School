import React, { useState, useRef, useEffect } from "react";
import { AppData } from "./types";
import { TeacherProfileForm } from "./components/forms/TeacherProfileForm";
import { TeachingLoadForm } from "./components/forms/TeachingLoadForm";
import { ResearchForm } from "./components/forms/ResearchForm";
import { TeachingMethodForm } from "./components/forms/TeachingMethodForm";
import { AchievementForm } from "./components/forms/AchievementForm";
import { OutstandingWorkForm } from "./components/forms/OutstandingWorkForm";
import { ProjectForm } from "./components/forms/ProjectForm";
import { PhotoForm } from "./components/forms/PhotoForm";
import { ReportPreview } from "./components/ReportPreview";
import { Button } from "./components/ui/button";
import { useReactToPrint } from "react-to-print";
import { Printer, FileText, User, BookOpen, Lightbulb, MonitorPlay, Trophy, Star, Briefcase, Image as ImageIcon, Save, CheckCircle, ListChecks, Edit } from "lucide-react";

const initialData: AppData = {
  profile: {
    fullName: "",
    department: "วิทยาศาสตร์และเทคโนโลยี",
    position: "ครูผู้ช่วย (ไม่มีวิทยะฐานะ)",
    age: "",
    experience: "",
    degree: "ปริญญาตรี",
    major: "",
    developmentHours: "",
    schoolSpecialDuties: [""],
    departmentSpecialDuties: [""],
    profileImage: "",
  },
  teachingLoads: [],
  researches: [],
  teachingMethods: [],
  achievements: [],
  outstandingWorks: [],
  projects: [],
  photos: [],
};

const TABS = [
  { id: "profile", label: "ข้อมูลส่วนตัว", icon: User },
  { id: "teaching", label: "ภาระงานสอน", icon: BookOpen },
  { id: "research", label: "นวัตกรรม/วิจัย", icon: Lightbulb },
  { id: "methods", label: "รูปแบบการสอน/สื่อ", icon: MonitorPlay },
  { id: "achievements", label: "ผลสัมฤทธิ์", icon: Trophy },
  { id: "outstanding", label: "รางวัลและผลงาน", icon: Star },
  { id: "projects", label: "โครงการ/กิจกรรม", icon: Briefcase },
  { id: "photos", label: "ภาคผนวก", icon: ImageIcon },
  { id: "preview", label: "ดูตัวอย่าง & พิมพ์", icon: FileText },
  { id: "success", label: "รายชื่อผู้ส่ง", icon: ListChecks },
];

export default function App() {
  const [data, setData] = useState<AppData>(initialData);
  const [activeTab, setActiveTab] = useState(TABS[0].id);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [submittedReports, setSubmittedReports] = useState<(AppData & { id: string; submittedAt: string })[]>(() => {
    const saved = localStorage.getItem('tsar_submitted_reports');
    return saved ? JSON.parse(saved) : [];
  });
  const [myReportIds, setMyReportIds] = useState<string[]>(() => {
    const saved = localStorage.getItem('tsar_my_reports');
    return saved ? JSON.parse(saved) : [];
  });
  const [isPrintMode, setIsPrintMode] = useState(false);
  const printRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const printId = params.get('print');
    if (printId) {
      const report = submittedReports.find(r => r.id === printId);
      if (report) {
        setData(report);
        setIsPrintMode(true);
      }
    }
  }, [submittedReports]);

  const handlePrint = useReactToPrint({
    contentRef: printRef,
    documentTitle: `T-SAR_${data.profile.fullName || "Report"}`,
  });

  const handleSave = () => {
    if (!data.profile.fullName) {
      alert("กรุณากรอกชื่อ-สกุลในหน้าข้อมูลส่วนตัวก่อนบันทึก");
      return;
    }
    
    let updatedReports;
    if (editingId) {
      // Update existing report
      updatedReports = submittedReports.map(report => 
        report.id === editingId 
          ? { ...data, id: editingId, submittedAt: new Date().toISOString() } 
          : report
      );
      alert("อัปเดตข้อมูลเรียบร้อยแล้ว");
    } else {
      // Create new report
      const newReport = { ...data, id: Date.now().toString(), submittedAt: new Date().toISOString() };
      updatedReports = [...submittedReports, newReport];
      
      const newMyReports = [...myReportIds, newReport.id];
      setMyReportIds(newMyReports);
      localStorage.setItem("tsar_my_reports", JSON.stringify(newMyReports));
    }
    
    setSubmittedReports(updatedReports);
    localStorage.setItem("tsar_submitted_reports", JSON.stringify(updatedReports));
    
    setEditingId(null);
    setActiveTab("success");
  };

  const handleEditSubmitted = (report: AppData & { id: string }) => {
    if (myReportIds.includes(report.id)) {
      setData(report);
      setEditingId(report.id);
      setActiveTab("profile");
    } else {
      alert("คุณไม่มีสิทธิ์แก้ไขข้อมูลของผู้อื่น");
    }
  };

  const handleViewSubmitted = (report: AppData & { id: string }) => {
    if (myReportIds.includes(report.id)) {
      window.open(`?print=${report.id}`, '_blank');
    } else {
      alert("คุณไม่มีสิทธิ์ดูข้อมูลของผู้อื่น");
    }
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case "profile":
        return <TeacherProfileForm data={data.profile} onChange={(profile) => setData({ ...data, profile })} />;
      case "teaching":
        return <TeachingLoadForm 
          data={data.teachingLoads} 
          targetPercentage={data.profile.targetPercentage || ""} 
          onTargetPercentageChange={(val) => setData({ ...data, profile: { ...data.profile, targetPercentage: val } })} 
          academicYear1={data.profile.academicYear1 || ""}
          onAcademicYear1Change={(val) => setData({ ...data, profile: { ...data.profile, academicYear1: val } })}
          academicYear2={data.profile.academicYear2 || ""}
          onAcademicYear2Change={(val) => setData({ ...data, profile: { ...data.profile, academicYear2: val } })}
          onChange={(teachingLoads) => setData({ ...data, teachingLoads })} 
        />;
      case "research":
        return <ResearchForm data={data.researches} onChange={(researches) => setData({ ...data, researches })} />;
      case "methods":
        return <TeachingMethodForm data={data.teachingMethods} onChange={(teachingMethods) => setData({ ...data, teachingMethods })} />;
      case "achievements":
        return <AchievementForm 
          data={data.achievements} 
          teachingLoads={data.teachingLoads} 
          academicYear1={data.profile.academicYear1 || "2567"} 
          academicYear2={data.profile.academicYear2 || "2567"} 
          onChange={(achievements) => setData({ ...data, achievements })} 
        />;
      case "outstanding":
        return <OutstandingWorkForm data={data.outstandingWorks} onChange={(outstandingWorks) => setData({ ...data, outstandingWorks })} />;
      case "projects":
        return <ProjectForm data={data.projects} onChange={(projects) => setData({ ...data, projects })} />;
      case "photos":
        return <PhotoForm data={data.photos} onChange={(photos) => setData({ ...data, photos })} />;
      case "preview":
        return (
          <div className="space-y-4">
            <div className="flex justify-end gap-2">
              <Button onClick={() => handlePrint()} className="bg-blue-600 hover:bg-blue-700 text-white">
                <Printer className="w-4 h-4 mr-2" /> พิมพ์ / ดาวน์โหลด PDF
              </Button>
              <Button onClick={handleSave} className="bg-emerald-600 hover:bg-emerald-700 text-white">
                <Save className="w-4 h-4 mr-2" /> บันทึกข้อมูล
              </Button>
            </div>
            <div className="overflow-auto border rounded-xl bg-slate-100 p-4 md:p-8">
              <ReportPreview data={data} ref={printRef} />
            </div>
          </div>
        );
      case "success":
        return (
          <div className="bg-white rounded-xl shadow-sm p-8 text-center max-w-4xl mx-auto">
            <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-10 h-10" />
            </div>
            <h2 className="text-3xl font-bold text-slate-800 mb-2">ขอบคุณที่ส่งข้อมูล</h2>
            <p className="text-slate-600 mb-8">ระบบได้บันทึกรายงานการประเมินตนเอง (T-SAR) ของท่านเรียบร้อยแล้ว</p>
            
            <div className="text-left mt-8">
              <h3 className="text-xl font-bold text-slate-800 mb-4 border-b pb-2">รายชื่อครูที่ส่งข้อมูลแล้ว</h3>
              <div className="overflow-x-auto rounded-lg border border-slate-200">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-slate-50 text-slate-700 border-b border-slate-200">
                      <th className="p-3 text-left font-semibold">ลำดับ</th>
                      <th className="p-3 text-left font-semibold">ชื่อ-สกุล</th>
                      <th className="p-3 text-left font-semibold">กลุ่มสาระการเรียนรู้</th>
                      <th className="p-3 text-center font-semibold">เวลาที่ส่ง</th>
                      <th className="p-3 text-center font-semibold">ข้อมูล (PDF)</th>
                      <th className="p-3 text-center font-semibold">แก้ไข</th>
                    </tr>
                  </thead>
                  <tbody>
                    {submittedReports.map((report, index) => (
                      <tr key={report.id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                        <td className="p-3 text-slate-500">{index + 1}</td>
                        <td className="p-3 font-medium text-slate-800">{report.profile.fullName}</td>
                        <td className="p-3 text-slate-600">{report.profile.department}</td>
                        <td className="p-3 text-center text-slate-500 text-sm">
                          {new Date(report.submittedAt).toLocaleString('th-TH', { 
                            year: 'numeric', month: 'short', day: 'numeric', 
                            hour: '2-digit', minute: '2-digit' 
                          })}
                        </td>
                        <td className="p-3 text-center">
                          {myReportIds.includes(report.id) ? (
                            <Button 
                              variant="outline" 
                              size="sm" 
                              className="text-blue-600 border-blue-200 hover:bg-blue-50"
                              onClick={() => handleViewSubmitted(report)}
                            >
                              <FileText className="w-4 h-4 mr-1" /> ดูข้อมูล PDF
                            </Button>
                          ) : (
                            <span className="text-slate-400 text-sm">ไม่มีสิทธิ์</span>
                          )}
                        </td>
                        <td className="p-3 text-center">
                          {myReportIds.includes(report.id) ? (
                            <Button 
                              variant="outline" 
                              size="sm" 
                              className="text-amber-600 border-amber-200 hover:bg-amber-50"
                              onClick={() => handleEditSubmitted(report)}
                            >
                              <Edit className="w-4 h-4 mr-1" /> แก้ไข
                            </Button>
                          ) : (
                            <span className="text-slate-400 text-sm">ไม่มีสิทธิ์</span>
                          )}
                        </td>
                      </tr>
                    ))}
                    {submittedReports.length === 0 && (
                      <tr>
                        <td colSpan={6} className="p-8 text-center text-slate-500">ยังไม่มีข้อมูลผู้ส่ง</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
            
            <div className="mt-8 pt-6 border-t flex justify-center gap-4">
              <Button onClick={() => { setData(initialData); setEditingId(null); setActiveTab("profile"); }} variant="outline" className="border-slate-300">
                สร้างรายงานใหม่
              </Button>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  const handleFillSampleData = () => {
    const password = window.prompt("กรุณาใส่รหัสผ่านสำหรับ Admin:");
    if (password === "Kru") {
      setData({
        profile: {
          fullName: "นางสาวใจดี เรียนเก่ง",
          department: "วิทยาศาสตร์และเทคโนโลยี",
          position: "ครูชำนาญการ",
          age: "35",
          experience: "10 ปี 5 เดือน",
          degree: "ปริญญาโท",
          major: "วิทยาศาสตร์ศึกษา",
          developmentHours: "20 ชั่วโมง / 50 ชั่วโมง",
          schoolSpecialDuties: ["หัวหน้างานวิชาการ", "เวรประจำวันจันทร์"],
          departmentSpecialDuties: ["หัวหน้ากลุ่มสาระฯ", "ดูแลห้องปฏิบัติการวิทยาศาสตร์"],
          profileImage: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=200&auto=format&fit=crop",
        },
        teachingLoads: [
          { id: "1", semester: "1", subjectCode: "ว31101 วิทยาศาสตร์ชีวภาพ", gradeLevel: ["ม.4"], hoursPerWeek: "15" },
          { id: "2", semester: "1", subjectCode: "กิจกรรมชุมนุม", gradeLevel: ["ม.ปลาย"], hoursPerWeek: "2" },
        ],
        researches: [
          { id: "1", type: "วิจัยในชั้นเรียน", title: "การพัฒนาผลสัมฤทธิ์ทางการเรียนวิชาชีววิทยาโดยใช้ Active Learning", result: "นักเรียนมีผลสัมฤทธิ์สูงขึ้น", successRate: "85%" },
        ],
        teachingMethods: [
          { id: "1", methods: ["การเรียนรู้โดยใช้ปัญหาเป็นฐาน (Problem-Based Learning - PBL)", "กระบวนการสืบเสาะหาความรู้ (Inquiry-Based Learning - 5Es)"], media: ["เกมการศึกษา", "คลิปวิดีโอ"], resources: ["ห้องปฏิบัติการ", "อินเทอร์เน็ต"] },
        ],
        achievements: [
          { id: "1", semester: "1", academicYear: "2566", subjectCode: "ว31101", grade3Plus: "75%", failRate: "0%", goodCharacteristics: "100%", analyticalThinking: "90%" },
        ],
        outstandingWorks: [
          { id: "1", type: "รางวัลที่ตนเองได้รับ", name: "ครูดีเด่นระดับเขตพื้นที่", level: "เขตพื้นที่", images: [] },
        ],
        projects: [
          { id: "1", name: "ค่ายวิทยาศาสตร์", status: "ดำเนินการแล้ว", objectiveStatus: "บรรลุวัตถุประสงค์" },
        ],
        photos: [
          { id: "1", department: "กิจกรรมการเรียนการสอน", description: "การจัดการเรียนรู้แบบ Active Learning", images: ["https://images.unsplash.com/photo-1577896851231-70ef18881754?q=80&w=400&auto=format&fit=crop"] },
        ],
      });
    } else if (password !== null) {
      alert("รหัสผ่านไม่ถูกต้อง");
    }
  };

  if (isPrintMode) {
    return (
      <div className="min-h-screen bg-slate-100 p-4 md:p-8">
        <div className="max-w-[210mm] mx-auto mb-4 flex justify-end gap-2 print:hidden">
          <Button onClick={() => window.close()} variant="outline">
            ปิดหน้าต่าง
          </Button>
          <Button onClick={() => handlePrint()} className="bg-blue-600 hover:bg-blue-700 text-white">
            <Printer className="w-4 h-4 mr-2" /> พิมพ์ / ดาวน์โหลด PDF
          </Button>
        </div>
        <div className="max-w-[210mm] mx-auto bg-white shadow-lg print:shadow-none">
          <ReportPreview data={data} ref={printRef} />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-lg font-bold leading-tight">T-SAR Generator</h1>
              <p className="text-xs text-slate-500">โรงเรียนเชียงคาน</p>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={() => setData(initialData)}>
              ล้างข้อมูล
            </Button>
            <Button size="sm" onClick={() => setActiveTab("preview")}>
              ดูตัวอย่าง
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row gap-8 flex-1">
        {/* Sidebar Navigation */}
        <aside className="w-full md:w-64 shrink-0 md:sticky md:top-24 md:h-fit">
          <div className="bg-blue-900 rounded-xl p-4 shadow-lg flex flex-col">
            <h2 className="text-white/70 text-xs font-bold uppercase tracking-wider mb-4 px-2">เมนูหลัก</h2>
            <nav className="flex flex-col gap-2 pb-4 md:pb-0 flex-1">
              {TABS.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                      isActive
                        ? "bg-blue-600 text-white shadow-md"
                        : "text-blue-100 hover:bg-blue-800 hover:text-white"
                    }`}
                  >
                    <Icon className={`w-5 h-5 ${isActive ? "text-white" : "text-blue-300"}`} />
                    {tab.label}
                  </button>
                );
              })}
            </nav>
            
            <div className="mt-4 pt-4 border-t border-blue-800 px-2 shrink-0">
              <Button 
                variant="secondary" 
                className="w-full bg-emerald-500 hover:bg-emerald-600 text-white border-0"
                onClick={handleFillSampleData}
              >
                กรอกข้อมูลตัวอย่าง (Admin)
              </Button>
            </div>
          </div>
        </aside>

        {/* Main Content Area */}
        <div className="flex-1 min-w-0">
          {renderTabContent()}
          
          {/* Mobile Bottom Actions */}
          {activeTab !== "preview" && (
            <div className="mt-6 flex justify-between md:hidden">
              <Button variant="outline" onClick={() => setData(initialData)}>ล้างข้อมูล</Button>
              <Button onClick={() => setActiveTab("preview")}>ดูตัวอย่าง</Button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
