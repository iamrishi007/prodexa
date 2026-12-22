package services

import (
    "context"
    "errors"
    "strings"

    "task-managment/dto"
    "task-managment/repositories"

    "gorm.io/gorm"
)

type ProfileService struct {
    userRepo *repositories.UserRepository
}

func NewProfileService(userRepo *repositories.UserRepository) *ProfileService {
    return &ProfileService{
        userRepo: userRepo,
    }
}

// Get authenticated user's profile
func (s *ProfileService) GetProfile(
    ctx context.Context,
    userID uint,
) (*dto.UserProfileDTO, error) {

    user, err := s.userRepo.GetProfile(ctx, userID)

    if err != nil {
        return nil, err
    }

    return &dto.UserProfileDTO{
        ID:    user.ID,
        Name:  user.Name,
        Email: user.Email,
    }, nil
}

// Update authenticated user's profile
func (s *ProfileService) UpdateProfile(
    ctx context.Context,
    userID uint,
    req dto.UpdateProfileRequest,
) error {

    name := strings.TrimSpace(req.Name)
    email := strings.ToLower(strings.TrimSpace(req.Email))

    if name == "" {
        return errors.New("name is required")
    }

    if email == "" {
        return errors.New("email is required")
    }

    existingUser, err := s.userRepo.FindByEmail(ctx, email)

    if err == nil && existingUser.ID != userID {
        return errors.New("email is already registered")
    }

    if err != nil && !errors.Is(err, gorm.ErrRecordNotFound) {
        return err
    }

    return s.userRepo.UpdateProfile(ctx, userID, name, email)
}