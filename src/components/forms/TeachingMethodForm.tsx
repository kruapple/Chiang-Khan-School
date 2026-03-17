import React from "react";
import { TeachingMethod } from "@/types";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Plus, Trash2 } from "lucide-react";
import { MultiSelect } from "@/components/ui/multi-select";

interface Props {
  data: TeachingMethod[];
  onChange: (data: TeachingMethod[]) => void;
}

const MEDIA_OPTIONS = [
  "เกมการศึกษา",
  "แบบทดสอบออนไลน์",
  "E-BOOK",
  "คลิปวิดีโอ",
  "แบบฝึกทักษะ/ใบงาน",
  "ใบความรู้"
];

const METHOD_OPTIONS = [
  "การเรียนรู้โดยใช้โครงงาน (Project-Based Learning - PrBL)",
  "การเรียนรู้โดยใช้ปัญหาเป็นฐาน (Problem-Based Learning - PBL)",
  "กระบวนการสืบเสาะหาความรู้ (Inquiry-Based Learning - 5Es)",
  "การเรียนรู้ผ่านการทำกิจกรรม (Activity-Based Learning - ABL)",
  "การระดมสมอง (Brainstorming)",
  "เพื่อนช่วยสอน (Peer Teaching)",
  "บทบาทสมมติและการจำลองสถานการณ์ (Role Play & Simulation)",
  "การจัดการเรียนรู้โดยใช้เกม (Game-Based Learning)",
  "วิธีการทางวิทยาศาสตร์ (Scientific Method)",
  "รูปแบบซิปปา (CIPPA Model)",
  "การเรียนรู้แบบแลกเปลี่ยนความคิด (Think-Pair-Share)",
  "ห้องเรียนกลับด้าน (Flipped Classroom)",
  "การเรียนรู้โดยใช้กรณีศึกษา (Case-Based Learning)",
  "กระบวนการคิดเชิงระบบ (GPAS 5 Steps)",
  "การเรียนรู้โดยใช้การสะท้อนคิด (Reflective Learning)"
];

const RESOURCE_OPTIONS = [
  "ห้องสมุด",
  "อินเทอร์เน็ต",
  "แหล่งเรียนรู้ในชุมชน",
  "พิพิธภัณฑ์",
  "ห้องปฏิบัติการ"
];

export function TeachingMethodForm({ data, onChange }: Props) {
  const handleAdd = () => {
    onChange([
      ...data,
      { id: Date.now().toString(), methods: [], media: [], resources: [] },
    ]);
  };

  const handleRemove = (id: string) => {
    onChange(data.filter((item) => item.id !== id));
  };

  const handleChange = (id: string, field: keyof TeachingMethod, value: string[]) => {
    onChange(
      data.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>รูปแบบการสอน/สื่อ (Teaching Methods & Media)</CardTitle>
        <CardDescription>ระบุเทคนิคการสอน สื่อ นวัตกรรม และแหล่งเรียนรู้ (พิมพ์แล้วกด Enter เพื่อเพิ่มรายการใหม่)</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {data.map((item, index) => (
          <div key={item.id} className="grid grid-cols-1 md:grid-cols-2 gap-4 items-end border-b pb-4 border-slate-100 relative">
            <Button 
              variant="ghost" 
              size="icon" 
              className="text-red-500 absolute top-0 right-0 z-10" 
              onClick={() => handleRemove(item.id)}
            >
              <Trash2 className="w-4 h-4" />
            </Button>
            <div className="space-y-2 pr-10">
              <Label>*รูปแบบการสอน/เทคนิคการสอน (เลือกได้มากกว่า 1 รายการ)และสามารถเพิ่มได้</Label>
              <MultiSelect
                options={METHOD_OPTIONS}
                value={item.methods || []}
                onChange={(val) => handleChange(item.id, "methods", val)}
                placeholder="เลือกหรือพิมพ์เพิ่มแล้วกด Enter"
              />
            </div>
            <div className="space-y-2">
              <Label>สื่อนวัตกรรม (เลือกได้มากกว่า 1 รายการ)และสามารถเพิ่มได้</Label>
              <MultiSelect
                options={MEDIA_OPTIONS}
                value={item.media || []}
                onChange={(val) => handleChange(item.id, "media", val)}
                placeholder="เช่น เกมการศึกษา (พิมพ์แล้วกด Enter เพื่อเพิ่ม)"
              />
            </div>
            <div className="space-y-2">
              <Label>แหล่งเรียนรู้ภายใน / ภายนอก (เลือกได้มากกว่า 1 รายการ)และสามารถเพิ่มได้</Label>
              <MultiSelect
                options={RESOURCE_OPTIONS}
                value={item.resources || []}
                onChange={(val) => handleChange(item.id, "resources", val)}
                placeholder="เช่น ห้องสมุด (พิมพ์แล้วกด Enter เพื่อเพิ่ม)"
              />
            </div>
          </div>
        ))}
        <Button variant="outline" onClick={handleAdd} className="w-full border-dashed">
          <Plus className="w-4 h-4 mr-2" /> เพิ่มรายการ
        </Button>
      </CardContent>
    </Card>
  );
}
