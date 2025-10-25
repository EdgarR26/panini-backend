import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { TeamsModule } from './teams/teams.module';
import { PlayersModule } from './players/players.module';

@Module({
  imports: [
    MongooseModule.forRoot('mongodb+srv://ramirezedgar26:2606@paninidb.awlx8ck.mongodb.net/paninidb'),
    TeamsModule,
    PlayersModule,
  ],
})
export class AppModule {}
