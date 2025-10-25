import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Player } from './schemas/player.schema';
import { CreatePlayerDto } from './dto/create-player.dto';

@Injectable()
export class PlayersService {
  constructor(@InjectModel(Player.name) private playerModel: Model<Player>) {}

  create(dto: CreatePlayerDto) {
    const player = new this.playerModel(dto);
    return player.save();
  }

  findAll() {
    return this.playerModel.find().populate('equipo').exec();
  }

  findByTeam(teamId: string) {
    return this.playerModel.find({ equipo: teamId }).populate('equipo').exec();
  }

  findOne(id: string) {
    return this.playerModel.findById(id).populate('equipo').exec();
  }
}
