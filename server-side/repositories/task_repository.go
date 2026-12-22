package repositories

import (
	"context"

	"task-managment/models"

	"gorm.io/gorm"
)

type TaskRepository struct {
	db *gorm.DB
}

func NewTaskRepository(db *gorm.DB) *TaskRepository {
	return &TaskRepository{
		db: db,
	}
}

// Create Task
func (r *TaskRepository) Create(
	ctx context.Context,
	task *models.Task,
) error {
	result := r.db.WithContext(ctx).Create(task)

	if result.Error != nil {
		return result.Error
	}

	return nil
}

// Get All Tasks By User ID
func (r *TaskRepository) FindAllByUserID(
	ctx context.Context,
	userID uint,
) ([]models.Task, error) {
	var tasks []models.Task

	result := r.db.
		WithContext(ctx).
		Where("user_id = ?", userID).
		Find(&tasks)

	if result.Error != nil {
		return nil, result.Error
	}

	return tasks, nil
}

// Get Task By ID
func (r *TaskRepository) FindByID(
	ctx context.Context,
	taskID uint,
	userID uint,
) (*models.Task, error) {
	var task models.Task

	result := r.db.
		WithContext(ctx).
		Where("id = ? AND user_id = ?", taskID, userID).
		First(&task)

	if result.Error != nil {
		return nil, result.Error
	}

	return &task, nil
}

// Update Task
func (r *TaskRepository) Update(
	ctx context.Context,
	taskID uint,
	userID uint,
	updates map[string]interface{},
) error {
	result := r.db.
		WithContext(ctx).
		Model(&models.Task{}).
		Where("id = ? AND user_id = ?", taskID, userID).
		Updates(updates)

	if result.Error != nil {
		return result.Error
	}

	if result.RowsAffected == 0 {
		return gorm.ErrRecordNotFound
	}

	return nil
}

// Delete Task
func (r *TaskRepository) Delete(
	ctx context.Context,
	taskID uint,
	userID uint,
) error {
	result := r.db.
		WithContext(ctx).
		Where("id = ? AND user_id = ?", taskID, userID).
		Delete(&models.Task{})

	if result.Error != nil {
		return result.Error
	}

	if result.RowsAffected == 0 {
		return gorm.ErrRecordNotFound
	}

	return nil
}
