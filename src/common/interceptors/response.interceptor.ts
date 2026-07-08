import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common';
import { map, Observable } from 'rxjs';

interface StructuredResponse<T> {
  success: true;
  data: T;
}

// Global success-response wrapper. Errors are handled by the default Nest
// exception filter and keep their standard shape.
@Injectable()
export class ResponseInterceptor<T> implements NestInterceptor<T, StructuredResponse<T>> {
  intercept(_context: ExecutionContext, next: CallHandler<T>): Observable<StructuredResponse<T>> {
    return next.handle().pipe(map(data => ({ success: true as const, data })));
  }
}
