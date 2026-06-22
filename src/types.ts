export interface StatCard {
  id: string;
  label: string;
  value: string;
  subtext: string;
  iconName: string;
}

export interface TrustCard {
  id: string;
  title: string;
  highlight: string;
  description: string;
  iconName: string;
  bgGradient: string;
}

export interface Course {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  tagline: string;
  duration: string;
  suitability: string;
  features: string[];
  subjects: {
    name: string;
    topics: string[];
  }[];
  accentColor: string;
}

export interface Achievement {
  id: string;
  label: string;
  value: number;
  suffix: string;
  iconName: string;
  subtext: string;
}

export interface Testimonial {
  id: string;
  studentName: string;
  batchName: string;
  rating: number;
  snippet: string;
  testimonialText: string;
  avatarSeed: string; // reference for generating reliable avatars
  verified: boolean;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: 'Enrolment' | 'Academic' | 'General';
}

export interface LeadInquiry {
  id: string;
  fullName: string;
  mobileNumber: string;
  emailAddress?: string;
  targetYear: '2027' | '2028' | 'Crash Course';
  preferredSubject: 'Physics & Chemistry' | 'Physics Only' | 'Chemistry Only';
  currentClass: 'Class 11' | 'Class 12' | 'Dropper/Target';
  message?: string;
  createdAt: string;
  status: 'Pending' | 'Contacted' | 'Enrolled';
}
