package main

import (
	"log"

	"github.com/gin-gonic/gin"
	"github.com/gin-contrib/cors"

	"task-managment/config"
	"task-managment/handlers"
	"task-managment/models"
	"task-managment/repositories"
	"task-managment/routes"
	"task-managment/services"
)

func main() {

	// 1. Database connection
	db, err := config.ConnectDB()
	if err != nil {
		log.Fatalf("Database connection failed: %v", err)
	}

	log.Println("Database connected successfully!")

	// 2. Database migration
	if err := db.AutoMigrate(
		&models.User{},
		&models.Task{},
	); err != nil {
		log.Fatalf("Database migration failed: %v", err)
	}

	log.Println("Database migration completed!")

	// 3. User dependencies
	userRepo := repositories.NewUserRepository(db)

	registerService := services.NewRegisterService(userRepo)
	registerHandler := handlers.NewRegisterHandler(registerService)

	loginService := services.NewLoginService(userRepo)
	loginHandler := handlers.NewLoginHandler(loginService)

	// Profile dependencies
	profileService := services.NewProfileService(userRepo)
	profileHandler := handlers.NewProfileHandler(profileService)

	// 4. Task dependencies
	taskRepo := repositories.NewTaskRepository(db)

	createTaskService := services.NewCreateTaskService(taskRepo)
	createTaskHandler := handlers.NewCreateTaskHandler(createTaskService)

	getAllTasksService := services.NewGetAllTasksService(taskRepo)
	getAllTasksHandler := handlers.NewGetAllTasksHandler(getAllTasksService)

	getTaskByIDService := services.NewGetTaskByIDService(taskRepo)
	getTaskByIDHandler := handlers.NewGetTaskByIDHandler(getTaskByIDService)

	updateTaskService := services.NewUpdateTaskService(taskRepo)
	updateTaskHandler := handlers.NewUpdateTaskHandler(updateTaskService)

	deleteTaskService := services.NewDeleteTaskService(taskRepo)
	deleteTaskHandler := handlers.NewDeleteTaskHandler(deleteTaskService)

	// 5. Gin router
	router := gin.Default()

	// 6. CORS configuration
	router.Use(cors.New(cors.Config{
		AllowOrigins: []string{"*"},
		AllowMethods: []string{
			"GET",
			"POST",
			"PUT",
			"PATCH",
			"DELETE",
			"OPTIONS",
		},
		AllowHeaders: []string{
			"Origin",
			"Content-Type",
			"Authorization",
		},
	}))

	// Health check
	router.GET("/health", func(c *gin.Context) {
		c.JSON(200, gin.H{
			"status":  "success",
			"message": "Server is running!",
		})
	})

	// 7. API routes
	api := router.Group("/api")

	// Authentication routes
	routes.AuthRoutes(
		api,
		registerHandler,
		loginHandler,
	)

	// Profile routes
	routes.UserRoutes(
		api,
		profileHandler,
	)

	// Task routes
	routes.TaskRoutes(
		api,
		createTaskHandler,
		getAllTasksHandler,
		getTaskByIDHandler,
		updateTaskHandler,
		deleteTaskHandler,
	)

	log.Println("Server running on port 3000")

	if err := router.Run(":3000"); err != nil {
		log.Fatalf("Server failed: %v", err)
	}
}