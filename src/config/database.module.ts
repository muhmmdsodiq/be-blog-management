import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => {
        const dbHost = configService.get<string>('DB_HOST');
        const dbPort = configService.get<string>('DB_PORT');
        const dbUser = configService.get<string>('DB_USERNAME');
        const dbPass = configService.get<string>('DB_PASSWORD');
        const dbName = configService.get<string>('DB_DATABASE');

        console.log('=======================');
        console.log('📌 Database Debug Info');
        console.log('DB_HOST:', dbHost);
        console.log('DB_PORT:', dbPort);
        console.log('DB_USERNAME:', dbUser);
        console.log('DB_PASSWORD:', dbPass);
        console.log('DB_DATABASE:', dbName);
        console.log('=======================');

        return {
          type: 'postgres',
          host: dbHost ?? 'localhost',
          port: parseInt(dbPort ?? '5432', 10),
          username: dbUser ?? 'postgres',
          password: dbPass ?? '',
          database: dbName ?? '',
          autoLoadEntities: true,
          synchronize: true,
        };
      },
    }),
  ],
  exports: [TypeOrmModule],
})
export class DatabaseModule {}
