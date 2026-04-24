import { Response } from 'express';
import { Request, ApiResponse } from '@/types';
import Category from '@models/Category.model';

export const getCategories = async (req: Request, res: Response): Promise<void> => {
  try {
    const categories = await Category.find().sort({ name: 1 });
    res.status(200).json({
      success: true,
      message: 'Categories fetched successfully',
      data: categories
    } as ApiResponse);
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: 'Error fetching categories',
      error: error.message
    } as ApiResponse);
  }
};

export const createCategory = async (req: Request, res: Response): Promise<void> => {
  try {
    const { name, image, description } = req.body;
    const category = await Category.create({ name, image, description });
    res.status(201).json({
      success: true,
      message: 'Category created successfully',
      data: category
    } as ApiResponse);
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: 'Error creating category',
      error: error.message
    } as ApiResponse);
  }
};

export const updateCategory = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { name, image, description, isActive } = req.body;
    const category = await Category.findByIdAndUpdate(
      id,
      { name, image, description, isActive },
      { new: true, runValidators: true }
    );
    if (!category) {
      res.status(404).json({ success: false, message: 'Category not found' } as ApiResponse);
      return;
    }
    res.status(200).json({
      success: true,
      message: 'Category updated successfully',
      data: category
    } as ApiResponse);
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: 'Error updating category',
      error: error.message
    } as ApiResponse);
  }
};

export const deleteCategory = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const category = await Category.findByIdAndDelete(id);
    if (!category) {
      res.status(404).json({ success: false, message: 'Category not found' } as ApiResponse);
      return;
    }
    res.status(200).json({
      success: true,
      message: 'Category deleted successfully'
    } as ApiResponse);
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: 'Error deleting category',
      error: error.message
    } as ApiResponse);
  }
};
