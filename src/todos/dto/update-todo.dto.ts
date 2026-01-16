// src/todos/dto/update-todo.dto.ts
import { PartialType } from '@nestjs/mapped-types'; // Cần cài: npm i @nestjs/mapped-types
import { CreateTodoDto } from './create-todo.dto';

export class UpdateTodoDto extends PartialType(CreateTodoDto) {}
