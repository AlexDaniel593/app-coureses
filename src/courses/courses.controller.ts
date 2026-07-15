import { Controller } from '@nestjs/common';
import { CoursesService } from './courses.service';
import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';
import { MessagePattern } from '@nestjs/microservices';
import { coursesMessagePatterns } from 'src/constants';

@Controller()
export class CoursesController {
  constructor(private readonly coursesService: CoursesService) {}

  @MessagePattern({ cmd: coursesMessagePatterns.CREATE_COURSE })
  create(createCourseDto: CreateCourseDto) {
    return this.coursesService.create(createCourseDto);
  }

  @MessagePattern({ cmd: coursesMessagePatterns.GET_ALL_COURSES })
  findAll() {
    return this.coursesService.findAll();
  }

  @MessagePattern({ cmd: coursesMessagePatterns.GET_ONE_COURSE })
  findOne(data: { id: string }) {
    return this.coursesService.findOne(data.id);
  }

  @MessagePattern({ cmd: coursesMessagePatterns.UPDATE_COURSE })
  update(data: { id: string } & UpdateCourseDto) {
    return this.coursesService.update(data.id, data);
  }

  @MessagePattern({ cmd: coursesMessagePatterns.REMOVE_COURSE })
  remove(data: { id: string }) {
    return this.coursesService.remove(data.id);
  }
}
