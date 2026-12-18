import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import * as bcrypt from 'bcryptjs';
import { User, UserDocument, UserRole } from './schemas/user.schema';
import { LoginDto, RegisterDto } from './dto/auth.dto';
@Injectable()
export class AuthService {
  constructor(
    @InjectModel(User.name) private userModel: Model<UserDocument>,
    private jwtService: JwtService,
    private configService: ConfigService,
  ) {}
  async register(dto: RegisterDto) {
    const email = dto.email.toLowerCase().trim();
    const existing = await this.userModel.findOne({ email });
    if (existing) {
      throw new ConflictException('Ye email pehle se registered hai');
    }
    const passwordHash = await bcrypt.hash(dto.password, 10);
    const totalUsers = await this.userModel.countDocuments();
    const adminEmail = (
      this.configService.get<string>('ADMIN_EMAIL') || ''
    ).toLowerCase();
    const role =
      totalUsers === 0 || (adminEmail && email === adminEmail)
        ? UserRole.ADMIN
        : UserRole.USER;
    const user = await this.userModel.create({
      name: dto.name.trim(),
      email,
      passwordHash,
      role,
    });
    const accessToken = await this.jwtService.signAsync({
      sub: String(user._id),
      email: user.email,
      role: user.role,
    });
    return {
      accessToken,
      user: {
        userId: String(user._id),
        name: user.name,
        email: user.email,
        role: user.role,
      },
    };
  }
  async login(dto: LoginDto) {
    const email = dto.email.toLowerCase().trim();
    const user = await this.userModel.findOne({ email });
    if (!user) {
      throw new UnauthorizedException('Email ya password galat hai');
    }
    const isMatch = await bcrypt.compare(dto.password, user.passwordHash);
    if (!isMatch) {
      throw new UnauthorizedException('Email ya password galat hai');
    }
    const accessToken = await this.jwtService.signAsync({
      sub: String(user._id),
      email: user.email,
      role: user.role,
    });
    return {
      accessToken,
      user: {
        userId: String(user._id),
        name: user.name,
        email: user.email,
        role: user.role,
      },
    };
  }
}