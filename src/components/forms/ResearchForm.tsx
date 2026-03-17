import React from "react";
import { Research } from "@/types";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Select } from "@/components/ui/select";
import { Plus, Trash2 } from "lucide-react";

interface Props {
  data: Research[];
  onChange: (data: Research[]) => void;
}

export function ResearchForm({ data, onChange }: Props) {
  const handleAdd = () => {
    onChange([
      ...data,
      { id: Date.now().toString(), type: "วิจัยในชั้นเรียน", title: "", result: "", successRate: "" },
    ]);
  };

  const handleRemove = (id: string) => {
    onChange(data.filter((item) => item.id !== id));
  };

  const handleChange = (id: string, field: keyof Research, value: string) => {
    onChange(
      data.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>นวัตกรรมและงานวิจัย (Research & Best Practice)</CardTitle>
        <CardDescription>เพิ่มผลงานวิจัยและแนวปฏิบัติที่เป็นเลิศของคุณ</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {data.map((item, index) => (
          <div key={item.id} className="border-b pb-6 border-slate-100 relative space-y-4">
            <Button 
              variant="ghost" 
              size="icon" 
              className="text-red-500 absolute top-0 right-0 z-10" 
              onClick={() => handleRemove(item.id)}
            >
              <Trash2 className="w-4 h-4" />
            </Button>
            
            <div className="pr-10 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>ประเภท</Label>
                  <Select value={item.type} onChange={(e) => handleChange(item.id, "type", e.target.value)}>
                    <option value="วิจัยในชั้นเรียน">วิจัยในชั้นเรียน</option>
                    <option value="Best Practice">Best Practice</option>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>ร้อยละความสำเร็จ</Label>
                  <Input
                    value={item.successRate}
                    onChange={(e) => handleChange(item.id, "successRate", e.target.value)}
                    placeholder="เช่น 85%"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label>ชื่อเรื่อง</Label>
                <Textarea
                  value={item.title}
                  onChange={(e) => handleChange(item.id, "title", e.target.value)}
                  placeholder="เช่น การพัฒนาทักษะการอ่าน..."
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <Label>ผลการวิจัย</Label>
                <Textarea
                  value={item.result}
                  onChange={(e) => handleChange(item.id, "result", e.target.value)}
                  placeholder="เช่น นักเรียนมีทักษะดีขึ้น"
                  rows={6}
                />
              </div>
            </div>
          </div>
        ))}
        <Button variant="outline" onClick={handleAdd} className="w-full border-dashed">
          <Plus className="w-4 h-4 mr-2" /> เพิ่มงานวิจัย
        </Button>
      </CardContent>
    </Card>
  );
}
