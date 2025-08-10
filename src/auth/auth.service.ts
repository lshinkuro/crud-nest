import { Injectable, BadRequestException, UnauthorizedException } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { User } from '../users/user.entity';

interface JwtPayload {
    username: string;
    sub: number;
}

@Injectable()
export class AuthService {
    constructor(
        private usersService: UsersService,
        private jwtService: JwtService,
    ) {}
    
    async register(username: string, password: string): Promise<{ message: string; userId: number }> {
        const existingUser = await this.usersService.findByUsername(username);
        if (existingUser) {
            throw new BadRequestException('Username already exists');
        }
        const user = await this.usersService.create(username, password);
        return { message: 'User created', userId: user.id };
    }

    async validateUser(username: string, password: string): Promise<Omit<User, 'password'>> {
        const user = await this.usersService.findByUsername(username);
        if (!user) {
            throw new UnauthorizedException('Invalid credentials');
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            throw new UnauthorizedException('Invalid credentials');
        }

        const { password: _, ...result } = user;
        return result;
    }

    async login(user: Omit<User, 'password'>): Promise<{ access_token: string }> {
        const payload: JwtPayload = { username: user.username, sub: user.id };
        return {
            access_token: this.jwtService.sign(payload),
        };
    }
}