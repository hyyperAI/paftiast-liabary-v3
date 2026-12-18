import { Request, Response, NextFunction } from 'express';
import { ZodSchema } from 'zod';
import { AppError, errorCodes } from '../utils/errors';

export const validate =
  (schema: ZodSchema) =>
  (req: Request, res: Response, next: NextFunction) => {
    try {
      // Handle schemas with body, query, params structure
      if (schema.shape.body || schema.shape.query || schema.shape.params) {
        if (schema.shape.body) {
          const bodySchema = schema.shape.body;
          req.body = bodySchema.parse(req.body);
        }
        if (schema.shape.query) {
          const querySchema = schema.shape.query;
          req.query = querySchema.parse(req.query);
        }
        if (schema.shape.params) {
          const paramsSchema = schema.shape.params;
          req.params = paramsSchema.parse(req.params);
        }
      } else {
        // Handle flat schemas for body validation
        const validatedData = schema.parse(req.body);
        req.body = validatedData;
      }
      next();
    } catch (error) {
      const zodError = error as any;
      const errorMessage = zodError.errors?.[0]?.message || 'Validation error';
      return next(new AppError(errorMessage, errorCodes.INVALID_INPUT));
    }
  };
