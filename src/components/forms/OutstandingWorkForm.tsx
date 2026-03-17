import React from "react";
import { OutstandingWork } from "@/types";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Select } from "@/components/ui/select";
import { Plus, Trash2, Upload, X } from "lucide-react";

interface Props {
  data: OutstandingWork[];
  onChange: (data: OutstandingWork[]) => void;
}

export function OutstandingWorkForm({ data, onChange }: Props) {
  const handleAdd = (type: string) => {
    onChange([
      ...data,
      { id: Date.now().toString(), type, name: "", level: type === "การเป็นวิทยากร" ? "" : "เขตพื้นที่", images: [] },
    ]);
  };

  const handleRemove = (id: string) => {
    onChange(data.filter((item) => item.id !== id));
  };

  const handleChange = (id: string, field: keyof OutstandingWork, value: any) => {
    onChange(
      data.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );
  };

  const handleImageUpload = (id: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    const item = data.find((d) => d.id === id);
    if (!item) return;

    const currentImages = item.images || [];
    const remainingSlots = 2 - currentImages.length;
    
    if (remainingSlots <= 0) return;

    const filesToProcess = Array.from(files).slice(0, remainingSlots) as File[];
    
    filesToProcess.forEach((file) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const newImages = [...(data.find((d) => d.id === id)?.images || []), reader.result as string];
        handleChange(id, "images", newImages);
      };
      reader.readAsDataURL(file);
    });
  };

  const handleRemoveImage = (id: string, index: number) => {
    const item = data.find((d) => d.id === id);
    if (!item || !item.images) return;
    
    const newImages = [...item.images];
    newImages.splice(index, 1);
    handleChange(id, "images", newImages);
  };

  const renderSection = (title: string, type: string) => {
    const sectionData = data.filter((item) => item.type === type);
    
    return (
      <div className="space-y-4 border p-4 rounded-lg bg-slate-50">
        <div className="flex justify-between items-center">
          <h3 className="font-bold text-lg text-slate-800">{title}</h3>
          <Button variant="outline" size="sm" onClick={() => handleAdd(type)} className="bg-white">
            <Plus className="w-4 h-4 mr-2" /> เพิ่มรายการ
          </Button>
        </div>
        
        {sectionData.length === 0 && (
          <p className="text-sm text-slate-500 text-center py-4">ยังไม่มีข้อมูล กดปุ่มเพิ่มรายการ</p>
        )}

        {sectionData.map((item) => (
          <div key={item.id} className="bg-white p-4 rounded-md border border-slate-200 relative">
            <Button 
              variant="ghost" 
              size="icon" 
              className="text-red-500 absolute top-2 right-2 z-10 hover:bg-red-50" 
              onClick={() => handleRemove(item.id)}
            >
              <Trash2 className="w-4 h-4" />
            </Button>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-end mb-4 pr-10">
              <div className="space-y-2">
                <Label>{type === "การเป็นวิทยากร" ? "เรื่อง" : "ชื่อรางวัล / รายการ"}</Label>
                <Input
                  value={item.name}
                  onChange={(e) => handleChange(item.id, "name", e.target.value)}
                  placeholder={type === "การเป็นวิทยากร" ? "เช่น การจัดการเรียนรู้แบบ Active Learning" : "เช่น ครูดีเด่น"}
                />
              </div>
              <div className="space-y-2">
                <Label>{type === "การเป็นวิทยากร" ? "หน่วยงาน" : "ระดับ"}</Label>
                {type === "การเป็นวิทยากร" ? (
                  <Input
                    value={item.level}
                    onChange={(e) => handleChange(item.id, "level", e.target.value)}
                    placeholder="เช่น สพป.เลย เขต 1"
                  />
                ) : (
                  <Select value={item.level} onChange={(e) => handleChange(item.id, "level", e.target.value)}>
                    <option value="โรงเรียน">โรงเรียน</option>
                    <option value="เขตพื้นที่">เขตพื้นที่</option>
                    <option value="จังหวัด">จังหวัด</option>
                    <option value="ภาค">ภาค</option>
                    <option value="ชาติ">ชาติ</option>
                    <option value="นานาชาติ">นานาชาติ</option>
                  </Select>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <Label>ภาพประกอบผลงาน (สูงสุด 2 ภาพ)</Label>
              <div className="flex flex-wrap gap-4">
                {(item.images || []).map((img, index) => (
                  <div key={index} className="relative w-32 h-32 border rounded-md overflow-hidden group">
                    <img src={img} alt={`Achievement ${index + 1}`} className="w-full h-full object-cover" />
                    <button
                      onClick={() => handleRemoveImage(item.id, index)}
                      className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}
                
                {(!item.images || item.images.length < 2) && (
                  <div className="relative w-32 h-32 border-2 border-dashed border-slate-300 rounded-md flex flex-col items-center justify-center text-slate-500 hover:bg-slate-50 transition-colors cursor-pointer">
                    <Upload className="w-6 h-6 mb-2" />
                    <span className="text-xs text-center px-2">อัปโหลดภาพ<br/>(เหลือ {2 - (item.images?.length || 0)})</span>
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={(e) => handleImageUpload(item.id, e)}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>รางวัลและผลงานในรอบปี (Outstanding Achievements)</CardTitle>
        <CardDescription>เพิ่มรางวัลที่ตนเองได้รับ รางวัลที่เกิดกับนักเรียน หรือการเป็นวิทยากร (แนบภาพได้ 1-2 ภาพต่อผลงาน)</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {renderSection("ผลงานที่ตนเองได้รับ", "รางวัลที่ตนเองได้รับ")}
        {renderSection("ผลงานที่นักเรียนได้รับ", "รางวัลที่เกิดนักเรียน")}
        {renderSection("การเป็นวิทยากร", "การเป็นวิทยากร")}
      </CardContent>
    </Card>
  );
}
