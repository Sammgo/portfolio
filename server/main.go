package main

import (
	"database/sql"
	"github.com/labstack/echo/v4"
	"github.com/labstack/echo/v4/middleware"
	"net/http"
	"os"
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
	database.ImportFromCSV(db, "albums.csv")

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
