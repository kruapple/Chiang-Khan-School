import React from "react";
import { TeacherProfile } from "@/types";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Upload, Plus, Trash2 } from "lucide-react";

interface Props {
  data: TeacherProfile;
  onChange: (data: TeacherProfile) => void;
}

export function TeacherProfileForm({ data, onChange }: Props) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    onChange({ ...data, [e.target.name]: e.target.value });
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onChange({ ...data, profileImage: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddSchoolDuty = () => {
    onChange({ ...data, schoolSpecialDuties: [...data.schoolSpecialDuties, ""] });
  };

  const handleRemoveSchoolDuty = (index: number) => {
    const newDuties = [...data.schoolSpecialDuties];
    newDuties.splice(index, 1);
    onChange({ ...data, schoolSpecialDuties: newDuties });
  };

  const handleChangeSchoolDuty = (index: number, value: string) => {
    const newDuties = [...data.schoolSpecialDuties];
    newDuties[index] = value;
    onChange({ ...data, schoolSpecialDuties: newDuties });
  };

  const handleAddDepartmentDuty = () => {
    onChange({ ...data, departmentSpecialDuties: [...data.departmentSpecialDuties, ""] });
  };

  const handleRemoveDepartmentDuty = (index: number) => {
    const newDuties = [...data.departmentSpecialDuties];
    newDuties.splice(index, 1);
    onChange({ ...data, departmentSpecialDuties: newDuties });
  };

  const handleChangeDepartmentDuty = (index: number, value: string) => {
    const newDuties = [...data.departmentSpecialDuties];
    newDuties[index] = value;
    onChange({ ...data, departmentSpecialDuties: newDuties });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>ข้อมูลส่วนตัว (Teacher Profile)</CardTitle>
        <CardDescription>กรอกข้อมูลส่วนตัวและประวัติการทำงานของคุณ</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex flex-col md:flex-row gap-6">
          <div className="flex-1 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="fullName">ชื่อ-สกุล</Label>
                <Input id="fullName" name="fullName" value={data.fullName} onChange={handleChange} placeholder="เช่น นางสาวใจดี เรียนเก่ง" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="academicYear">ปีการศึกษา</Label>
                <Input id="academicYear" name="academicYear" value={data.academicYear || ""} onChange={handleChange} placeholder="เช่น 2567" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="department">กลุ่มสาระการเรียนรู้</Label>
                <Select name="department" value={data.department || ""} onChange={handleChange}>
                  <option value="ภาษาไทย">ภาษาไทย</option>
                  <option value="คณิตศาสตร์">คณิตศาสตร์</option>
                  <option value="วิทยาศาสตร์และเทคโนโลยี">วิทยาศาสตร์และเทคโนโลยี</option>
                  <option value="สังคมศึกษา ศาสนา และวัฒนธรรม">สังคมศึกษา ศาสนา และวัฒนธรรม</option>
                  <option value="สุขศึกษาและพลศึกษา">สุขศึกษาและพลศึกษา</option>
                  <option value="ศิลปะ">ศิลปะ</option>
                  <option value="การงานอาชีพ">การงานอาชีพ</option>
                  <option value="ภาษาต่างประเทศ">ภาษาต่างประเทศ</option>
                  <option value="งานแนะแนว">งานแนะแนว</option>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="position">ตำแหน่งและวิทยฐานะ</Label>
                <Select name="position" value={data.position} onChange={handleChange}>
                  <option value="ครูผู้ช่วย (ไม่มีวิทยะฐานะ)">ครูผู้ช่วย (ไม่มีวิทยะฐานะ)</option>
                  <option value="ครู คศ.1 (ไม่มีวิทยะฐานะ)">ครู คศ.1 (ไม่มีวิทยะฐานะ)</option>
                  <option value="ครูชำนาญการ">ครูชำนาญการ</option>
                  <option value="ครูชำนาญการพิเศษ">ครูชำนาญการพิเศษ</option>
                  <option value="ครูเชี่ยวชาญ">ครูเชี่ยวชาญ</option>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="age">อายุ (ปี)</Label>
                <Input id="age" name="age" type="number" value={data.age} onChange={handleChange} placeholder="เช่น 35" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="experience">ประสบการณ์สอน (ปี/เดือน)</Label>
                <Input id="experience" name="experience" value={data.experience} onChange={handleChange} placeholder="เช่น 10 ปี 5 เดือน" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="degree">วุฒิสูงสุด</Label>
                <Select name="degree" value={data.degree} onChange={handleChange}>
                  <option value="ปริญญาตรี">ปริญญาตรี</option>
                  <option value="ปริญญาโท">ปริญญาโท</option>
                  <option value="ปริญญาเอก">ปริญญาเอก</option>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="major">วิชาเอก</Label>
                <Input id="major" name="major" value={data.major} onChange={handleChange} placeholder="เช่น การบริหารการศึกษา" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="developmentHours">ชั่วโมงพัฒนา / ชั่วโมง PLC</Label>
                <Input id="developmentHours" name="developmentHours" value={data.developmentHours} onChange={handleChange} placeholder="เช่น 20 / 50" />
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
              <div className="space-y-2">
                <Label>หน้าที่พิเศษในโรงเรียน</Label>
                {data.schoolSpecialDuties.map((duty, index) => (
                  <div key={index} className="flex items-center gap-2 mb-2">
                    <Input 
                      value={duty} 
                      onChange={(e) => handleChangeSchoolDuty(index, e.target.value)} 
                      placeholder="เช่น งานดูแลนักเรียนเรียนรวม" 
                    />
                    {data.schoolSpecialDuties.length > 1 && (
                      <Button variant="ghost" size="icon" className="text-red-500 shrink-0" onClick={() => handleRemoveSchoolDuty(index)}>
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                ))}
                <Button variant="outline" size="sm" onClick={handleAddSchoolDuty} className="mt-2 border-dashed w-full">
                  <Plus className="w-4 h-4 mr-2" /> เพิ่มหน้าที่พิเศษในโรงเรียน
                </Button>
              </div>

              <div className="space-y-2">
                <Label>หน้าที่พิเศษในกลุ่มสาระฯ</Label>
                {data.departmentSpecialDuties.map((duty, index) => (
                  <div key={index} className="flex items-center gap-2 mb-2">
                    <Input 
                      value={duty} 
                      onChange={(e) => handleChangeDepartmentDuty(index, e.target.value)} 
                      placeholder="เช่น งานประกันคุณภาพ" 
                    />
                    {data.departmentSpecialDuties.length > 1 && (
                      <Button variant="ghost" size="icon" className="text-red-500 shrink-0" onClick={() => handleRemoveDepartmentDuty(index)}>
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                ))}
                <Button variant="outline" size="sm" onClick={handleAddDepartmentDuty} className="mt-2 border-dashed w-full">
                  <Plus className="w-4 h-4 mr-2" /> เพิ่มหน้าที่พิเศษในกลุ่มสาระฯ
                </Button>
              </div>
            </div>
          </div>
          <div className="w-full md:w-48 flex flex-col items-center space-y-4">
            <Label>รูปโปรไฟล์</Label>
            <div className="relative w-40 h-48 border-2 border-dashed border-slate-300 rounded-lg overflow-hidden flex items-center justify-center bg-slate-50 hover:bg-slate-100 transition-colors">
              {data.profileImage ? (
                <img src={data.profileImage} alt="Profile" className="w-full h-full object-cover" />
              ) : (
                <div className="flex flex-col items-center text-slate-400">
                  <Upload className="w-8 h-8 mb-2" />
                  <span className="text-xs">อัปโหลดรูปภาพ</span>
                </div>
              )}
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="absolute inset-0 opacity-0 cursor-pointer"
              />
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
