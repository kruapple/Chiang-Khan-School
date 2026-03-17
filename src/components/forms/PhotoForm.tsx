import React from "react";
import { Photo } from "@/types";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Select } from "@/components/ui/select";
import { Plus, Trash2, Upload, ExternalLink } from "lucide-react";

interface Props {
  data: Photo[];
  onChange: (data: Photo[]) => void;
}

const DRIVE_LINKS = [
  { name: "ภาษาไทย", url: "https://drive.google.com/drive/folders/118oSPvvg7lNhOBWoxTTow2j7XzZcXV5m", color: "bg-red-50 text-red-700 border-red-200 hover:bg-red-100" },
  { name: "คณิตศาสตร์", url: "https://drive.google.com/drive/folders/1JRH7H94d6A_97TV5w0E-4VS99336USDj", color: "bg-orange-50 text-orange-700 border-orange-200 hover:bg-orange-100" },
  { name: "วิทยาศาสตร์และเทคโนโลยี", url: "https://drive.google.com/drive/folders/1ODos_UxTAvk67qtn9BPN3McTdtw5XNBV", color: "bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-100" },
  { name: "ภาษาต่างประเทศ", url: "https://drive.google.com/drive/folders/1g2065A7lWjBDwluMlVQJBeFs0mjFrnQl", color: "bg-green-50 text-green-700 border-green-200 hover:bg-green-100" },
  { name: "สังคมศึกษา ศาสนา และวัฒนธรรม", url: "https://drive.google.com/drive/folders/1TK10K-yf2XxZwmo1P2bwALNnbkDstZdV", color: "bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100" },
  { name: "ศิลปะ", url: "https://drive.google.com/drive/folders/1XNaOUzUd4SQ8yCbkY99Gm9EaSLbuBWYL", color: "bg-teal-50 text-teal-700 border-teal-200 hover:bg-teal-100" },
  { name: "สุขศึกษาและพลศึกษา", url: "https://drive.google.com/drive/folders/1RwjMXQLiZm7AIMeh7RVQ2hPuo4JIc8PU", color: "bg-cyan-50 text-cyan-700 border-cyan-200 hover:bg-cyan-100" },
  { name: "การงานอาชีพ", url: "https://drive.google.com/drive/folders/1tcco1es9z3bxricw34EecV9Fy8CqyJOc", color: "bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100" },
  { name: "แนะแนว", url: "https://drive.google.com/drive/folders/1TVJHUvXfG60rTrBu7w8ubrc-6TKkzTHK", color: "bg-indigo-50 text-indigo-700 border-indigo-200 hover:bg-indigo-100" },
];

export function PhotoForm({ data, onChange }: Props) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>ภาคผนวกและภาพถ่าย (Photos & Appendix)</CardTitle>
        <CardDescription>อัปโหลดข้อมูลผ่าน Google Drive ตามกลุ่มสาระฯ</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="bg-blue-50 p-4 rounded-lg border border-blue-100 mb-6">
          <h3 className="text-sm font-semibold text-blue-800 mb-3">ส่งไฟล์ภาคผนวกผ่าน Google Drive</h3>
          <div className="flex flex-wrap gap-2">
            {DRIVE_LINKS.map((link) => (
              <Button 
                key={link.name} 
                variant="outline" 
                size="sm" 
                className={link.color}
                onClick={() => window.open(link.url, '_blank')}
              >
                {link.name} <ExternalLink className="w-3 h-3 ml-1" />
              </Button>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
