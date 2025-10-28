import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { LocationsModule } from './locations/locations.module';
import { ConsumptionModule } from './consumption/consumption.module';
import { ExpensesModule } from './expenses/expenses.module';
import { MqttModule } from './mqtt/mqtt.module';
import { DatabaseConfig } from './database/database.config';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    TypeOrmModule.forRootAsync({
      useClass: DatabaseConfig,
    }),
    AuthModule,
    UsersModule,
    LocationsModule,
    ConsumptionModule,
    ExpensesModule,
    MqttModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}


