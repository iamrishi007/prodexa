package handlers

import (
	"errors"
	"net/http"
	"strconv"

	"task-managment/services"

	"github.com/gin-gonic/gin"
	"gorm.io/gorm"
)

type GetTaskByIDHandler struct {
	getTaskByIDService *services.GetTaskByIDService
}

func NewGetTaskByIDHandler(getTaskByIDService *services.GetTaskByIDService) *GetTaskByIDHandler {
	return &GetTaskByIDHandler{
		getTaskByIDService: getTaskByIDService,
	}
}

func (h *GetTaskByIDHandler) GetTaskByID(c *gin.Context) {

	// 1. Get task ID from URL
	id := c.Param("id")

	taskID, err := strconv.ParseUint(id, 10, 32)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"status":  "error",
			"message": "Invalid task ID",
		})
		return
	}

	// 2. Get authenticated user ID
	rawUserID, exists := c.Get("user_id")
	if !exists {
		c.JSON(http.StatusUnauthorized, gin.H{
			"status":  "error",
			"message": "User authentication required",
		})
		return
	}

	userID, ok := rawUserID.(uint)
	if !ok {
		c.JSON(http.StatusUnauthorized, gin.H{
			"status":  "error",
			"message": "Invalid authenticated user",
		})
		return
	}

	// 3. Call service
	task, err := h.getTaskByIDService.GetTaskByID(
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
			"message": "Failed to fetch task",
		})
		return
	}

	// 4. Return response
	c.JSON(http.StatusOK, gin.H{
		"status":  "success",
		"message": "Task fetched successfully",
		"data":    task,
	})
}
