package handlers

import (
	"net/http"

	"task-managment/dto"
	"task-managment/services"

	"github.com/gin-gonic/gin"
)

type RegisterHandler struct {
	registerService *services.RegisterService
}

func NewRegisterHandler(registerService *services.RegisterService) *RegisterHandler {
	return &RegisterHandler{
		registerService: registerService,
	}
}

func (h *RegisterHandler) Register(c *gin.Context) {

	var req dto.RegisterRequest

	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"status":  "error",
			"message": "Invalid request data",
		})
		return
	}

	err := h.registerService.Register(c.Request.Context(), req)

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
