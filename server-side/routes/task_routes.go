package routes

import (
	"task-managment/handlers"
	"task-managment/middlewares"

	"github.com/gin-gonic/gin"
)

func TaskRoutes(
	router *gin.RouterGroup,
	createTaskHandler *handlers.CreateTaskHandler,
	getAllTasksHandler *handlers.GetAllTasksHandler,
	getTaskByIDHandler *handlers.GetTaskByIDHandler,
	updateTaskHandler *handlers.UpdateTaskHandler,
	deleteTaskHandler *handlers.DeleteTaskHandler,
) {
	tasks := router.Group("/tasks")

	tasks.Use(middlewares.AuthMiddleware())

	tasks.POST("", createTaskHandler.CreateTask)
	tasks.GET("", getAllTasksHandler.GetAllTasks)
	tasks.GET("/:id", getTaskByIDHandler.GetTaskByID)
	tasks.PATCH("/:id", updateTaskHandler.UpdateTask)
	tasks.DELETE("/:id", deleteTaskHandler.DeleteTask)
}
