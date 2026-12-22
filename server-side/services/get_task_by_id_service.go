package services

import (
	"context"

	"task-managment/models"
	"task-managment/repositories"
)

type GetTaskByIDService struct {
	taskRepo *repositories.TaskRepository
}

func NewGetTaskByIDService(taskRepo *repositories.TaskRepository) *GetTaskByIDService {
	return &GetTaskByIDService{
		taskRepo: taskRepo,
	}
}

func (s *GetTaskByIDService) GetTaskByID(
	ctx context.Context,
	taskID uint,
	userID uint,
) (*models.Task, error) {

	task, err := s.taskRepo.FindByID(ctx, taskID, userID)

	if err != nil {
		return nil, err
	}

	return task, nil
}
