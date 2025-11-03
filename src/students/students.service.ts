import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { CreateStudentDto } from './dto/create-student.dto';
import { UpdateStudentDto } from './dto/update-student.dto';

export interface Student {
  id: number;
  name: string;
  email: string;
  age: number;
  grade: string;
  major: string;
  enrollmentDate: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

@Injectable()
export class StudentsService {
  private students: Student[] = [];
  private idCounter = 1;

  private validateId(id: number): void {
    if (isNaN(id) || id <= 0) {
      throw new BadRequestException('Invalid student ID');
    }
  }

  // POST - Create a new student
  create(createStudentDto: CreateStudentDto): { message: string; data: Student } {
    const newStudent: Student = {
      id: this.idCounter++,
      ...createStudentDto,
      isActive: createStudentDto.isActive ?? true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    
    this.students.push(newStudent);
    return {
      message: 'Student created successfully',
      data: newStudent
    };
  }

  // GET - Find all students with optional filtering
  findAll(grade?: string, major?: string, isActive?: boolean): { message: string; data: Student[]; count: number } {
    let filteredStudents = this.students;

    if (grade) {
      filteredStudents = filteredStudents.filter(student => 
        student.grade.toLowerCase().includes(grade.toLowerCase())
      );
    }

    if (major) {
      filteredStudents = filteredStudents.filter(student => 
        student.major.toLowerCase().includes(major.toLowerCase())
      );
    }

    if (isActive !== undefined) {
      filteredStudents = filteredStudents.filter(student => 
        student.isActive === isActive
      );
    }

    return {
      message: 'Students retrieved successfully',
      data: filteredStudents,
      count: filteredStudents.length
    };
  }

  // GET - Find one student by ID
  findOne(id: number): { message: string; data: Student } {
    this.validateId(id);
    
    const student = this.students.find(s => s.id === id);
    if (!student) {
      throw new NotFoundException(`Student with ID ${id} not found`);
    }
    return {
      message: 'Student retrieved successfully',
      data: student
    };
  }

  // GET - Find students by email domain
  findByEmailDomain(domain: string): { message: string; data: Student[]; count: number } {
    const domainStudents = this.students.filter(student => 
      student.email.endsWith(`@${domain}`)
    );

    return {
      message: `Students with email domain ${domain} retrieved successfully`,
      data: domainStudents,
      count: domainStudents.length
    };
  }

  // GET - Search students by name
  searchByName(name: string): { message: string; data: Student[]; count: number } {
    const searchedStudents = this.students.filter(student =>
      student.name.toLowerCase().includes(name.toLowerCase())
    );

    return {
      message: `Students with name containing '${name}' retrieved successfully`,
      data: searchedStudents,
      count: searchedStudents.length
    };
  }

  // PUT - Full update of a student
  update(id: number, updateStudentDto: UpdateStudentDto): { message: string; data: Student } {
    this.validateId(id);
    
    const studentIndex = this.students.findIndex(s => s.id === id);
    
    if (studentIndex === -1) {
      throw new NotFoundException(`Student with ID ${id} not found`);
    }

    this.students[studentIndex] = {
      ...this.students[studentIndex],
      ...updateStudentDto,
      updatedAt: new Date().toISOString(),
    };

    return {
      message: 'Student updated successfully',
      data: this.students[studentIndex]
    };
  }

  // PATCH - Partial update of a student
  partialUpdate(id: number, updateStudentDto: UpdateStudentDto): { message: string; data: Student } {
    this.validateId(id);
    
    const studentIndex = this.students.findIndex(s => s.id === id);
    
    if (studentIndex === -1) {
      throw new NotFoundException(`Student with ID ${id} not found`);
    }

    const updatedStudent = {
      ...this.students[studentIndex],
      ...updateStudentDto,
      updatedAt: new Date().toISOString(),
    };

    this.students[studentIndex] = updatedStudent;
    
    return {
      message: 'Student partially updated successfully',
      data: updatedStudent
    };
  }

  // DELETE - Remove a student
  remove(id: number): { message: string; deletedStudent: Student } {
    this.validateId(id);
    
    const studentIndex = this.students.findIndex(s => s.id === id);
    
    if (studentIndex === -1) {
      throw new NotFoundException(`Student with ID ${id} not found`);
    }

    const deletedStudent = this.students.splice(studentIndex, 1)[0];
    
    return {
      message: `Student with ID ${id} deleted successfully`,
      deletedStudent
    };
  }

  // GET - Get students statistics
  getStatistics(): { message: string; statistics: any } {
    const totalStudents = this.students.length;
    const activeStudents = this.students.filter(s => s.isActive).length;
    const inactiveStudents = totalStudents - activeStudents;
    
    const majors = this.students.reduce((acc, student) => {
      acc[student.major] = (acc[student.major] || 0) + 1;
      return acc;
    }, {});

    const grades = this.students.reduce((acc, student) => {
      acc[student.grade] = (acc[student.grade] || 0) + 1;
      return acc;
    }, {});

    return {
      message: 'Statistics retrieved successfully',
      statistics: {
        totalStudents,
        activeStudents,
        inactiveStudents,
        majors,
        grades
      }
    };
  }
}