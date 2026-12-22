package services

import (
    "context"
    "errors"

    "task-managment/dto"
    "task-managment/repositories"
)

type UpdateTaskService struct {
    taskRepo *repositories.TaskRepository
}

func NewUpdateTaskService(taskRepo *repositories.TaskRepository) *UpdateTaskService {
    return &UpdateTaskService{
        taskRepo: taskRepo,
    }
}

func (s *UpdateTaskService) UpdateTask(
    ctx context.Context,
    taskID uint,
    userID uint,
    req dto.UpdateTaskRequest,
) error {

    updates := make(map[string]interface{})

    if req.Title != nil {
        updates["title"] = *req.Title
    }

    if req.Description != nil {
        updates["description"] = *req.Description
    }

    if req.Status != nil {
        if *req.Status != "pending" &&
            *req.Status != "in_progress" &&
            *req.Status != "completed" {
            return errors.New("invalid task status")
        }

        updates["status"] = *req.Status
    }

    if req.Priority != nil {
        if *req.Priority != "low" &&
            *req.Priority != "medium" &&
            *req.Priority != "high" {
            return errors.New("invalid task priority")
        }

        updates["priority"] = *req.Priority
    }

    if len(updates) == 0 {
        return errors.New("at least one field is required for update")
    }

    return s.taskRepo.Update(ctx, taskID, userID, updates)
}