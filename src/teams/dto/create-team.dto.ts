import { IsString, IsOptional, IsInt, Min } from 'class-validator';

export class CreateTeamDto {
  @IsString()
  pais: string;

  @IsString()
  confederacion: string;

  @IsInt()
  @Min(0)
  campeonatosMundiales: number;

  @IsOptional()
  @IsString()
  escudoUrl?: string;
}
