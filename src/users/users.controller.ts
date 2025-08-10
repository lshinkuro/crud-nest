import { Controller,UseGuards,Request, Get, Post, Body , Param} from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UsersService } from './users.service';
import { AuthGuard } from '@nestjs/passport';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';


@Controller('users')
@UseGuards(JwtAuthGuard) 
export class UsersController {
    constructor(private readonly usersService: UsersService) {}

    @Get(':username')
    findByUsername(@Param('username') username: string) {
      return this.usersService.findByUsername(username);
    }

    @Get()
    findAll() {
      return this.usersService.findAll();
    }
   

}
