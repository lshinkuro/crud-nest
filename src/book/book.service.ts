import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Book } from 'src/book/book.entity';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';


@Injectable()
export class BookService {
  constructor(
    @InjectRepository(Book)
    private bookRepo: Repository<Book>,
  ) {}

  async create(createBookDto: CreateBookDto) {
    const { title, description } = createBookDto;

    const existingBook = await this.bookRepo.findOne({
        where: { title, description },
    });

    if (existingBook) {
        throw new BadRequestException(
            'A book with the same title and description already exists.',
        );
    }

    const book = this.bookRepo.create(createBookDto);
    return this.bookRepo.save(book);
  }

  findAll() {
    return this.bookRepo.find();
  }

  findOne(id: number) {
    return this.bookRepo.findOneBy({ id });
  }

  update(id: number, dto: UpdateBookDto) {
    return this.bookRepo.update(id, dto);
  }

  remove(id: number) {
    return this.bookRepo.delete(id);
  }
}

