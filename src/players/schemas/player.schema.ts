import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { Team } from '../../teams/schemas/team.schema';

@Schema()
export class Player extends Document {
  @Prop({ required: true })
  nombre: string;

  @Prop({ required: true })
  edad: number;

  @Prop({ type: Types.ObjectId, ref: 'Team', required: true })
  equipo: Team;

  @Prop()
  urlImagen: string;

  @Prop()
  dribling: number;

  @Prop()
  velocidad: number;

  @Prop()
  regate: number;
}

export const PlayerSchema = SchemaFactory.createForClass(Player);
