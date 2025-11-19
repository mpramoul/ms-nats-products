import { Injectable } from '@nestjs/common';
import { CreateWarehouseDto } from './dto/create-warehouse.dto';
import { UpdateWarehouseDto } from './dto/update-warehouse.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Warehouse } from './entities/warehouse.entity';
import { Repository } from 'typeorm';
import { RpcException } from '@nestjs/microservices';

@Injectable()
export class WarehousesService {
  constructor(@InjectRepository(Warehouse) private readonly warehouseRepository: Repository<Warehouse>) {}

  async create(createWarehouseDto: CreateWarehouseDto) {
    const warehouse = await this.warehouseRepository.findOne({where: {name:createWarehouseDto.name}});
    if(warehouse) {
      throw new RpcException({
        statusCode: 500,
        message: 'Warehouse already exist',
        errors: [],
      });
    }
    const newWarehouse = await this.warehouseRepository.save(createWarehouseDto);
    return {
      message: 'Warehouse successfully created',
      warehouse: {
        id: newWarehouse.id,
        name: newWarehouse.name,
        state: newWarehouse.state,
      },
      };
  }

  findAll() {
    return `This action returns all warehouses`;
  }

  findOne(id: number) {
    return `This action returns a #${id} warehouse`;
  }

  update(id: number, updateWarehouseDto: UpdateWarehouseDto) {
    return `This action updates a #${id} warehouse`;
  }

  remove(id: number) {
    return `This action removes a #${id} warehouse`;
  }
}
