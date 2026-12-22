package handlers

import (
	"net/http"

	"task-managment/dto"
	"task-managment/services"

	"github.com/gin-gonic/gin"
)

type CreateTaskHandler struct {
	createTaskService *services.CreateTaskService
}

func NewCreateTaskHandler(createTaskService *services.CreateTaskService) *CreateTaskHandler {
	return &CreateTaskHandler{
		createTaskService: createTaskService,
	}
}

func (h *CreateTaskHandler) CreateTask(c *gin.Context) {

	// 1. Bind incoming JSON payload
	var req dto.CreateTaskRequest

	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"status":  "error",
			"message": "Invalid task request data",
			"error":   err.Error(),
		})
		return
	}

	// 2. Get authenticated user ID from JWT middleware
	rawUserID, exists := c.Get("user_id")

	if !exists {
		c.JSON(http.StatusUnauthorized, gin.H{
			"status":  "error",
			"message": "User authentication required",
		})
		return
	}

	// 3. Convert user ID to uint
	userID, ok := rawUserID.(uint)

	if !ok {
		c.JSON(http.StatusUnauthorized, gin.H{
			"status":  "error",
			"message": "Invalid authenticated user",
		})
		return
	}

	// 4. Call service layer
	task, err := h.createTaskService.CreateTask(
		c.Request.Context(),
		userID,
		req,
	)

	if err != nil {
		switch err.Error() {
		case "task title is required",
			"invalid task status",
			"invalid task priority":

			c.JSON(http.StatusBadRequest, gin.H{
				"status":  "error",
				"message": err.Error(),
			})
			return
		}

		c.JSON(http.StatusInternalServerError, gin.H{
			"status":  "error",
			"message": "Failed to create task",
			"error":   err.Error(),
		})
		return
	}

	// 5. Return success response
	c.JSON(http.StatusCreated, gin.H{
		"status":  "success",
		"message": "Task created successfully",
		"data":    task,
	})
}
