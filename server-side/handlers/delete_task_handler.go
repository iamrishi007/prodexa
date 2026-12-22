package handlers

import (
	"errors"
	"net/http"
	"strconv"

	"task-managment/services"

	"github.com/gin-gonic/gin"
	"gorm.io/gorm"
)

type DeleteTaskHandler struct {
	deleteTaskService *services.DeleteTaskService
}

func NewDeleteTaskHandler(
	deleteTaskService *services.DeleteTaskService,
) *DeleteTaskHandler {
	return &DeleteTaskHandler{
		deleteTaskService: deleteTaskService,
	}
}

func (h *DeleteTaskHandler) DeleteTask(c *gin.Context) {

	// Get task ID from URL
	taskIDParam := c.Param("id")

	taskID, err := strconv.ParseUint(taskIDParam, 10, 32)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"status":  "error",
			"message": "Invalid task ID",
		})
		return
	}

	// Get user ID from JWT middleware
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

	// Call service
	err = h.deleteTaskService.DeleteTask(
		c.Request.Context(),
		uint(taskID),
		userID,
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
			"message": "Failed to delete task",
		})
		return
	}

	// Success response
	c.JSON(http.StatusOK, gin.H{
		"status":  "success",
		"message": "Task deleted successfully",
	})
}