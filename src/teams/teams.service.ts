import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Team } from './schemas/team.schema';
import { CreateTeamDto } from './dto/create-team.dto';

@Injectable()
export class TeamsService {
  constructor(@InjectModel(Team.name) private teamModel: Model<Team>) {}

  create(dto: CreateTeamDto) {
    const team = new this.teamModel(dto);
    return team.save();
  }

  findAll() {
    return this.teamModel.find().exec();
  }

  findOne(id: string) {
    return this.teamModel.findById(id).exec();
  }
}
