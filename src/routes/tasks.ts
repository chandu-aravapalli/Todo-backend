import { Router, Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { validateCreateTask, validateUpdateTask, validateTaskId } from '../middleware/validation';
import { CreateTaskRequest, UpdateTaskRequest, TaskResponse } from '../types/task';

const router = Router();
const prisma = new PrismaClient();

// Helper function to convert Task to TaskResponse
const taskToResponse = (task: any): TaskResponse => ({
  id: task.id,
  title: task.title,
  color: task.color,
  completed: task.completed,
  createdAt: task.createdAt.toISOString(),
  updatedAt: task.updatedAt.toISOString(),
});

// GET /tasks - Get all tasks
router.get('/', async (req: Request, res: Response) => {
  try {
    const tasks = await prisma.task.findMany({
      orderBy: { createdAt: 'desc' },
    });

    const response = tasks.map(taskToResponse);
    res.json(response);
  } catch (error) {
    console.error('Error fetching tasks:', error);
    res.status(500).json({ error: 'Failed to fetch tasks' });
  }
});

// POST /tasks - Create a new task
router.post('/', validateCreateTask, async (req: Request, res: Response) => {
  try {
    const { title, color = 'blue' }: CreateTaskRequest = req.body;

    const task = await prisma.task.create({
      data: {
        title: title.trim(),
        color,
        completed: false,
      },
    });

    res.status(201).json(taskToResponse(task));
  } catch (error) {
    console.error('Error creating task:', error);
    res.status(500).json({ error: 'Failed to create task' });
  }
});

// PUT /tasks/:id - Update a task
router.put('/:id', validateTaskId, validateUpdateTask, async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const updateData: UpdateTaskRequest = req.body;

    // Check if task exists
    const existingTask = await prisma.task.findUnique({
      where: { id },
    });

    if (!existingTask) {
      return res.status(404).json({ error: 'Task not found' });
    }

    // Prepare update data
    const dataToUpdate: any = {};
    if (updateData.title !== undefined) {
      dataToUpdate.title = updateData.title.trim();
    }
    if (updateData.color !== undefined) {
      dataToUpdate.color = updateData.color;
    }
    if (updateData.completed !== undefined) {
      dataToUpdate.completed = updateData.completed;
    }

    const updatedTask = await prisma.task.update({
      where: { id },
      data: dataToUpdate,
    });

    res.json(taskToResponse(updatedTask));
  } catch (error) {
    console.error('Error updating task:', error);
    res.status(500).json({ error: 'Failed to update task' });
  }
});

// DELETE /tasks/:id - Delete a task
router.delete('/:id', validateTaskId, async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    // Check if task exists
    const existingTask = await prisma.task.findUnique({
      where: { id },
    });

    if (!existingTask) {
      return res.status(404).json({ error: 'Task not found' });
    }

    await prisma.task.delete({
      where: { id },
    });

    res.status(204).send();
  } catch (error) {
    console.error('Error deleting task:', error);
    res.status(500).json({ error: 'Failed to delete task' });
  }
});

export default router; 