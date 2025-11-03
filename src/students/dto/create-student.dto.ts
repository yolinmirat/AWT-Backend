export class CreateStudentDto {
  name: string;
  email: string;
  age: number;
  grade: string;
  major: string;
  enrollmentDate: string;
  isActive?: boolean;
}