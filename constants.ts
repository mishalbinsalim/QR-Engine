
export const CLASSES = ['6', '7', '8', '9-10', 'HSC'];

export const SUBJECTS: { [key: string]: string[] } = {
  '6': ['Bangla', 'English', 'Science', 'BGS', 'Math', 'ICT'],
  '7': ['Bangla', 'English', 'Science', 'BGS', 'Math', 'ICT'],
  '8': ['Bangla', 'English', 'Science', 'BGS', 'Math', 'ICT'],
  '9-10': ['Bangla 1st', 'Bangla 2nd', 'English 1st', 'English 2nd', 'Physics', 'Chemistry', 'Biology', 'General Math', 'Higher Math', 'ICT'],
  'HSC': ['Bangla 1st', 'Bangla 2nd', 'English 1st', 'English 2nd', 'Physics 1st', 'Physics 2nd', 'Chemistry 1st', 'Chemistry 2nd', 'Botany', 'Zoology', 'Finance', 'Accounting', 'Geography', 'Economics'],
};

export const CHAPTERS = Array.from({ length: 25 }, (_, i) => i + 1);

export const SUBJECT_CODES: { [key: string]: { [key: string]: string } } = {
  '6': { 'Bangla': 'BN', 'English': 'EN', 'Science': 'SC', 'BGS': 'BG', 'Math': 'MT', 'ICT': 'IT' },
  '7': { 'Bangla': 'BN', 'English': 'EN', 'Science': 'SC', 'BGS': 'BG', 'Math': 'MT', 'ICT': 'IT' },
  '8': { 'Bangla': 'BN', 'English': 'EN', 'Science': 'SC', 'BGS': 'BG', 'Math': 'MT', 'ICT': 'IT' },
  '9-10': { 'Bangla 1st': 'B1', 'Bangla 2nd': 'B2', 'English 1st': 'E1', 'English 2nd': 'E2', 'Physics': 'PH', 'Chemistry': 'CH', 'Biology': 'BI', 'General Math': 'GM', 'Higher Math': 'HM', 'ICT': 'IT' },
  'HSC': { 'Bangla 1st': 'B1', 'Bangla 2nd': 'B2', 'English 1st': 'E1', 'English 2nd': 'E2', 'Physics 1st': 'P1', 'Physics 2nd': 'P2', 'Chemistry 1st': 'C1', 'Chemistry 2nd': 'C2', 'Botany': 'BO', 'Zoology': 'ZO', 'Finance': 'FN', 'Accounting': 'AC', 'Geography': 'GE', 'Economics': 'EC' },
};
