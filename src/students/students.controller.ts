import { 
  Controller, 
  Get, 
  Post, 
  Put, 
  Patch, 
  Delete, 
  Body, 
  Param, 
  Query,
  HttpCode,
  HttpStatus
} from '@nestjs/common';
import { StudentsService } from './students.service';
import { CreateStudentDto } from './dto/create-student.dto';
import { UpdateStudentDto } from './dto/update-student.dto';

@Controller('students')
export class StudentsController {
  constructor(private readonly studentsService: StudentsService) {}

  // POST - Create a new student
  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() createStudentDto: CreateStudentDto) {
    return this.studentsService.create(createStudentDto);
  }

  // GET - Get all students with optional query parameters
  @Get()
  findAll(
    @Query('grade') grade?: string,
    @Query('major') major?: string,
    @Query('isActive') isActive?: string
  ) {
    const isActiveBool = isActive ? isActive.toLowerCase() === 'true' : undefined;
    return this.studentsService.findAll(grade, major, isActiveBool);
  }

  // GET - Get students by email domain
  @Get('email-domain')
  findByEmailDomain(@Query('domain') domain: string) {
    return this.studentsService.findByEmailDomain(domain);
  }

  // GET - Search students by name
  @Get('search')
  searchByName(@Query('name') name: string) {
    return this.studentsService.searchByName(name);
  }

  // GET - Get students statistics
  @Get('statistics')
  getStatistics() {
    return this.studentsService.getStatistics();
  }

  // GET - Get a specific student by ID
  @Get(':id')
  findOne(@Param('id') id: string) {
    const studentId = parseInt(id, 10);
    return this.studentsService.findOne(studentId);
  }

  // PUT - Full update of a student
  @Put(':id')
  update(
    @Param('id') id: string,
    @Body() updateStudentDto: UpdateStudentDto
  ) {
    const studentId = parseInt(id, 10);
    return this.studentsService.update(studentId, updateStudentDto);
  }

  // PATCH - Partial update of a student
  @Patch(':id')
  partialUpdate(
    @Param('id') id: string,
    @Body() updateStudentDto: UpdateStudentDto
  ) {
    const studentId = parseInt(id, 10);
    return this.studentsService.partialUpdate(studentId, updateStudentDto);
  }

  // DELETE - Remove a student
  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  remove(@Param('id') id: string) {
    const studentId = parseInt(id, 10);
    return this.studentsService.remove(studentId);
  }
}