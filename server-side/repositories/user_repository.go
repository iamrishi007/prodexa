package repositories

import (
	"context"

	"task-managment/models"

	"gorm.io/gorm"
)

type UserRepository struct {
	db *gorm.DB
}

func NewUserRepository(db *gorm.DB) *UserRepository {
	return &UserRepository{
		db: db,
	}
}

// Find user by email
func (r *UserRepository) FindByEmail(
	ctx context.Context,
	email string,
) (*models.User, error) {

	var user models.User

	result := r.db.
		WithContext(ctx).
		Where("email = ?", email).
		First(&user)

	if result.Error != nil {
		return nil, result.Error
	}

	return &user, nil
}

// Create new user
func (r *UserRepository) Create(
	ctx context.Context,
	user *models.User,
) error {

	result := r.db.
		WithContext(ctx).
		Create(user)

	if result.Error != nil {
		return result.Error
	}

	return nil
}



// Get user profile by authenticated user ID
func (r *UserRepository) GetProfile(
    ctx context.Context,
    userID uint,
) (*models.User, error) {

    var user models.User

    result := r.db.
        WithContext(ctx).
        Select("id", "name", "email", "created_at", "updated_at").
        First(&user, userID)

    if result.Error != nil {
        return nil, result.Error
    }

    return &user, nil
}

// Update user profile
func (r *UserRepository) UpdateProfile(
    ctx context.Context,
    userID uint,
    name string,
    email string,
) error {

    result := r.db.
        WithContext(ctx).
        Model(&models.User{}).
        Where("id = ?", userID).
        Updates(map[string]interface{}{
            "name":  name,
            "email": email,
        })

    if result.Error != nil {
        return result.Error
    }

    if result.RowsAffected == 0 {
        return gorm.ErrRecordNotFound
    }

    return nil
}