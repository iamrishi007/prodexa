package dto

type UpdateProfileRequest struct {
    Name  string `json:"name" binding:"required"`
    Email string `json:"email" binding:"required,email"`
}

type UserProfileDTO struct {
    ID    uint   `json:"id"`
    Name  string `json:"name"`
    Email string `json:"email"`
}

type ProfileResponse struct {
    Status string         `json:"status"`
    Data   UserProfileDTO `json:"data"`
}