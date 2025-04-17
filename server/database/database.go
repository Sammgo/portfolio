package database

import (
	"database/sql"
	"encoding/csv"
	"fmt"
	"os"
	"strconv"
	"strings"

	_ "github.com/mattn/go-sqlite3"
)

func InitDB() *sql.DB {
	db, err := sql.Open("sqlite3", "albums.db")
	if err != nil {
		panic(err)
	}

	createTables := `
	CREATE TABLE IF NOT EXISTS albums (
		id INTEGER PRIMARY KEY AUTOINCREMENT,
		artist TEXT NOT NULL,
		album TEXT NOT NULL,
		ranking REAL NOT NULL,
		best_song TEXT,
		worst_song TEXT
	);

	CREATE TABLE IF NOT EXISTS album_reviews (
		id INTEGER PRIMARY KEY AUTOINCREMENT,
		album_id INTEGER NOT NULL,
		album_cover TEXT,
		track_listing TEXT,
		review_text TEXT,
		FOREIGN KEY(album_id) REFERENCES albums(id)
	);`

	_, err = db.Exec(createTables)
	if err != nil {
		panic(err)
	}

	return db
}

func ClearDatabase(db *sql.DB) {
	// Delete all existing records
	_, err := db.Exec("DELETE FROM albums;")
	if err != nil {
		panic(fmt.Errorf("error clearing database: %v", err))
	}

	// Reset auto-increment counter (SQLite specific)
	_, err = db.Exec("DELETE FROM sqlite_sequence WHERE name='albums';")
	if err != nil {
		fmt.Println("Note: Auto-increment reset not required for this database")
	}
}

func ImportFromCSV(db *sql.DB, filename string) {
	file, err := os.Open(filename)
	if err != nil {
		panic(err)
	}
	defer file.Close()

	reader := csv.NewReader(file)
	records, err := reader.ReadAll()
	if err != nil {
		panic(err)
	}

	for i, record := range records {
		// Skip header and empty lines
		if i == 0 || len(record) < 5 {
			continue
		}

		// Trim whitespace from all fields
		for j := range record {
			record[j] = strings.TrimSpace(record[j])
		}

		// Skip empty records
		if record[0] == "" && record[1] == "" {
			continue
		}

		ranking, err := strconv.ParseFloat(record[2], 64)
		if err != nil {
			fmt.Printf("Skipping invalid ranking in line %d: %v\n", i+1, err)
			continue
		}

		_, err = db.Exec(
			"INSERT INTO albums (artist, album, ranking, best_song, worst_song) VALUES (?, ?, ?, ?, ?)",
			record[0], record[1], ranking, record[3], record[4],
		)

		if err != nil {
			fmt.Printf("Error inserting record line %d: %v\n", i+1, err)
		}
	}
}
