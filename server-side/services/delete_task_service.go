package services

import (
	"context"

	"task-managment/repositories"
)

type DeleteTaskService struct {
	taskRepo *repositories.TaskRepository
}

func NewDeleteTaskService(taskRepo *repositories.TaskRepository) *DeleteTaskService {
	return &DeleteTaskService{
		taskRepo: taskRepo,
	}
}

func (s *DeleteTaskService) DeleteTask(
	ctx context.Context,
	taskID uint,
	userID uint,
) error {

	return s.taskRepo.Delete(ctx, taskID, userID)
}