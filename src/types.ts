export interface Video {
  id: string;
  title: string;
  category: string;
  module: string;
  videoUrl: string;
  summary: string;
}

export type CategorySlug = 'institute' | 'faculty' | 'student';

export const CATEGORY_MAP: Record<CategorySlug, string> = {
  institute: 'Institute Portal Videos',
  faculty: 'Faculty Portal Videos',
  student: 'Student Portal Videos',
};

export const REVERSE_CATEGORY_MAP: Record<string, CategorySlug> = {
  'Institute Portal Videos': 'institute',
  'Faculty Portal Videos': 'faculty',
  'Student Portal Videos': 'student',
};
