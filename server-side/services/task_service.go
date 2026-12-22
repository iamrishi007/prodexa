package services

import (
	"context"
	"errors"
	"strings"

	"task-managment/dto"
	"task-managment/models"
	"task-managment/repositories"
)

type TaskService struct {
	taskRepo *repositories.TaskRepository
}

func NewTaskService(taskRepo *repositories.TaskRepository) *TaskService {
	return &TaskService{
		taskRepo: taskRepo,
	}
}

func (s *TaskService) CreateTask(
	ctx context.Context,
	userID uint,
	req dto.CreateTaskRequest,
) (*models.Task, error) {

	title := strings.TrimSpace(req.Title)

	if title == "" {
		return nil, errors.New("task title is required")
	}

	if req.Status == "" {
		req.Status = "pending"
	}

	validStatuses := map[string]bool{
		"pending":     true,
		"in_progress": true,
		"completed":   true,
	}

	if !validStatuses[req.Status] {
		return nil, errors.New("invalid task status")
	}

	if req.Priority == "" {
		req.Priority = "medium"
	}

	validPriorities := map[string]bool{
		"low":    true,
		"medium": true,
		"high":   true,
	}

	if !validPriorities[req.Priority] {
		return nil, errors.New("invalid task priority")
	}

	task := models.Task{
		UserID:      userID,
		Title:       title,
		Description: req.Description,
		Status:      req.Status,
		Priority:    req.Priority,
	}

	if err := s.taskRepo.Create(ctx, &task); err != nil {
		return nil, err
	}

	return &task, nil
}

func (s *TaskService) GetAllTasks(
	ctx context.Context,
	userID uint,
) ([]models.Task, error) {

	tasks, err := s.taskRepo.FindAllByUserID(ctx, userID)

	if err != nil {
		return nil, err
	}

	return tasks, nil
}

func (s *TaskService) GetTaskByID(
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
