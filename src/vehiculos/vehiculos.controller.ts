import { Controller, Get, Post, Body } from '@nestjs/common';
import { VehiculosService } from './vehiculos.service';
import { CreateVehiculoDto } from './dto/create-vehiculo.dto';

@Controller('vehiculos')
export class VehiculosController {
  constructor(private readonly service: VehiculosService) {}

  @Get('tipos')
  getTiposVehiculo() {
    return this.service.getTiposVehiculo();
  }

  @Post('registrar')
registrarVehiculo(@Body() dto: CreateVehiculoDto) {
  return this.service.registrarIngreso(dto);
}

}
