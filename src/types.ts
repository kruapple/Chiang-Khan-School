export type TeacherProfile = {
  fullName: string;
  department: string;
  position: string;
  age: string;
  experience: string;
  degree: string;
  major: string;
  developmentHours: string;
  schoolSpecialDuties: string[];
  departmentSpecialDuties: string[];
  profileImage: string;
  academicYear?: string;
  academicYear1?: string;
  academicYear2?: string;
  targetPercentage?: string;
};

export type TeachingLoad = {
  id: string;
  semester: string;
  academicYear?: string;
  subjectCode: string;
  subjectName: string;
  gradeLevel: string[];
  hoursPerWeek: string;
};

export type Research = {
  id: string;
  type: string;
  title: string;
  result: string;
  successRate: string;
};

export type TeachingMethod = {
  id: string;
  methods: string[];
  media: string[];
  resources: string[];
};

export type Achievement = {
  id: string;
  teachingLoadId: string;
  roomName: string;
  semester: string;
  academicYear: string;
  subjectCode: string;
  subjectName: string;
  totalStudents: string;
  grade4: string;
  grade3_5: string;
  grade3: string;
  grade2_5: string;
  grade2: string;
  grade1_5: string;
  grade1: string;
  grade0: string;
  gradeR: string;
  gradeMS: string;
  gradeKS: string;
  gradeP: string;
  gradeMP: string;
};

export type OutstandingWork = {
  id: string;
  type: string;
  name: string;
  level: string;
  images?: string[];
};

export type Project = {
  id: string;
  name: string;
  status: string;
  objectiveStatus: string;
};

export type Photo = {
  id: string;
  department: string;
  description: string;
  images: string[];
};

export type AppData = {
  profile: TeacherProfile;
  teachingLoads: TeachingLoad[];
  researches: Research[];
  teachingMethods: TeachingMethod[];
  achievements: Achievement[];
  outstandingWorks: OutstandingWork[];
  projects: Project[];
  photos: Photo[];
};
