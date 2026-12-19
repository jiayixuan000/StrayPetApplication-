// 数据模型（与后端 JSON 对应）
export interface Animal {
  id: number;
  name: string;
  species: string;
  age: string;
  gender: string;
  furColor: string;
  personality: string;
  rescueLocation: string;
  vaccine: number;
  deworming: number;
  neutered: number;
  description: string;
  status: string;
  photos: string;
  publisherId: number;
  auditStatus: number;
}

export interface Announcement {
  id: number;
  title: string;
  content: string;
  image: string;
  type: string;
}

export interface Adoption {
  id: number;
  animalId: number;
  userId: number;
  dormitory: string;
  experience: string;
  promise: number;
  status: string;
  rejectReason: string;
}

export interface ReportItem {
  id: number;
  userId: number;
  species: string;
  location: string;
  description: string;
  image: string;
  status: string;
  volunteerId: number;
}

export interface Knowledge {
  id: number;
  title: string;
  category: string;
  content: string;
  videoUrl: string;
}

export interface Notice {
  id: number;
  title: string;
  content: string;
  type: string;
  isRead: number;
}

export interface UserInfo {
  id: number;
  username: string;
  nickname: string;
  phone: string;
  email: string;
  avatar: string;
  role: number;
  status: number;
}

export interface FollowUp {
  id: number;
  adoptionId: number;
  round: number;
  content: string;
  image: string;
}

// ===== 请求体接口（ArkTS 对象字面量须对应已声明接口）=====
export interface ReqLogin { username: string; password: string; }
export interface ReqRegister { username: string; password: string; nickname: string; }
export interface ReqFavorite { animalId: number; }
export interface ReqApply { animalId: number; dormitory: string; experience: string; promise: number; }
export interface ReqReportBody { species: string; location: string; description: string; image: string; }
export interface ReqAudit { audit: string; rejectReason?: string; }
export interface ReqAuditNum { audit: number; }
export interface ReqNum { status: number; }
export interface ReqAnimalStatus { status: string; }
export interface ReqFollowUp { round: number; content: string; image: string; }
export interface ReqProfile { nickname: string; phone: string; email: string; }
export interface ReqRole { role: number; }
export interface ReqAnimal { name: string; species: string; age: string; gender: string; furColor: string;
  personality: string; rescueLocation: string; vaccine: number; deworming: number; neutered: number;
  description: string; status: string; photos: string; }
export interface ReqAnnouncement { title: string; content: string; type: string; }