package routes

import (
	"task-managment/handlers"
	"task-managment/middlewares"

	"github.com/gin-gonic/gin"
)

func UserRoutes(
	api *gin.RouterGroup,
	profileHandler *handlers.ProfileHandler,
) {
	users := api.Group("/users")

	// JWT authentication
	users.Use(middlewares.AuthMiddleware())

	// Profile APIs
	users.GET("/profile", profileHandler.GetProfileHandler)
	users.PATCH("/profile", profileHandler.UpdateProfileHandler)
}