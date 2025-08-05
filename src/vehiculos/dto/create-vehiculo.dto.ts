import { IsNotEmpty, IsString, IsInt } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateVehiculoDto {
  @IsNotEmpty()
  @IsString()
  nro_placa: string;

  @IsNotEmpty()
  @Type(() => Number)
  @IsInt()
  tip_vehiculo: number;
}

