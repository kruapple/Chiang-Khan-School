import React, { useState, useEffect } from "react";
import { Achievement, TeachingLoad } from "@/types";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

interface Props {
  data: Achievement[];
  teachingLoads: TeachingLoad[];
  academicYear1: string;
  academicYear2: string;
  onChange: (data: Achievement[]) => void;
}

export function AchievementForm({ data, teachingLoads, academicYear1, academicYear2, onChange }: Props) {
  const handleChange = (teachingLoadId: string, roomName: string, semester: string, field: keyof Achievement, value: string) => {
    let parsedValue = value;
    if (parsedValue === "-") {
      parsedValue = "0";
    }
    // Only allow digits
    parsedValue = parsedValue.replace(/[^0-9]/g, "");
    
    const existingIndex = data.findIndex(item => item.teachingLoadId === teachingLoadId && item.roomName === roomName);
    if (existingIndex >= 0) {
      const newData = [...data];
      newData[existingIndex] = { ...newData[existingIndex], [field]: parsedValue };
      onChange(newData);
    } else {
      const load = teachingLoads.find(l => l.id === teachingLoadId);
      const year = semester === "1" ? (academicYear1 || "2567") : (academicYear2 || "2567");
      onChange([
        ...data,
        {
          id: Date.now().toString() + Math.random().toString(36).substr(2, 5),
          teachingLoadId,
          roomName,
          semester,
          academicYear: year,
          subjectCode: load?.subjectCode || "",
          subjectName: load?.subjectName || "",
          totalStudents: "",
          grade4: "",
          grade3_5: "",
          grade3: "",
          grade2_5: "",
          grade2: "",
          grade1_5: "",
          grade1: "",
          grade0: "",
          gradeR: "",
          gradeMS: "",
          gradeKS: "",
          gradeP: "",
          gradeMP: "",
          [field]: parsedValue
        } as Achievement
      ]);
    }
  };

  const handlePaste = (
    e: React.ClipboardEvent<HTMLTableSectionElement>, 
    semester: string, 
    rows: {load: TeachingLoad, room: string}[]
  ) => {
    e.preventDefault();
    const pasteData = e.clipboardData.getData("text");
    const lines = pasteData.split(/\r?\n/).filter(line => line.trim() !== "");
    
    const activeElement = document.activeElement as HTMLInputElement;
    if (!activeElement || activeElement.tagName !== "INPUT") return;
    
    const rowIndexStr = activeElement.dataset.rowIndex;
    const colIndexStr = activeElement.dataset.colIndex;
    if (rowIndexStr === undefined || colIndexStr === undefined) return;
    
    const startRow = parseInt(rowIndexStr, 10);
    const startCol = parseInt(colIndexStr, 10);
    
    const fields: (keyof Achievement)[] = [
      "totalStudents", "grade4", "grade3_5", "grade3", "grade2_5", 
      "grade2", "grade1_5", "grade1", "grade0", "gradeR", "gradeMS"
    ];
    
    let newData = [...data];
    
    lines.forEach((line, i) => {
      const values = line.split(/\t/);
      const targetRowIndex = startRow + i;
      if (targetRowIndex >= rows.length) return;
      
      const { load, room } = rows[targetRowIndex];
      
      let existingIndex = newData.findIndex(item => item.teachingLoadId === load.id && item.roomName === room);
      let itemToUpdate: Achievement;
      
      if (existingIndex >= 0) {
        itemToUpdate = { ...newData[existingIndex] };
      } else {
        const year = semester === "1" ? (academicYear1 || "2567") : (academicYear2 || "2567");
        itemToUpdate = {
          id: Date.now().toString() + Math.random().toString(36).substr(2, 5),
          teachingLoadId: load.id,
          roomName: room,
          semester,
          academicYear: year,
          subjectCode: load.subjectCode || "",
          subjectName: load.subjectName || "",
          totalStudents: "",
          grade4: "", grade3_5: "", grade3: "", grade2_5: "", grade2: "", grade1_5: "", grade1: "", grade0: "", gradeR: "", gradeMS: "", gradeKS: "", gradeP: "", gradeMP: ""
        };
        newData.push(itemToUpdate);
        existingIndex = newData.length - 1;
      }
      
      values.forEach((val, j) => {
        const targetColIndex = startCol + j;
        if (targetColIndex < fields.length) {
          const field = fields[targetColIndex];
          itemToUpdate[field] = val.trim();
        }
      });
      
      if (existingIndex >= 0) {
        newData[existingIndex] = itemToUpdate;
      }
    });
    
    onChange(newData);
  };

  const renderSemesterSection = (semester: string) => {
    const semesterTeachingLoads = teachingLoads.filter(load => load.semester === semester);
    const displayYear = semester === "1" ? (academicYear1 || "2567") : (academicYear2 || "2567");
    
    // Flatten teaching loads by gradeLevel (room)
    const rows = semesterTeachingLoads.flatMap(load => 
      (load.gradeLevel && load.gradeLevel.length > 0 ? load.gradeLevel : [""]).map(room => ({ load, room }))
    );
    
    return (
      <div className="space-y-4 border-2 border-blue-600 rounded-lg p-4 bg-blue-50/30 overflow-x-auto">
        <div className="flex items-center gap-4 pb-2 border-b border-blue-200 min-w-max">
          <h3 className="text-lg font-bold text-blue-700">ภาคเรียนที่ {semester} ปีการศึกษา {displayYear}</h3>
        </div>
        
        <div className="min-w-max">
          <table className="w-full border-collapse border border-blue-300 bg-white text-sm">
            <thead>
              <tr className="bg-blue-100 text-blue-900">
                <th className="border border-blue-300 p-2">รายวิชา</th>
                <th className="border border-blue-300 p-2 w-20">จำนวนนร.</th>
                <th className="border border-blue-300 p-2 w-16">4</th>
                <th className="border border-blue-300 p-2 w-16">3.5</th>
                <th className="border border-blue-300 p-2 w-16">3</th>
                <th className="border border-blue-300 p-2 w-16">2.5</th>
                <th className="border border-blue-300 p-2 w-16">2</th>
                <th className="border border-blue-300 p-2 w-16">1.5</th>
                <th className="border border-blue-300 p-2 w-16">1</th>
                <th className="border border-blue-300 p-2 w-16">0</th>
                <th className="border border-blue-300 p-2 w-16">ร</th>
                <th className="border border-blue-300 p-2 w-16">มส</th>
                <th className="border border-blue-300 p-2 w-20">รวม</th>
                <th className="border border-blue-300 p-2 w-20">มีเกรด 1-4</th>
                <th className="border border-blue-300 p-2 w-20">เกรด 2 ขึ้นไป</th>
                <th className="border border-blue-300 p-2 w-20">เกรด 3 ขึ้นไป</th>
                <th className="border border-blue-300 p-2 w-20">0 ร มส</th>
              </tr>
            </thead>
            <tbody onPaste={(e) => handlePaste(e, semester, rows)}>
              {rows.length > 0 ? rows.map(({ load, room }, index) => {
                const ach = data.find(d => d.teachingLoadId === load.id && d.roomName === room) || {} as Partial<Achievement>;
                
                const num = (val: string | undefined) => parseInt(val || "0", 10) || 0;
                const totalStudents = num(ach.totalStudents);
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
                
                const sumGrades = g4 + g3_5 + g3 + g2_5 + g2 + g1_5 + g1 + g0 + gR + gMS;
                
                const isExceeded = sumGrades > totalStudents && totalStudents > 0;
                const isNotEqual = sumGrades !== totalStudents && totalStudents > 0;

                const calcPercentNum = (val: number) => totalStudents > 0 ? Number(((val / totalStudents) * 100).toFixed(2)) : 0;
                let p4Num = calcPercentNum(g4);
                let p3_5Num = calcPercentNum(g3_5);
                let p3Num = calcPercentNum(g3);
                let p2_5Num = calcPercentNum(g2_5);
                let p2Num = calcPercentNum(g2);
                let p1_5Num = calcPercentNum(g1_5);
                let p1Num = calcPercentNum(g1);
                let p0Num = calcPercentNum(g0);
                let pRNum = calcPercentNum(gR);
                let pMSNum = calcPercentNum(gMS);
                
                let sumPercentNum = p4Num + p3_5Num + p3Num + p2_5Num + p2Num + p1_5Num + p1Num + p0Num + pRNum + pMSNum;
                
                // Adjust to exactly 100.00 if sumGrades === totalStudents
                if (totalStudents > 0 && sumGrades === totalStudents && sumPercentNum !== 100) {
                  const diff = Number((100 - sumPercentNum).toFixed(2));
                  // Find the largest non-zero percentage to adjust
                  const percents = [
                    { key: 'p4', val: p4Num },
                    { key: 'p3_5', val: p3_5Num },
                    { key: 'p3', val: p3Num },
                    { key: 'p2_5', val: p2_5Num },
                    { key: 'p2', val: p2Num },
                    { key: 'p1_5', val: p1_5Num },
                    { key: 'p1', val: p1Num },
                    { key: 'p0', val: p0Num },
                    { key: 'pR', val: pRNum },
                    { key: 'pMS', val: pMSNum },
                  ];
                  percents.sort((a, b) => b.val - a.val);
                  if (percents[0].val > 0) {
                    const largestKey = percents[0].key;
                    if (largestKey === 'p4') p4Num += diff;
                    else if (largestKey === 'p3_5') p3_5Num += diff;
                    else if (largestKey === 'p3') p3Num += diff;
                    else if (largestKey === 'p2_5') p2_5Num += diff;
                    else if (largestKey === 'p2') p2Num += diff;
                    else if (largestKey === 'p1_5') p1_5Num += diff;
                    else if (largestKey === 'p1') p1Num += diff;
                    else if (largestKey === 'p0') p0Num += diff;
                    else if (largestKey === 'pR') pRNum += diff;
                    else if (largestKey === 'pMS') pMSNum += diff;
                    sumPercentNum = 100;
                  }
                }
                
                const p4 = p4Num.toFixed(2);
                const p3_5 = p3_5Num.toFixed(2);
                const p3 = p3Num.toFixed(2);
                const p2_5 = p2_5Num.toFixed(2);
                const p2 = p2Num.toFixed(2);
                const p1_5 = p1_5Num.toFixed(2);
                const p1 = p1Num.toFixed(2);
                const p0 = p0Num.toFixed(2);
                const pR = pRNum.toFixed(2);
                const pMS = pMSNum.toFixed(2);
                
                const pSum = totalStudents > 0 ? sumPercentNum.toFixed(2) : "0.00";

                const hasGrade1to4 = g4 + g3_5 + g3 + g2_5 + g2 + g1_5 + g1;
                const grade2Up = g4 + g3_5 + g3 + g2_5 + g2;
                const grade3Up = g4 + g3_5 + g3;
                const grade0RMs = g0 + gR + gMS;

                const pGrade1to4 = calcPercentNum(hasGrade1to4).toFixed(2);
                const pGrade2Up = calcPercentNum(grade2Up).toFixed(2);
                const pGrade3Up = calcPercentNum(grade3Up).toFixed(2);
                const pGrade0RMs = calcPercentNum(grade0RMs).toFixed(2);

                return (
                  <React.Fragment key={`${load.id}-${room}-${index}`}>
                    <tr className={`hover:bg-blue-50 ${isNotEqual ? 'bg-red-50' : ''}`}>
                      <td className="border border-blue-300 p-2 font-medium text-left">
                        {load.subjectCode} {load.subjectName} {room}
                      </td>
                      <td className="border border-blue-300 p-1">
                        <Input type="text" inputMode="numeric" data-row-index={index} data-col-index={0} className={`h-8 px-1 text-center ${isNotEqual ? 'border-red-500 text-red-600 font-bold' : ''}`} value={ach.totalStudents || ""} onChange={(e) => handleChange(load.id, room, semester, "totalStudents", e.target.value)} />
                      </td>
                      <td className="border border-blue-300 p-1">
                        <Input type="text" inputMode="numeric" data-row-index={index} data-col-index={1} className="h-8 px-1 text-center" value={ach.grade4 || ""} onChange={(e) => handleChange(load.id, room, semester, "grade4", e.target.value)} />
                      </td>
                      <td className="border border-blue-300 p-1">
                        <Input type="text" inputMode="numeric" data-row-index={index} data-col-index={2} className="h-8 px-1 text-center" value={ach.grade3_5 || ""} onChange={(e) => handleChange(load.id, room, semester, "grade3_5", e.target.value)} />
                      </td>
                      <td className="border border-blue-300 p-1">
                        <Input type="text" inputMode="numeric" data-row-index={index} data-col-index={3} className="h-8 px-1 text-center" value={ach.grade3 || ""} onChange={(e) => handleChange(load.id, room, semester, "grade3", e.target.value)} />
                      </td>
                      <td className="border border-blue-300 p-1">
                        <Input type="text" inputMode="numeric" data-row-index={index} data-col-index={4} className="h-8 px-1 text-center" value={ach.grade2_5 || ""} onChange={(e) => handleChange(load.id, room, semester, "grade2_5", e.target.value)} />
                      </td>
                      <td className="border border-blue-300 p-1">
                        <Input type="text" inputMode="numeric" data-row-index={index} data-col-index={5} className="h-8 px-1 text-center" value={ach.grade2 || ""} onChange={(e) => handleChange(load.id, room, semester, "grade2", e.target.value)} />
                      </td>
                      <td className="border border-blue-300 p-1">
                        <Input type="text" inputMode="numeric" data-row-index={index} data-col-index={6} className="h-8 px-1 text-center" value={ach.grade1_5 || ""} onChange={(e) => handleChange(load.id, room, semester, "grade1_5", e.target.value)} />
                      </td>
                      <td className="border border-blue-300 p-1">
                        <Input type="text" inputMode="numeric" data-row-index={index} data-col-index={7} className="h-8 px-1 text-center" value={ach.grade1 || ""} onChange={(e) => handleChange(load.id, room, semester, "grade1", e.target.value)} />
                      </td>
                      <td className="border border-blue-300 p-1">
                        <Input type="text" inputMode="numeric" data-row-index={index} data-col-index={8} className="h-8 px-1 text-center" value={ach.grade0 || ""} onChange={(e) => handleChange(load.id, room, semester, "grade0", e.target.value)} />
                      </td>
                      <td className="border border-blue-300 p-1">
                        <Input type="text" inputMode="numeric" data-row-index={index} data-col-index={9} className="h-8 px-1 text-center" value={ach.gradeR || ""} onChange={(e) => handleChange(load.id, room, semester, "gradeR", e.target.value)} />
                      </td>
                      <td className="border border-blue-300 p-1">
                        <Input type="text" inputMode="numeric" data-row-index={index} data-col-index={10} className="h-8 px-1 text-center" value={ach.gradeMS || ""} onChange={(e) => handleChange(load.id, room, semester, "gradeMS", e.target.value)} />
                      </td>
                      <td className={`border border-blue-300 p-2 text-center font-bold ${isNotEqual ? 'text-red-600' : 'text-blue-700'}`}>
                        {sumGrades}
                      </td>
                      <td className="border border-blue-300 p-2 text-center text-blue-700 font-medium">{hasGrade1to4}</td>
                      <td className="border border-blue-300 p-2 text-center text-blue-700 font-medium">{grade2Up}</td>
                      <td className="border border-blue-300 p-2 text-center text-blue-700 font-medium">{grade3Up}</td>
                      <td className="border border-blue-300 p-2 text-center text-blue-700 font-medium">{grade0RMs}</td>
                    </tr>
                    <tr className="bg-emerald-50/50 text-xs text-emerald-600">
                      <td colSpan={2} className="border border-blue-300 p-1 text-right font-medium pr-4">เปอร์เซ็นต์</td>
                      <td className="border border-blue-300 p-1 text-center">{p4}%</td>
                      <td className="border border-blue-300 p-1 text-center">{p3_5}%</td>
                      <td className="border border-blue-300 p-1 text-center">{p3}%</td>
                      <td className="border border-blue-300 p-1 text-center">{p2_5}%</td>
                      <td className="border border-blue-300 p-1 text-center">{p2}%</td>
                      <td className="border border-blue-300 p-1 text-center">{p1_5}%</td>
                      <td className="border border-blue-300 p-1 text-center">{p1}%</td>
                      <td className="border border-blue-300 p-1 text-center">{p0}%</td>
                      <td className="border border-blue-300 p-1 text-center">{pR}%</td>
                      <td className="border border-blue-300 p-1 text-center">{pMS}%</td>
                      <td className={`border border-blue-300 p-1 text-center font-bold ${pSum !== "100.00" && totalStudents > 0 ? 'text-red-600' : ''}`}>{pSum}%</td>
                      <td className="border border-blue-300 p-1 text-center">{pGrade1to4}%</td>
                      <td className="border border-blue-300 p-1 text-center">{pGrade2Up}%</td>
                      <td className="border border-blue-300 p-1 text-center">{pGrade3Up}%</td>
                      <td className="border border-blue-300 p-1 text-center">{pGrade0RMs}%</td>
                    </tr>
                    {isNotEqual && (
                      <tr>
                        <td colSpan={17} className="p-1 text-center text-red-600 text-xs font-bold bg-red-50 border-x border-b border-blue-300">
                          จำนวนนักเรียนรวม ({sumGrades}) ไม่ตรงกับจำนวนจริง ({totalStudents})
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                );
              }) : (
                <tr>
                  <td colSpan={17} className="border border-blue-300 p-4 text-center text-gray-500">
                    ไม่มีข้อมูลรายวิชา กรุณาเพิ่มในส่วน "ภาระงานสอนและกิจกรรม" ก่อน
                  </td>
                </tr>
              )}
            </tbody>
          </table>
          <p className="text-xs text-blue-600 mt-2">
            * สามารถคัดลอกข้อมูลจากตาราง (เช่น Excel หรือ Google Sheets) มาวางในช่องกรอกข้อมูลได้
          </p>
        </div>
      </div>
    );
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>ผลสัมฤทธิ์ทางการเรียน (Student Achievement)</CardTitle>
        <CardDescription>บันทึกผลสัมฤทธิ์ทางการเรียนของผู้เรียนในแต่ละรายวิชา (ดึงข้อมูลจากภาระงานสอน)</CardDescription>
      </CardHeader>
      <CardContent className="space-y-8">
        {renderSemesterSection("1")}
        {renderSemesterSection("2")}
      </CardContent>
    </Card>
  );
}

