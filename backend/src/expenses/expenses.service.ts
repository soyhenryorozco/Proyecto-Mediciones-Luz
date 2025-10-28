import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Between } from 'typeorm';
import { Expense } from './entities/expense.entity';
import { CreateExpenseDto } from './dto/create-expense.dto';
import { UpdateExpenseDto } from './dto/update-expense.dto';

@Injectable()
export class ExpensesService {
  constructor(
    @InjectRepository(Expense)
    private expensesRepository: Repository<Expense>,
  ) {}

  async create(createExpenseDto: CreateExpenseDto): Promise<Expense> {
    const expense = this.expensesRepository.create({
      ...createExpenseDto,
      periodStart: new Date(createExpenseDto.periodStart),
      periodEnd: new Date(createExpenseDto.periodEnd),
    });
    return await this.expensesRepository.save(expense);
  }

  async findAll(locationId?: string, status?: string, userId?: string): Promise<Expense[]> {
    console.log('💰 ExpensesService.findAll called with:', { locationId, status, userId });
    
    const queryBuilder = this.expensesRepository.createQueryBuilder('expense')
      .leftJoinAndSelect('expense.location', 'location');

    if (locationId) {
      queryBuilder.andWhere('expense.locationId = :locationId', { locationId });
    }

    if (status) {
      queryBuilder.andWhere('expense.status = :status', { status });
    }

    // Si se proporciona userId, filtrar por ubicaciones del usuario
    if (userId) {
      console.log('👤 Filtering expenses for user:', userId);
      queryBuilder.andWhere('location.userId = :userId', { userId });
    }

    const expenses = await queryBuilder
      .orderBy('expense.periodEnd', 'DESC')
      .getMany();

    console.log('💰 Found expenses:', expenses.length);
    return expenses;
  }

  async findOne(id: string): Promise<Expense> {
    const expense = await this.expensesRepository.findOne({
      where: { id },
      relations: ['location'],
    });

    if (!expense) {
      throw new NotFoundException('Gasto no encontrado');
    }

    return expense;
  }

  async getLocationById(locationId: string) {
    // Usar query builder para obtener la ubicación con el userId
    return await this.expensesRepository
      .createQueryBuilder('expense')
      .leftJoinAndSelect('expense.location', 'location')
      .where('expense.locationId = :locationId', { locationId })
      .select(['location.id', 'location.userId'])
      .getOne()
      .then(result => result?.location);
  }

  async findByLocation(locationId: string): Promise<Expense[]> {
    return await this.expensesRepository.find({
      where: { locationId },
      order: { periodEnd: 'DESC' },
    });
  }

  async getTotalByLocation(locationId: string): Promise<number> {
    const result = await this.expensesRepository
      .createQueryBuilder('expense')
      .select('SUM(expense.finalAmount)', 'total')
      .where('expense.locationId = :locationId', { locationId })
      .getRawOne();

    return parseFloat(result.total) || 0;
  }

  async getMonthlyStats(locationId: string, year: number) {
    const startDate = new Date(year, 0, 1);
    const endDate = new Date(year, 11, 31);

    const expenses = await this.expensesRepository.find({
      where: {
        locationId,
        periodEnd: Between(startDate, endDate),
      },
      order: { periodEnd: 'ASC' },
    });

    const monthlyData = Array(12).fill(0);
    expenses.forEach((expense) => {
      const month = new Date(expense.periodEnd).getMonth();
      monthlyData[month] += parseFloat(expense.finalAmount.toString());
    });

    return {
      year,
      monthlyData: monthlyData.map((val) => parseFloat(val.toFixed(2))),
      total: parseFloat(monthlyData.reduce((sum, val) => sum + val, 0).toFixed(2)),
      expenses,
    };
  }

  async update(id: string, updateExpenseDto: UpdateExpenseDto): Promise<Expense> {
    const expense = await this.findOne(id);

    if (updateExpenseDto.periodStart) {
      updateExpenseDto.periodStart = new Date(updateExpenseDto.periodStart) as any;
    }

    if (updateExpenseDto.periodEnd) {
      updateExpenseDto.periodEnd = new Date(updateExpenseDto.periodEnd) as any;
    }

    Object.assign(expense, updateExpenseDto);
    return await this.expensesRepository.save(expense);
  }

  async updateStatus(id: string, status: string): Promise<Expense> {
    const expense = await this.findOne(id);
    expense.status = status;
    return await this.expensesRepository.save(expense);
  }

  async remove(id: string): Promise<void> {
    const expense = await this.findOne(id);
    await this.expensesRepository.remove(expense);
  }
}


