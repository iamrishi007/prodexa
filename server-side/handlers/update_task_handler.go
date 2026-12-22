package handlers

import (
	"errors"
	"net/http"
	"strconv"

	"task-managment/dto"
	"task-managment/services"

	"github.com/gin-gonic/gin"
	"gorm.io/gorm"
)

type UpdateTaskHandler struct {
	updateTaskService *services.UpdateTaskService
}

func NewUpdateTaskHandler(
	updateTaskService *services.UpdateTaskService,
) *UpdateTaskHandler {
	return &UpdateTaskHandler{
		updateTaskService: updateTaskService,
	}
}

func (h *UpdateTaskHandler) UpdateTask(c *gin.Context) {

	// Step 1: Get task ID from URL
	taskIDParam := c.Param("id")

	taskID, err := strconv.ParseUint(taskIDParam, 10, 32)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"status":  "error",
			"message": "Invalid task ID",
		})
		return
	}

	// Step 2: Get authenticated user ID from middleware
	userIDValue, exists := c.Get("user_id")
	if !exists {
		c.JSON(http.StatusUnauthorized, gin.H{
			"status":  "error",
			"message": "Unauthorized",
		})
		return
	}

	userID, ok := userIDValue.(uint)
	if !ok {
		c.JSON(http.StatusUnauthorized, gin.H{
			"status":  "error",
			"message": "Invalid user authentication",
		})
		return
	}

	// Step 3: Receive and validate request body
	var req dto.UpdateTaskRequest

	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"status":  "error",
			"message": err.Error(),
		})
		return
	}

	// Step 4: Call service
	err = h.updateTaskService.UpdateTask(
		c.Request.Context(),
		uint(taskID),
		userID,
		req,
	)

	if err != nil {

		if errors.Is(err, gorm.ErrRecordNotFound) {
			c.JSON(http.StatusNotFound, gin.H{
				"status":  "error",
				"message": "Task not found",
			})
			return
		}

		c.JSON(http.StatusInternalServerError, gin.H{
			"status":  "error",
			"message": "Failed to update task",
		})
		return
	}

	// Step 5: Send success response
	c.JSON(http.StatusOK, gin.H{
		"status":  "success",
		"message": "Task updated successfully",
	})
}