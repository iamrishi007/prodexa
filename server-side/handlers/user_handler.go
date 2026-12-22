package handlers

import (
	"github.com/gin-gonic/gin"
	"net/http"
	"task-managment/dto"
	"task-managment/services"
)

type UserHandler struct {
	authService *services.AuthService
}

func NewUserHandler(authService *services.AuthService) *UserHandler {
	return &UserHandler{
		authService: authService,
	}
}

func (u *UserHandler) Register(c *gin.Context) {

	var req dto.RegisterRequest

	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"status":  "error",
			"message": "Invalid request data",
		})
		return
	}

	err := u.authService.Register(c.Request.Context(), req)

	if err != nil {

		if err.Error() == "email is already registered" {
			c.JSON(http.StatusConflict, gin.H{
				"status":  "error",
				"message": "Email is already registered",
			})
			return
		}

		c.JSON(http.StatusInternalServerError, gin.H{
			"status":  "error",
			"message": "Something went wrong",
		})
		return
	}

	c.JSON(http.StatusCreated, gin.H{
		"status":  "success",
		"message": "User registration successful",
	})
}

func (u *UserHandler) Login(c *gin.Context) {

	var req dto.LoginRequest

	// Step 1: Bind and validate incoming JSON.
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"status":  "error",
			"message": "Invalid request data",
		})
		return
	}

	token, err := u.authService.Login(c.Request.Context(), req)

	if err != nil {

		if err.Error() == "invalid email or password" {
			c.JSON(http.StatusUnauthorized, gin.H{
				"status":  "error",
				"message": "Invalid email or password",
			})
			return
		}

		c.JSON(http.StatusInternalServerError, gin.H{
			"status":  "error",
			"message": "Something went wrong",
		})
		return
	}

	c.JSON(http.StatusOK, dto.LoginResponse{
		Status:  "success",
		Message: "Login successful",
		Token:   token,
	})
}
