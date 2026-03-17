import React, { useState } from "react";
import { TeachingLoad } from "@/types";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { MultiSelect } from "@/components/ui/multi-select";
import { Plus, Trash2 } from "lucide-react";

interface Props {
  data: TeachingLoad[];
  targetPercentage: string;
  onTargetPercentageChange: (val: string) => void;
  academicYear1: string;
  onAcademicYear1Change: (val: string) => void;
  academicYear2: string;
  onAcademicYear2Change: (val: string) => void;
  onChange: (data: TeachingLoad[]) => void;
}

export function TeachingLoadForm({ 
  data, 
  targetPercentage, 
  onTargetPercentageChange, 
  academicYear1,
  onAcademicYear1Change,
  academicYear2,
  onAcademicYear2Change,
  onChange 
}: Props) {
  const handleAdd = (semester: string) => {
    onChange([
      ...data,
      { id: Date.now().toString(), semester, subjectCode: "", subjectName: "", gradeLevel: [], hoursPerWeek: "" },
    ]);
  };

  const handleRemove = (id: string) => {
    onChange(data.filter((item) => item.id !== id));
  };

  const handleChange = (id: string, field: keyof TeachingLoad, value: any) => {
    let finalValue = value;
    if (field === "hoursPerWeek" && typeof value === "string") {
      finalValue = value.replace(/[^0-9]/g, "");
      if (finalValue !== "" && parseInt(finalValue, 10) > 3) {
        finalValue = "3";
      }
    }
    onChange(
      data.map((item) => (item.id === id ? { ...item, [field]: finalValue } : item))
    );
  };

  const gradeOptions = Array.from({ length: 6 }, (_, i) => i + 1).flatMap((grade) =>
    Array.from({ length: 9 }, (_, j) => j + 1).map((room) => `ม.${grade}/${room}`)
  );

  const renderSemesterSection = (semester: string) => {
    const semesterData = data.filter(item => item.semester === semester);
    const academicYear = semester === "1" ? academicYear1 : academicYear2;
    const onAcademicYearChange = semester === "1" ? onAcademicYear1Change : onAcademicYear2Change;
    
    return (
      <div className="space-y-4 border-2 border-emerald-600 rounded-lg p-4 bg-emerald-50/30">
        <div className="flex items-center gap-4 pb-2 border-b border-emerald-200">
          <h3 className="text-lg font-bold text-emerald-700">ภาคเรียนที่ {semester}</h3>
          <div className="flex items-center gap-2">
            <Label className="text-emerald-900 whitespace-nowrap">ปีการศึกษา</Label>
            <Input
              value={academicYear}
              onChange={(e) => onAcademicYearChange(e.target.value)}
              placeholder="เช่น 2567"
              className="w-24 h-8 border-emerald-300 focus-visible:ring-emerald-500"
            />
          </div>
        </div>
        
        <div className="space-y-4">
          {semesterData.map((item) => {
            const hasSpaceInSubjectCode = /\s/.test(item.subjectCode);
            return (
            <div key={item.id} className="grid grid-cols-1 md:grid-cols-5 gap-4 items-end border-b pb-4 border-emerald-100 relative bg-white p-4 rounded-md shadow-sm">
              <Button 
                variant="ghost" 
                size="icon" 
                className="text-red-500 absolute top-2 right-2 hover:bg-red-50" 
                onClick={() => handleRemove(item.id)}
              >
                <Trash2 className="w-4 h-4" />
              </Button>
              
              <div className="space-y-2 relative">
                <Label className="text-emerald-900">รหัสวิชา</Label>
                <Input
                  value={item.subjectCode}
                  onChange={(e) => handleChange(item.id, "subjectCode", e.target.value)}
                  placeholder="เช่น ท21101"
                  className={`${hasSpaceInSubjectCode ? 'border-red-500 focus-visible:ring-red-500' : 'border-emerald-200 focus-visible:ring-emerald-500'}`}
                />
                {hasSpaceInSubjectCode && (
                  <p className="text-red-500 text-xs absolute -bottom-5 left-0">รหัสวิชาต้องติดกัน ห้ามเว้นวรรค</p>
                )}
              </div>
              <div className="space-y-2">
                <Label className="text-emerald-900">ชื่อวิชา</Label>
                <Input
                  value={item.subjectName}
                  onChange={(e) => handleChange(item.id, "subjectName", e.target.value)}
                  placeholder="เช่น ภาษาไทย 1"
                  className="border-emerald-200 focus-visible:ring-emerald-500"
                />
              </div>
              <div className="space-y-2 md:col-span-2">
                <Label className="text-emerald-900">ระดับชั้น (เลือกได้มากกว่า 1 รายการ)</Label>
                <MultiSelect
                  options={gradeOptions}
                  value={item.gradeLevel}
                  onChange={(val) => handleChange(item.id, "gradeLevel", val)}
                  placeholder="เลือกระดับชั้น"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-emerald-900">ชั่วโมง/สัปดาห์</Label>
                <Input
                  type="text"
                  inputMode="numeric"
                  value={item.hoursPerWeek}
                  onChange={(e) => handleChange(item.id, "hoursPerWeek", e.target.value)}
                  placeholder="เช่น 3"
                  className="border-emerald-200 focus-visible:ring-emerald-500"
                />
              </div>
            </div>
          )})}
          
          <Button 
            variant="outline" 
            onClick={() => handleAdd(semester)} 
            className="w-full border-dashed border-emerald-400 text-emerald-700 hover:bg-emerald-100 hover:text-emerald-800 bg-white"
          >
            <Plus className="w-4 h-4 mr-2" /> เพิ่มภาระงานสอน ภาคเรียนที่ {semester}
          </Button>
        </div>
      </div>
    );
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>ภาระงานสอนและกิจกรรม (Teaching Load)</CardTitle>
        <CardDescription>
          เพิ่มรายวิชาและกิจกรรมที่คุณรับผิดชอบ ให้แบ่งเป็นภาคเรียนที่ 1 และภาคเรียนที่ 2
          <br />
          <div className="flex items-center gap-2 mt-2">
            <span className="text-emerald-600 font-semibold">เป้าหมายกลุ่มสาระฯของโรงเรียน อย่างน้อย ร้อยละ 70 ค่าเป้าหมายของคุณ คือ</span>
            <Input 
              value={targetPercentage}
              onChange={(e) => onTargetPercentageChange(e.target.value)}
              className="w-20 h-8 text-center font-bold border-emerald-300 focus-visible:ring-emerald-500"
              placeholder="70"
            />
            <span className="text-emerald-600 font-semibold">%</span>
          </div>
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-8">
        {renderSemesterSection("1")}
        {renderSemesterSection("2")}
      </CardContent>
    </Card>
  );
}
