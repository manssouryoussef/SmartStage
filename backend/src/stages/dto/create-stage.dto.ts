import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

// DTO = forme attendue du corps de la requete POST /stages
export class CreateStageDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(150)
  titre: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  entreprise: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  ville: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  domaine: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  duree: string;

  @IsString()
  @IsNotEmpty()
  description: string;
}
