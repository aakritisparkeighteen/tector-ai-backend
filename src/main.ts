import { ValidationPipe, VersioningType } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { ResponseInterceptor } from '~/common/interceptors/response.interceptor';
import { AppModule } from './app.module';

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  const config = app.get(ConfigService);

  app.enableVersioning({ type: VersioningType.URI });

  app.useGlobalPipes(
    new ValidationPipe({ transform: true, whitelist: true, forbidNonWhitelisted: false }),
  );
  app.useGlobalInterceptors(new ResponseInterceptor());

  // Custom CORS origin parsing: JSON array or comma-separated list.
  const rawOrigins = config.get<string>('app.corsOrigins') ?? '[]';
  let origins: string[];
  try {
    origins = JSON.parse(rawOrigins);
  } catch {
    origins = rawOrigins
      .split(',')
      .map(origin => origin.trim())
      .filter(Boolean);
  }
  app.enableCors({ origin: origins, credentials: true });

  await app.listen(config.get<number>('app.port') ?? 3000);
}

void bootstrap();
