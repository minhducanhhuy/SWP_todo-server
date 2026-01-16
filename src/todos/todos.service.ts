// src/todos/todos.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateTodoDto } from './dto/create-todo.dto';
import { UpdateTodoDto } from './dto/update-todo.dto';
import { PrismaService } from 'prisma/prisma.service';

@Injectable()
export class TodosService {
  constructor(private prisma: PrismaService) {}

  // 1. CREATE (Có Transaction)
  async create(createTodoDto: CreateTodoDto) {
    return await this.prisma.$transaction(async (tx) => {
      // Ví dụ: Bạn có thể thêm logic kiểm tra phức tạp ở đây trước khi tạo
      const newTodo = await tx.todo.create({
        data: {
          text: createTodoDto.text,
          completed: createTodoDto.completed, // Nếu DTO có field này
        },
      });

      return {
        data: newTodo,
        message: 'Tạo thành công',
      };
    });
  }

  // 2. READ ALL
  async findAll() {
    return this.prisma.todo.findMany({
      orderBy: { createdAt: 'desc' }, // Sắp xếp mới nhất lên đầu
    });
  }

  // 3. READ ONE
  async findOne(id: string) {
    const todo = await this.prisma.todo.findUnique({
      where: { id },
    });
    if (!todo) throw new NotFoundException(`Không tìm thấy Todo có ID: ${id}`);
    return todo;
  }

  // 4. UPDATE (Có Transaction)
  async update(id: string, updateTodoDto: UpdateTodoDto) {
    return await this.prisma.$transaction(async (tx) => {
      // Kiểm tra tồn tại trước (Logic nghiệp vụ)
      const exists = await tx.todo.findUnique({ where: { id } });
      if (!exists)
        throw new NotFoundException(`Không tìm thấy Todo để cập nhật`);

      const newData = await tx.todo.update({
        where: { id },
        data: updateTodoDto,
      });
      return {
        data: newData,
        message: 'Đã cập nhật thành công',
      };
    });
  }

  // 5. DELETE (Có Transaction)
  async remove(id: string) {
    return await this.prisma.$transaction(async (tx) => {
      // Kiểm tra tồn tại
      const exists = await tx.todo.findUnique({ where: { id } });
      if (!exists)
        throw new NotFoundException(`Không thể xóa vì ID ${id} không tồn tại`);
      await tx.todo.delete({
        where: { id },
      });
      return {
        message: 'Đã xóa thành công',
      };
    });
  }
}
