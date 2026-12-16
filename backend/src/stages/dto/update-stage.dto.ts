import { PartialType } from '@nestjs/mapped-types';
import { CreateStageDto } from './create-stage.dto';

// Pour PATCH : memes champs que la creation, mais tous optionnels
export class UpdateStageDto extends PartialType(CreateStageDto) {}
