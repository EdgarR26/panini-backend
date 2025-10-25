import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema()
export class Team extends Document {
  @Prop({ required: true })
  pais: string;

  @Prop({ required: true })
  confederacion: string;

  @Prop({ default: 0 })
  campeonatosMundiales: number;

  @Prop()
  escudoUrl: string;
}

export const TeamSchema = SchemaFactory.createForClass(Team);
