package services

import (
	"context"

	"task-managment/models"
	"task-managment/repositories"
)

type GetAllTasksService struct {
	taskRepo *repositories.TaskRepository
}

func NewGetAllTasksService(taskRepo *repositories.TaskRepository) *GetAllTasksService {
	return &GetAllTasksService{
		taskRepo: taskRepo,
	}
}

func (s *GetAllTasksService) GetAllTasks(
	ctx context.Context,
	userID uint,
) ([]models.Task, error) {

	tasks, err := s.taskRepo.FindAllByUserID(ctx, userID)

	if err != nil {
		return nil, err
	}

	return tasks, nil
}
