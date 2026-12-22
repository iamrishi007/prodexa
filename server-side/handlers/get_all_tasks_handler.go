package handlers

import (
	"net/http"

	"task-managment/services"

	"github.com/gin-gonic/gin"
)

type GetAllTasksHandler struct {
	getAllTasksService *services.GetAllTasksService
}

func NewGetAllTasksHandler(getAllTasksService *services.GetAllTasksService) *GetAllTasksHandler {
	return &GetAllTasksHandler{
		getAllTasksService: getAllTasksService,
	}
}

func (h *GetAllTasksHandler) GetAllTasks(c *gin.Context) {

	// 1. Get authenticated user ID from JWT middleware
	rawUserID, exists := c.Get("user_id")

	if !exists {
		c.JSON(http.StatusUnauthorized, gin.H{
			"status":  "error",
			"message": "User authentication required",
		})
		return
	}

	// 2. Convert interface value into uint
	userID, ok := rawUserID.(uint)

	if !ok {
		c.JSON(http.StatusUnauthorized, gin.H{
			"status":  "error",
			"message": "Invalid authenticated user",
		})
		return
	}

	// 3. Call service
	tasks, err := h.getAllTasksService.GetAllTasks(
		c.Request.Context(),
		userID,
	)

	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"status":  "error",
			"message": "Failed to fetch tasks",
		})
		return
	}

	// 4. Return response
	c.JSON(http.StatusOK, gin.H{
		"status":  "success",
		"message": "Tasks fetched successfully",
		"data":    tasks,
	})
}
