import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy, Profile } from 'passport-github2';
import { ConfigService } from '@nestjs/config';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User } from '../database/schemas/user.schema';

@Injectable()
export class GithubStrategy extends PassportStrategy(Strategy, 'github') {
  constructor(
    private configService: ConfigService,
    @InjectModel(User.name) private userModel: Model<User>,
  ) {
    super({
      clientID: configService.get<string>('GITHUB_CLIENT_ID')!,
      clientSecret: configService.get<string>('GITHUB_CLIENT_SECRET')!,
      callbackURL: configService.get<string>('GITHUB_CALLBACK_URL')!,
      scope: ['user:email', 'repo'],
    });
  }

  async validate(accessToken: string, refreshToken: string, profile: Profile) {
    const { id, username, displayName, emails, photos } = profile;
    
    let user = await this.userModel.findOne({ githubId: id });
    
    const userData = {
      githubId: id,
      username,
      displayName,
      email: emails?.[0]?.value,
      avatarUrl: photos?.[0]?.value,
      accessToken,
    };

    if (user) {
      user = await this.userModel.findByIdAndUpdate(user._id, userData, { new: true });
    } else {
      user = await this.userModel.create(userData);
    }

    return user;
  }
}
