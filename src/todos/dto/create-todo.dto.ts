import {
  IsNotEmpty,
  IsString,
  IsBoolean,
  IsOptional,
  MinLength,
} from 'class-validator';

export class CreateTodoDto {
  // 1. Validate nội dung công việc
  @IsString({ message: 'Nội dung công việc phải là dạng chuỗi ký tự (String)' })
  @IsNotEmpty({ message: 'Nội dung công việc không được để trống' })
  @MinLength(1, { message: 'Nội dung công việc phải có ít nhất 3 ký tự' }) // Thêm cái này để tránh user nhập "a", "b"
  text: string;

  // 2. Validate trạng thái (Optional - Có thể không gửi)
  @IsOptional() // Cho phép không gửi trường này (Database sẽ tự set default là false)
  @IsBoolean({ message: 'Trạng thái completed phải là true hoặc false' })
  completed?: boolean;
}
