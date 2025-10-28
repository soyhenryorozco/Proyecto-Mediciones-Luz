import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ExpensesService } from './expenses.service';
import { ExpensesController } from './expenses.controller';
import { Expense } from './entities/expense.entity';
import { Tariff } from './entities/tariff.entity';
import { TariffService } from './tariff.service';
import { TariffController } from './tariff.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Expense, Tariff])],
  controllers: [ExpensesController, TariffController],
  providers: [ExpensesService, TariffService],
  exports: [ExpensesService, TariffService],
})
export class ExpensesModule {}


