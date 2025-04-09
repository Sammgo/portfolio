package main

import (
	"github.com/labstack/echo/v4"
	"github.com/labstack/echo/v4/middleware"
	"net/http"
)

func main() {
	e := echo.New()

	// Middleware
	e.Use(middleware.Logger())
	e.Use(middleware.Recover())
	e.Use(middleware.Gzip())
	e.Use(middleware.Secure())

	// Serve static files
	e.Use(middleware.StaticWithConfig(middleware.StaticConfig{
		Root:  "../client/dist",
		HTML5: true,
		Index: "index.html",
	}))

	// API Routes
	e.GET("/api/projects", getProjects)
	e.POST("/api/contact", handleContact)

	// Start server
	e.Logger.Fatal(e.Start(":8080"))
}

func getProjects(c echo.Context) error {
	projects := []map[string]interface{}{
		{
			"title":       "Password Generator",
			"description": "Advanced password generation tool with custom rules",
			"tech":        []string{"Python", "Cryptography"},
			"link":        "https://github.com/SamToTheEnd/Password-Generator",
		},
	}
	return c.JSON(http.StatusOK, projects)
}

func handleContact(c echo.Context) error {
	// Implement contact form handling
	return c.JSON(http.StatusOK, map[string]string{"status": "received"})
}
