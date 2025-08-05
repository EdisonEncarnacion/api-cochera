import { Injectable } from '@nestjs/common';
import * as sql from 'mssql';
import { sqlConfig } from '../database/sqlserver.config';
import { CreateVehiculoDto } from './dto/create-vehiculo.dto';

@Injectable()
export class VehiculosService {
  async getTiposVehiculo() {
    try {
      const pool = await sql.connect(sqlConfig);
      console.log('✅ Conexión exitosa a SQL Server');
      const result = await pool.request().query(`
        SELECT 
          Id_vehiculo AS id,
          vehiculo,
          Libre,
          Techo,
          Adicional_Libre,
          Adicional_Techo,
          ADICIONAL
        FROM cli_tipo_vehiculo
      `);
      return result.recordset;
    } catch (error) {
      console.error('❌ Error conectando a SQL Server:', error);
      throw error;
    }
  }
  async registrarIngreso(dto: CreateVehiculoDto) {
    const pool = await sql.connect(sqlConfig);
    const result = await pool.request()
    .input('nro_placa', sql.VarChar, dto.nro_placa)
    .input('tip_vehiculo', sql.Int, dto.tip_vehiculo)    
      .execute('SP_REGISTRAR_ING_VEHICULO');
    return result.recordset[0];
  }
}
