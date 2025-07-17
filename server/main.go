package main

import (
	"database/sql"
	"github.com/labstack/echo/v4"
	"github.com/labstack/echo/v4/middleware"
	"net/http"
	"os"
	"path/filepath"
	"portfolio/database"
)

type Album struct {
	ID        int     `json:"id"`
	Artist    string  `json:"artist"`
	Album     string  `json:"album"`
	Ranking   float64 `json:"ranking"`
	BestSong  string  `json:"best_song"`
	WorstSong string  `json:"worst_song"`
}

func main() {
	e := echo.New()
	db := database.InitDB()
	defer db.Close()

	// Initialize database with CSV data
	database.ClearDatabase(db)

	// Find albums.csv using multiple possible locations
	csvPath := findCSVPath()
	database.ImportFromCSV(db, csvPath)

	// Middleware
	e.Use(middleware.Logger())
	e.Use(middleware.Recover())
	e.Use(middleware.Gzip())
	e.Use(middleware.Secure())
	e.Use(middleware.CORS())

	// Static files
	e.Use(middleware.StaticWithConfig(middleware.StaticConfig{
		Root:  "../client/dist",
		HTML5: true,
		Index: "index.html",
	}))

	// Routes
	e.GET("/api/albums", getAlbums(db))

	port := os.Getenv("PORT")
	if port == "" {
		port = "8080"
	}
	e.Logger.Fatal(e.Start(":" + port))
}

// findCSVPath searches for albums.csv in multiple possible locations
func findCSVPath() string {
	// Try current directory first
	if fileExists("./albums.csv") {
		return "./albums.csv"
	}

	// Try going up one level (project root)
	if fileExists("../albums.csv") {
		return "../albums.csv"
	}

	// Try working directory
	wd, err := os.Getwd()
	if err == nil {
		path := filepath.Join(wd, "albums.csv")
		if fileExists(path) {
			return path
		}
	}

	// Try executable directory
	exe, err := os.Executable()
	if err == nil {
		exeDir := filepath.Dir(exe)
		path := filepath.Join(exeDir, "albums.csv")
		if fileExists(path) {
			return path
		}
	}

	// Fallback to project root relative to server
	return "../albums.csv"
}

// fileExists checks if a file exists
func fileExists(path string) bool {
	_, err := os.Stat(path)
	return err == nil
}

func getAlbums(db *sql.DB) echo.HandlerFunc {
	return func(c echo.Context) error {
		rows, err := db.Query("SELECT id, artist, album, ranking, best_song, worst_song FROM albums")
		if err != nil {
			return c.JSON(http.StatusInternalServerError, map[string]string{"error": err.Error()})
		}
		defer rows.Close()

		var albums []Album
		for rows.Next() {
			var a Album
			err := rows.Scan(&a.ID, &a.Artist, &a.Album, &a.Ranking, &a.BestSong, &a.WorstSong)
			if err != nil {
				return c.JSON(http.StatusInternalServerError, map[string]string{"error": err.Error()})
			}
			albums = append(albums, a)
		}
		return c.JSON(http.StatusOK, albums)
	}
}
