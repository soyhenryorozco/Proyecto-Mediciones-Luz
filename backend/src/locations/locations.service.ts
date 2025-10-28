import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Location } from './entities/location.entity';
import { CreateLocationDto } from './dto/create-location.dto';
import { UpdateLocationDto } from './dto/update-location.dto';

@Injectable()
export class LocationsService {
  constructor(
    @InjectRepository(Location)
    private locationsRepository: Repository<Location>,
  ) {}

  async create(createLocationDto: CreateLocationDto): Promise<Location> {
    const location = this.locationsRepository.create(createLocationDto);
    return await this.locationsRepository.save(location);
  }

  async findAll(userId?: string): Promise<Location[]> {
    console.log('📍 LocationsService.findAll called with userId:', userId);
    
    if (userId) {
      // Usuario normal: solo sus ubicaciones
      console.log('👤 Filtering locations for user:', userId);
      const locations = await this.locationsRepository.find({
        where: { userId },
        relations: ['user'],
        order: { createdAt: 'DESC' },
      });
      console.log('📍 Found locations for user:', locations.length);
      return locations;
    } else {
      // Admin: todas las ubicaciones
      console.log('👑 Admin access - returning all locations');
      const locations = await this.locationsRepository.find({
        relations: ['user'],
        order: { createdAt: 'DESC' },
      });
      console.log('📍 Found all locations:', locations.length);
      return locations;
    }
  }

  async findOne(id: string): Promise<Location> {
    const location = await this.locationsRepository.findOne({
      where: { id },
      relations: ['user', 'consumptions'],
    });

    if (!location) {
      throw new NotFoundException('Ubicación no encontrada');
    }

    return location;
  }

  async findByUser(userId: string): Promise<Location[]> {
    return await this.locationsRepository.find({
      where: { userId },
      order: { createdAt: 'DESC' },
    });
  }

  async update(id: string, updateLocationDto: UpdateLocationDto): Promise<Location> {
    const location = await this.findOne(id);
    Object.assign(location, updateLocationDto);
    return await this.locationsRepository.save(location);
  }

  async remove(id: string): Promise<void> {
    const location = await this.findOne(id);
    await this.locationsRepository.remove(location);
  }

  async toggleActive(id: string): Promise<Location> {
    const location = await this.findOne(id);
    location.isActive = !location.isActive;
    return await this.locationsRepository.save(location);
  }
}


