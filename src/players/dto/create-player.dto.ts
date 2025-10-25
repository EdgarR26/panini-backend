import { IsString, IsInt, IsMongoId, Min, IsOptional } from 'class-validator';

export class CreatePlayerDto {
  @IsString()
  nombre: string;

  @IsInt()
  @Min(16)
  edad: number;

  @IsMongoId()
  equipo: string;

  @IsOptional()
  @IsString()
  urlImagen?: string;

  @IsOptional()
  @IsInt()
  dribling?: number;

  @IsOptional()
  @IsInt()
  velocidad?: number;

  @IsOptional()
  @IsInt()
  regate?: number;
}
