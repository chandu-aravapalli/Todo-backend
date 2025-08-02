import { Request, Response, NextFunction } from 'express';
import { CreateTaskRequest, UpdateTaskRequest } from '../types/task';

export const validateCreateTask = (req: Request, res: Response, next: NextFunction) => {
  const { title, color }: CreateTaskRequest = req.body;

  if (!title || typeof title !== 'string' || title.trim().length === 0) {
    return res.status(400).json({ error: 'Title is required and must be a non-empty string' });
  }

  if (title.length > 255) {
    return res.status(400).json({ error: 'Title must be less than 255 characters' });
  }

  if (color && typeof color !== 'string') {
    return res.status(400).json({ error: 'Color must be a string' });
  }

  // Validate color options
  const validColors = ['red', 'blue', 'green', 'yellow', 'purple', 'orange', 'pink'];
  if (color && !validColors.includes(color)) {
    return res.status(400).json({ error: 'Invalid color. Must be one of: ' + validColors.join(', ') });
  }

  next();
};

export const validateUpdateTask = (req: Request, res: Response, next: NextFunction) => {
  const { title, color, completed }: UpdateTaskRequest = req.body;

  if (title !== undefined) {
    if (typeof title !== 'string' || title.trim().length === 0) {
      return res.status(400).json({ error: 'Title must be a non-empty string' });
    }

    if (title.length > 255) {
      return res.status(400).json({ error: 'Title must be less than 255 characters' });
    }
  }

  if (color !== undefined && typeof color !== 'string') {
    return res.status(400).json({ error: 'Color must be a string' });
  }

  if (color) {
    const validColors = ['red', 'blue', 'green', 'yellow', 'purple', 'orange', 'pink'];
    if (!validColors.includes(color)) {
      return res.status(400).json({ error: 'Invalid color. Must be one of: ' + validColors.join(', ') });
    }
  }

  if (completed !== undefined && typeof completed !== 'boolean') {
    return res.status(400).json({ error: 'Completed must be a boolean' });
  }

  next();
};

export const validateTaskId = (req: Request, res: Response, next: NextFunction) => {
  const { id } = req.params;

  if (!id || typeof id !== 'string') {
    return res.status(400).json({ error: 'Valid task ID is required' });
  }

  next();
}; 