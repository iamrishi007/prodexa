package routes

import (
	"task-managment/handlers"

	"github.com/gin-gonic/gin"
)

func AuthRoutes(
	api *gin.RouterGroup,
	registerHandler *handlers.RegisterHandler,
	loginHandler *handlers.LoginHandler,
) {

	auth := api.Group("/auth")

	auth.POST("/register", registerHandler.Register)
	auth.POST("/login", loginHandler.Login)
}