package handlers

import (
	"errors"
	"net/http"

	"task-managment/dto"
	"task-managment/services"

	"github.com/gin-gonic/gin"
	"gorm.io/gorm"
)

type ProfileHandler struct {
	profileService *services.ProfileService
}

func NewProfileHandler(profileService *services.ProfileService) *ProfileHandler {
	return &ProfileHandler{
		profileService: profileService,
	}
}

// GET /api/users/profile
func (h *ProfileHandler) GetProfileHandler(c *gin.Context) {

	// Get authenticated user ID from JWT middleware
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
			"message": "Invalid user ID",
		})
		return
	}

	// Call service
	profile, err := h.profileService.GetProfile(
		c.Request.Context(),
		userID,
	)

	if err != nil {
		if errors.Is(err, gorm.ErrRecordNotFound) {
			c.JSON(http.StatusNotFound, gin.H{
				"status":  "error",
				"message": "User profile not found",
			})
			return
		}

		c.JSON(http.StatusInternalServerError, gin.H{
			"status":  "error",
			"message": "Failed to fetch profile",
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"status": "success",
		"data":   profile,
	})
}

// PATCH /api/users/profile
func (h *ProfileHandler) UpdateProfileHandler(c *gin.Context) {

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
			"message": "Invalid user ID",
		})
		return
	}

	var req dto.UpdateProfileRequest

	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"status":  "error",
			"message": "Invalid profile request",
		})
		return
	}

	err := h.profileService.UpdateProfile(
		c.Request.Context(),
		userID,
		req,
	)

	if err != nil {
		if err.Error() == "email is already registered" {
			c.JSON(http.StatusConflict, gin.H{
				"status":  "error",
				"message": err.Error(),
			})
			return
		}

		if err.Error() == "name is required" ||
			err.Error() == "email is required" {
			c.JSON(http.StatusBadRequest, gin.H{
				"status":  "error",
				"message": err.Error(),
			})
			return
		}

		if errors.Is(err, gorm.ErrRecordNotFound) {
			c.JSON(http.StatusNotFound, gin.H{
				"status":  "error",
				"message": "User profile not found",
			})
			return
		}

		c.JSON(http.StatusInternalServerError, gin.H{
			"status":  "error",
			"message": "Failed to update profile",
		})
		return
	}

	// Fetch updated profile
	profile, err := h.profileService.GetProfile(
		c.Request.Context(),
		userID,
	)

	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"status":  "error",
			"message": "Profile updated, but failed to fetch updated data",
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"status":  "success",
		"message": "Profile updated successfully",
		"data":    profile,
	})
}