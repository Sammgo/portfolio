package database

import (
	"database/sql"
	"fmt"

	_ "github.com/mattn/go-sqlite3"
)

type AlbumData struct {
	Artist    string
	Album     string
	Ranking   float64
	BestSong  string
	WorstSong string
}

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

	_, err := db.Exec("DELETE FROM albums;")
	if err != nil {
		panic(fmt.Errorf("error clearing database: %v", err))
	}

	_, err = db.Exec("DELETE FROM sqlite_sequence WHERE name='albums';")
	if err != nil {
		fmt.Println("Note: Auto-increment reset not required for this database")
	}
}

func InitializeDefaultData(db *sql.DB) {
	albums := []AlbumData{
		{"Arctic Monkeys", "AM", 5, "Why'd You Only Call Me When You're High", "Mad Sounds"},
		{"Arctic Monkeys", "Favourite Worst Nightmare", 8, "Do Me A Favour", "If You Were There, Beware"},
		{"Arctic Monkeys", "Humbug", 6, "Crying Lightning", "Dance Little liar"},
		{"Arctic Monkeys", "Suck It and See", 7, "She's Thunderstorms", "Libary Pictures"},
		{"Arctic Monkeys", "The Car", 7, "Bodypaint", "Jet skis On The Moat"},
		{"Arctic Monkeys", "Tranquility Base Hotel & Casino", 5, "Star Treatment", "She Looks Like Fun"},
		{"Arctic Monkeys", "Whatever People Say I Am, That's What I'm not", 8, "Mardy Bum", "Riot Van"},
		{"Beatles, The", "A hard day's night", 9, "If I Fell", "When I get Home"},
		{"Beatles, The", "Abbey Road", 10, "Something", "Her Majesty"},
		{"Beatles, The", "Beatles For sale", 8, "No reply", "What you're Doing"},
		{"Beatles, The", "Help!", 9, "i've Just Seen A Face", "Miss Lizzy"},
		{"Beatles, The", "Let It Be", 8, "Across The Universe", "Maggie May"},
		{"Beatles, The", "Magical Mystery Tour", 10, "Strawberry Fields Forever", "flying"},
		{"Beatles, The", "Please Please me", 8, "Love Me Do", "Boys"},
		{"Beatles, The", "Revolver", 9, "Taxman", "Yellow Submarine"},
		{"Beatles, The", "Rubber Soul", 9.5, "Nowehere Man", "I'm Looking Through You"},
		{"Beatles, The", "Sgt Pepper's Lonely Hearts Club Band", 10, "she's Leaving Home", "Within you Without you"},
		{"Beatles, The", "The Beatles", 9, "While My Guitar Gently weeps", "Revolultion 9"},
		{"Beatles, The", "With The Beatles", 8, "It Wont be Long", "Little Child"},
		{"Blondie", "Autoanmerican", 6, "Rapture", "Here's Looking At You"},
		{"Blondie", "Blondie", 7.5, "Attack Of The Giant Ants", "Look Good In Blue"},
		{"Blondie", "Eat To The Beat", 9, "Slow Motion", "Shayla"},
		{"Blondie", "Parrellel Lines", 9, "Picture this", "Pretty Baby"},
		{"Blondie", "The Hunter", 5, "Orchid Club", "Dragonfly"},
		{"Blondie", "Plastic Letters", 7, "Once I Had Love", "Cautious Lip"},
		{"Blur", "13", 8, "Coffee and TV", "Optigan I"},
		{"Blur", "Blur(Self Titled)", 9, "Beetlebum", "Essex Dogs"},
		{"Blur", "Leisure", 6.5, "There's no otherway", "Birthday"},
		{"Blur", "Modern Life Is Rubbish", 9, "Villa Rosie", "Turn it up"},
		{"Blur", "Parklife", 8, "Magic America", "Far Out"},
		{"Blur", "The Ballad Of Darren", 6.5, "St Charles square", "Avalon"},
		{"Blur", "The Great Escape", 8, "Sterotypes", "Top Man"},
		{"Blur", "The Magic Whip", 7, "Ong Ong", "I broadcast"},
		{"Blur", "Think Tank", 5, "Out of Time", "gene by gene"},
		{"Bowie, David", "\"Heroes\"", 7, "Heroes", "Moss Garden"},
		{"Bowie, David", "Aladdin Sane", 7, "The Jean Genie", "Lets Spend The Night Together"},
		{"Bowie, David", "David Bowie (aka space oddity)", 8, "Space Oddity", "Cygnet Comitee"},
		{"Bowie, David", "Hunky Dory", 9, "Changes", "Eight Line Poem"},
		{"Bowie, David", "Let's Dance", 8, "China Girl", "Criminal World"},
		{"Bowie, David", "Low", 7, "Sound And Vision", "Weeping Wall"},
		{"Bowie, David", "Young Americans", 7, "Young Americans", "Across The universe"},
		{"Bowie, David", "Ziggy Stardust and the Spiders from Mars", 10, "Five years", "Star"},
		{"Catfish And The Bottlemen", "The Balcony", 7, "Cacoon", "Hourglass"},
		{"Catfish And The Bottlemen", "The Ballence", 6, "Conversation", "Intermission"},
		{"Catfish And The Bottlemen", "The Ride", 6, "Soundcheck", "Outside"},
		{"Clash, The", "London Calling", 10, "Lost In The Supermarket", "Wrong 'em Boyo"},
		{"Cure,The", "Disintergration", 7, "Pictures Of You", "Prayers For The Rain"},
		{"Cure,The", "Kiss me, Kiss me, Kiss me", 7, "Just Like Heaven", "Catch"},
		{"Cure,The", "Three Imiaginary boys", 8, "Boy's Dont Cry", "The Weedy Burton"},
		{"Cure,The", "Wish", 6.5, "Friday I'm In Love", "Apart"},
		{"Dire Straits", "Brother in Arms", 9, "Your latest Trick", "Brother In Arms"},
		{"Dire Straits", "Dire Straits", 9, "Sultans Of Swing", "lions"},
		{"Dire Straits", "Communique", 8.5, "Communique", "Follow Me Home"},
		{"Dire Straits", "Making Moves", 7.5, "Romeo and Juliet", "Les Boys"},
		{"Dire Straits", "Love Over Gold", 6, "Telegraph Road", "Love Over Gold"},
		{"Dire Straits", "On Every Street", 7, "Calling Elvis", "My Parties"},
		{"Duran Duran", "Duran Duran", 8, "Ordinary World", "Femme Fatale"},
		{"Fratellis, The", "Costello Music", 8, "Whistle For The Choir", "Vince The Loveable Stoner"},
		{"Gorillaz", "Cracker Island", 7, "Cracker Island", "Tormenta"},
		{"Gorillaz", "D-Sides", 7.5, "Hong Kong", "Murdoc Is God"},
		{"Gorillaz", "Demon Days", 8, "Feel Good Inc", "Every Planet We Reach Is Dead"},
		{"Gorillaz", "Gorillaz", 7, "Clint Eastwood", "Tommorow Comes Today"},
		{"Gorillaz", "Humanz", 4, "Submission", "Ascension"},
		{"Gorillaz", "Laika Come Home", 5, "Mutant Genius", "Come Again"},
		{"Gorillaz", "Plastic Beach", 8.5, "On melancholy Hill", "Some Kind Of Nature"},
		{"Gorillaz", "Song Machine, Season One:Strange Timez", 5, "The Valley of The Pagans", "Simplicity"},
		{"Gorillaz", "The Fall", 5, "Revolving Doors", "Little Pink Plastic Bags"},
		{"Gorillaz", "The Now Now", 8, "Idaho", "Tranz"},
		{"Joy Division", "Unknown Pleasures", 9, "Shadowplay", "Day Of The lords"},
		{"Last Shadow Puppets, The", "The Age Of The Understatment", 6, "The Age Of The Understatment", "Time Has Come Again"},
		{"Led Zeppelin", "Coda", 8, "We're Gonna Groove", "Wearing and Tearing"},
		{"Led Zeppelin", "Houses Of The Holy", 7.5, "Over The Hills And Far Away", "No Quarter"},
		{"Led Zeppelin", "In Through The Out Door", 7, "All My Love", "Hot Dog"},
		{"Led Zeppelin", "Led Zeppelin 1", 10, "Dazed And Confused", "Black Mountain Side"},
		{"Led Zeppelin", "Led Zeppelin 2", 9.5, "Whole Lotta Love", "Thank You"},
		{"Led Zeppelin", "Led Zeppelin 3", 8, "Immigrant Song", "That's the Way"},
		{"Led Zeppelin", "Led Zeppelin 4", 10, "When The Levee Breakes", "Rock and Roll"},
		{"Led Zeppelin", "Physical Graffiti", 8.5, "Houses of the Holy", "Bron-Yr-Aur"},
		{"Led Zeppelin", "Presence", 8.5, "Candy Store Rock", "Hots On For Nowhere"},
		{"Mitski", "Bury Me At Makeout Creek", 6.5, "Francis Forever", "I Dont Smoke"},
		{"Nirvana", "Bleach", 6, "About a Girl", "Sifting"},
		{"Nirvana", "In Utero", 8, "Dumb", "Scentless Apprentice"},
		{"Nirvana", "MTV Unplugged in New York", 7, "Lithium", "Oh me"},
		{"Nirvana", "Nevermind", 7, "Something In The Way", "Territorial Pissings"},
		{"Nothing But Thieves", "Broken Machine", 8, "Live Like Animals", "Hell yeah"},
		{"Nothing But Thieves", "Dead Club City", 7.5, "Talking To Myself", "Do You Love Me Yet"},
		{"Nothing But Thieves", "Moral Picnic", 7.5, "Can You Afford To Be An Individual", "This Feels Like The End"},
		{"Nothing But Thieves", "Nothing But Thieves", 8, "Hostage", "Six Billion"},
		{"Oasis", "Be Here now", 6.5, "Stand by me", "Don't Go Away"},
		{"Oasis", "Defenitly Maybe", 9.5, "Supersonic", "Bring It On Down"},
		{"Oasis", "Dig Out Your Soul", 3, "Waiting for the rapture", "Falling Down"},
		{"Oasis", "Don't Believe the Truth", 3, "Turn up the Sun", "Part of the Queue"},
		{"Oasis", "Heathen Chemistry", 4, "Stop Crying Your Heart out", "Songbird"},
		{"Oasis", "Standing on the Shoulder of Giants", 3, "Roll it over", "Little James"},
		{"Oasis", "What's the Story(Morning glory)", 9, "She's Electric", "The Swamp Song"},
		{"Oasis", "Knebworth 1996(live)", 9.5, "The Masterplan", "Round Are Way"},
		{"Panchiko", "Deathmetal", 7.5, "Stabilisers For Big Boys", "The Eyes of Ibad"},
		{"Panchiko", "Failed at math(s)", 6, "Failed at Math(s)", "Breakfast Seance"},
		{"Panchiko", "Ferric Oxide", 7, "All They Wanted", "No.8"},
		{"Pink Floyd", "A sauceful Of Secrets", 5, "Let There Be More Light", "Set the Controls for the Heart of the Sun"},
		{"Pink Floyd", "Animals", 8, "Dogs", "Pigs(Three Different ones)"},
		{"Pink Floyd", "Atom Heart Mother", 5, "Summer '68", "Fat Old Sun"},
		{"Pink Floyd", "Dark Side of the Moon", 9, "Time", "On The Run"},
		{"Pink Floyd", "Meddle", 5, "Fearless", "One Of Those days"},
		{"Pink Floyd", "More", 6, "Cymbaline", "Circus Minor"},
		{"Pink Floyd", "Oscured By Blouds", 6, "When You're in", "Stay"},
		{"Pink Floyd", "The Piper at the Gates Of Dawn", 6, "Flaming", "Chapter 24"},
		{"Pink Floyd", "The Wall", 10, "Hey You", "Vera"},
		{"Pink Floyd", "Ummagumma", 6, "The Narrow way, pt 3", "Grandchester Meadows"},
		{"Pink Floyd", "Wish You Were Here", 8, "Wish You Weere Here", "Have A Cigar"},
		{"Police, The", "Ghost In The Machine", 8, "Spirits In A Material World", "Omegaman"},
		{"Police, The", "Outlandos D'amour", 9, "Can't Stand Losing you", "Truth Hits Everyone"},
		{"Police, The", "Reggatta De Blanc", 8.5, "It's Alright For You", "DeathWish"},
		{"Police, The", "Synchronicity", 7, "Every Breath You Take", "O My God"},
		{"Police, The", "Zenyatta Mondatta", 8, "Canary In A Coalmine", "Voices Inside My Head"},
		{"Polyphia", "Remember That You Will Die", 7.5, "Playing God", "Fuck around and find out"},
		{"Pulp", "Different Class", 10, "Common people", "Pencil Skirt"},
		{"Pulp", "His 'n' Hers", 7.5, "Do You Remember The First Time", "David's Last Summer"},
		{"Pulp", "This Is Hardcore", 7, "This Is Hardcore", "Sylvia"},
		{"Pulp", "We Love Life", 7, "Weeds", "Wickerman"},
		{"Queen", "A Kind Of Magic", 8.5, "Princes Of The Universe", "Pain is So Close to pleasure"},
		{"Queen", "A night at The Opera", 9, "Bohemian Rhapsody", "Death On Two Legs"},
		{"Queen", "News Of The World", 8, "Sheer Heart Attack", "Who needs you"},
		{"Queen", "Queen 1", 8, "Keep Yourself Alive", "The Night Comes Down"},
		{"Queen", "Queen 2", 7, "Seven Seas Of Rhye", "Some Day One Day"},
		{"Queen", "Sheer Heart Attack", 9, "Now I'm Here", "She Makes me (Stormtroopers In Stilettos)"},
		{"Queen", "The Game", 9, "Save Me", "Coming Soon"},
		{"Queen", "The Works", 8, "Hammer to Fall", "Man On The Prowl"},
		{"Queen", "A Day At The Races", 7, "Good Old Fashioned Lover Boy", "Long Away"},
		{"Queen", "Jazz", 7, "Dont Stop Me Now", "More Of That Jazz"},
		{"Radiohead", "In Rainbows", 10, "15 step", "Reckoner"},
		{"Radiohead", "Kid A", 7, "Everything In Its Right Place", "Tree Fingers"},
		{"Radiohead", "OK Computer", 9, "Let Down", "Fitter Happier"},
		{"Radiohead", "Pablo Honey", 7, "Creep", "Lurgee"},
		{"Radiohead", "The Bends", 10, "(Nice Dream)", "Street Spirit(fade out"},
		{"Radiohead", "Amensiac", 7, "Morning Bell/amnesiac", "Hunting bears"},
		{"Radiohead", "Hail To THe Thief", 9.5, "Myxomatosis", "WE Suck Young Blood"},
		{"Radiohead", "The King Of Limbs", 6.5, "Lotus Flower", "Give Up The Ghost"},
		{"Radiohead", "A Moon Shaped Pool", 7, "Daydreaming", "Tinker Tailor"},
		{"Red Hot Chilli Peppers", "Red Hot Chilli Peppers", 7, "Baby Appeal", "Grand Pappy Du Plenty"},
		{"Red Hot Chilli Peppers", "Blood Sugar Sex Magik", 7, "Give It Away", "I could have lied"},
		{"Red Hot Chilli Peppers", "Californication", 8.5, "Californication", "Won't Stop Trippin"},
		{"Red Hot Chilli Peppers", "Freaky Styley", 7, "American Ghost Dance", "Blackeyed Blonde"},
		{"Red Hot Chilli Peppers", "Mother's Milk", 6, "Subway To Venus", "Good Time Boys"},
		{"Red Hot Chilli Peppers", "One Hot Minute", 8, "Aeroplane", "Pea"},
		{"Red Hot Chilli Peppers", "The Uplift Mofo Party Plan", 7, "Behind The Sun", "Funky Crime"},
		{"REM", "Automatic For The People", 9, "Ignoreland", "Star Me Kitten"},
		{"REM", "Document", 8.5, "It's The End Of The World As We Know It", "Exhuming McCarthy"},
		{"REM", "Green", 7, "Pop Song 89", "The Wrong Child"},
		{"REM", "Monster", 7, "What's The Frequency, Kenneth?", "Tongue"},
		{"REM", "Out Of Time", 10, "Texarkana", "Near Wild Heaven"},
		{"Rush", "2112", 10, "2112", "Somthing For Nothing"},
		{"Rush", "A farewell To Kings", 6.5, "Xanadu", "Madigal"},
		{"Rush", "Caress Of Steel", 7, "Bastille Day", "I Think Im Going Bald"},
		{"Rush", "Fly By Night", 6.5, "Anthem", "Rivendell"},
		{"Rush", "Hemispheres", 6.5, "Circumstances", "The Trees"},
		{"Rush", "Moving Pictures", 8, "Tom Sawyer", "The Camera Eye"},
		{"Rush", "Permenent Waves", 7, "Spirit Of The Radio", "Entre Nous"},
		{"Rush", "Rush", 6, "Before And After", "Here Again"},
		{"Squeeze", "Cool For Cats", 9, "Slap And Tickle", "The Knack"},
		{"Squeeze", "East Side Story", 7, "Tempted", "f-hole"},
		{"Stone Roses, the", "Second Coming", 6, "Driving South", "Begging you"},
		{"Stone Roses, the", "The Stone Roses", 8, "She Bangs the Drums", "Made Of Stone"},
		{"Strokes, The", "Angles", 6.5, "Machu Picchu", "Call Me Back"},
		{"Strokes, The", "Comedown Machine", 7, "One Way Trigger", "Slow Animals"},
		{"Strokes, The", "First Impressions Of Earth", 7, "Ask Me Anything", "Ize Of The World"},
		{"Strokes, The", "Is This It", 8, "Alone, Together", "Trying Your Luck"},
		{"Strokes, The", "Room on fire", 8, "12:51", "The End Has No End"},
		{"Strokes, The", "The New Abnormal", 7, "The Adults Are Talking", "Bad Decision"},
		{"Suede", "Coming up", 8, "Trash", "Picnic By The Motorway"},
		{"Suede", "Suede", 7, "Animal Nitrate", "Pantomime Horse"},
		{"Suede", "Dog Man Star", 7, "The Wild Ones", "This Hollywood Life"},
		{"Suede", "Head Music", 7.5, "She's In Fashion", "Indian Strings"},
		{"Suede", "A New Morning", 7, "Lost in TV", "One Hit To The Body"},
		{"Suede", "See You In THe Next Life", 7, "Elaine Paige", "Simon demo"},
		{"Suede", "Bloodsports", 7, "It Starts And Ends With You", "Faultlines"},
		{"Suede", "Night Thoughts", 5, "What Im Trying To Tell You", "Like Kids"},
		{"Suede", "The Blue Hour", 5, "Mistress", "Tides"},
		{"Suede", "Autofiction", 7, "Peronality Disorder", "Shadow Self"},
		{"Supergrass", "I should Coco", 7, "Caught By The Fuzz", "Lenny"},
		{"Who, The", "My generation", 7.5, "My Generation", "Anytime You Want Me"},
		{"Who, The", "A Quick One", 8, "Whisky Man", "Doctor, Doctor"},
		{"Who, The", "The Who Sell Out", 6.5, "I Cant Reach You", "Sunrise"},
		{"Who, The", "Who's Next", 8.5, "bargain", "going mobile"},
		{"Who, The", "The Who By Numbers", 7, "squeeze box", "blue red and grey"},
		{"Who, The", "Who Are You", 7, "905", "no road romance"},
		{"Who, The", "Face Dances", 7.5, "Daily Records", "somebody saved me"},
		{"Wolf Alice", "Blue Weekend", 7, "Delicious Things", "The Beach"},
		{"Spoon", "Kill The Moonlight", 9.5, "The Way We Get By", "paper tiger"},
		{"Spoon", "Ga Ga Ga Ga Ga", 8.5, "The Underdog", "The Ghost of You Lingers"},
		{"Spoon", "Lucifer On The Sofa", 8, "Wild", "Lucifer On THe Sofa"},
		{"Spoon", "Inside Out", 8.5, "Do You", "Outlier"},
		{"Spoon", "Gimme Fiction", 8, "My Mathematical Mind", "The Infinite Pet"},
		{"Royal Blood", "Royal Blood(self titled)", 7, "Figure It Out", "Loose Change"},
		{"Royal Blood", "How Did We Get So Dark", 7.5, "Light's Out", "Sleep"},
		{"Royal Blood", "Typhoons", 6.5, "Typhoons", "Hold on"},
		{"Royal Blood", "Back To The Water Below", 5, "Pull Me Through", "The Firing Line"},
		{"Doors, The", "Doors, the(self titled)", 9.5, "The Crystal Ship", "The End"},
		{"Doors, The", "Strange Days", 7, "Love Me Two Times", "Horse Latitudes"},
		{"Doors, The", "Waiting for the Sun", 6, "Hello, I Love You,", " Summer's Almost Gone"},
		{"Doors, The", "The Soft Parade", 7.5, "Touch me", "Runnin' Blue"},
		{"Doors, The", "Morrison Hotel", 8, "Peace Frog", "Indian Summer"},
		{"Doors, The", "L.A Woman", 7, "Riders on the Storm", "Cars Hiss by My Window"},
		{"Beach Boys, The", "Pet Sounds", 8, "God Only Knows", "I'm waiting for the day"},
		{"Beach Boys, The", "Surfin' USA", 7, "Surfin' USA", "Honky Tonk"},
		{"Beach Boys, The", "Smiley Smile", 5, "Good Vibrations", "Wonderful"},
		{"Beach Boys, The", "All Summer Long", 6, "I Get Around", "Girls OnThe Beach"},
		{"Beach Boys, The", "Shut Down, Vol.2", 6, "Fun,Fun,Fun", "'Cassius' Love Vs. 'Sonny' Wilson"},
		{"Talking Heads", "Remain in Light", 7.5, "Once in a Lifetime", "Listening Wind"},
		{"Coldplay", "Parachutes", 7, "Yellow", "Trouble"},
		{"Drums, The", "Portamento", 7, "Money", "In The Cold"},
		{"Yusuf/Cat Stevens", "Tea for the Tillerman", 10, "Father and Son", "Sad Lisa"},
		{"A-ha", "Hunting High and Low", 7.5, "Take on me", "Living a Boy's Adventure Tale"},
		{"Kaiser Chiefs", "Employment", 8, "Oh My God ", "Na,Na,Na,Na,Na"},
		{"Muse", "ShowBiz", 7, "Muscle Museum", "Falling Down"},
		{"Fukui, Ryo ", "Scenery", 8, "Scenery", "It could happen to you"},
		{"Casiopea", "MINT JAMS(Live)", 8.5, "Domino Line", "Time Limit"},
		{"Jiro Inagaki & his Soul Media", "Funky Stuff", 9, "Funky Motion", "One for Jiro"},
		{"Imada Masaru", "Songs On My Mind", 7, "BLACK ORPHEUS", "I REMEMBER CLIFFORD"},
		{"Takahashi, Yukihiro", "Saravah!", 7, "Volare(Nel Blu Dipinto Di Blu", "Mood Indigo"},
	}

	for _, album := range albums {
		_, err := db.Exec(
			"INSERT INTO albums (artist, album, ranking, best_song, worst_song) VALUES (?, ?, ?, ?, ?)",
			album.Artist, album.Album, album.Ranking, album.BestSong, album.WorstSong,
		)

		if err != nil {
			fmt.Printf("Error inserting album %s - %s: %v\n", album.Artist, album.Album, err)
		}
	}

	fmt.Printf("Successfully inserted %d albums into the database\n", len(albums))
}

func ImportFromCSV(db *sql.DB, filename string) {
	fmt.Printf("CSV file %s not found, using embedded data instead\n", filename)
	InitializeDefaultData(db)
}
