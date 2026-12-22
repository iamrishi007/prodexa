package handlers

import (
	"net/http"

	"task-managment/dto"
	"task-managment/services"

	"github.com/gin-gonic/gin"
)

type LoginHandler struct {
	loginService *services.LoginService
}

func NewLoginHandler(loginService *services.LoginService) *LoginHandler {
	return &LoginHandler{
		loginService: loginService,
	}
}

func (h *LoginHandler) Login(c *gin.Context) {

	var req dto.LoginRequest

	// Step 1: Bind and validate incoming JSON.
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"status":  "error",
			"message": "Invalid request data",
		})
		return
	}

	// Step 2: Call LoginService with email and password.
	token, err := h.loginService.Login(
		c.Request.Context(),
		req.Email,
		req.Password,
	)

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

	// Step 3: Return successful login response.
	c.JSON(http.StatusOK, dto.LoginResponse{
		Status:  "success",
		Message: "Login successful",
		Token:   token,
	})
}