import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { NestExpressApplication } from '@nestjs/platform-express';
import cookieParser from 'cookie-parser';
import express from 'express';
import { AppModule } from './app.module';
import { resolveStoragePath } from './common/storage-path.util';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  const config = app.get(ConfigService);
  const hlsRoot = resolveStoragePath(config.get<string>('STORAGE_HLS_ROOT'));
  if (hlsRoot) {
    app.use('/storage/hls', express.static(hlsRoot));
  }
  app.setGlobalPrefix('api');

  const rawOrigins = process.env.CORS_ORIGINS;
  const origins = rawOrigins
    ? rawOrigins
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean)
    : ['http://127.0.0.1:5173', 'http://localhost:5173'];

  app.enableCors({
    origin: origins,
    credentials: true,
  });

  app.use(cookieParser());
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
