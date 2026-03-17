import React from "react";
import { Project } from "@/types";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Select } from "@/components/ui/select";
import { Plus, Trash2 } from "lucide-react";

interface Props {
  data: Project[];
  onChange: (data: Project[]) => void;
}

export function ProjectForm({ data, onChange }: Props) {
  const handleAdd = () => {
    onChange([
      ...data,
      { id: Date.now().toString(), name: "", status: "ดำเนินการ", objectiveStatus: "บรรลุวัตถุประสงค์" },
    ]);
  };

  const handleRemove = (id: string) => {
    onChange(data.filter((item) => item.id !== id));
  };

  const handleChange = (id: string, field: keyof Project, value: string) => {
    onChange(
      data.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>โครงการ/กิจกรรมที่รับผิดชอบ (Projects & Activities)</CardTitle>
        <CardDescription>เพิ่มโครงการหรือกิจกรรมที่คุณรับผิดชอบ พร้อมสถานะการดำเนินงาน</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {data.map((item) => (
          <div key={item.id} className="grid grid-cols-1 md:grid-cols-2 gap-4 items-end border-b pb-4 border-slate-100 relative">
            <Button 
              variant="ghost" 
              size="icon" 
              className="text-red-500 absolute top-0 right-0" 
              onClick={() => handleRemove(item.id)}
            >
              <Trash2 className="w-4 h-4" />
            </Button>
            <div className="space-y-2 md:col-span-2 pr-10">
              <Label>ชื่อโครงการ / กิจกรรม</Label>
              <Input
                value={item.name}
                onChange={(e) => handleChange(item.id, "name", e.target.value)}
                placeholder="เช่น กิจกรรมค่ายรักษ์ภาษาปลูกต้นกล้าแห่งความดีบูรณาการการเรียนรู้ท้องถิ่น"
              />
            </div>
            <div className="space-y-2">
              <Label>สถานะการดำเนินการ</Label>
              <Select value={item.status} onChange={(e) => handleChange(item.id, "status", e.target.value)}>
                <option value="ดำเนินการ">ดำเนินการ</option>
                <option value="ไม่ได้ดำเนินการ">ไม่ได้ดำเนินการ</option>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>ผลการประเมิน</Label>
              <Select value={item.objectiveStatus} onChange={(e) => handleChange(item.id, "objectiveStatus", e.target.value)}>
                <option value="บรรลุวัตถุประสงค์">บรรลุวัตถุประสงค์</option>
                <option value="ไม่บรรลุวัตถุประสงค์">ไม่บรรลุวัตถุประสงค์</option>
              </Select>
            </div>
          </div>
        ))}
        <Button variant="outline" onClick={handleAdd} className="w-full border-dashed">
          <Plus className="w-4 h-4 mr-2" /> เพิ่มโครงการ/กิจกรรม
        </Button>
      </CardContent>
    </Card>
  );
}
