import { useEffect, useState } from 'react';
import './AlbumGrid.css';

const AlbumGrid = () => {
    const [albums, setAlbums] = useState([]);
    const [artistFilter, setArtistFilter] = useState('');
    const [albumFilter, setAlbumFilter] = useState('');
    const [sortOrder, setSortOrder] = useState('alpha');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchAlbums = async () => {
            try {
                // Use relative URL instead of hardcoded localhost
                const response = await fetch('https://sammathews.co.uk/api/albums', {
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                });

                console.log('Response status:', response.status);
                console.log('Response headers:', response.headers);

                if (!response.ok) {
                    // Get the response text to see what's actually being returned
                    const errorText = await response.text();
                    console.log('Error response body:', errorText);
                    throw new Error(`HTTP error! status: ${response.status} - ${response.statusText}. Response: ${errorText.substring(0, 200)}`);
                }

                // Get the raw response text first to debug
                const responseText = await response.text();
                console.log('Raw response:', responseText.substring(0, 200));

                // Try to parse as JSON
                let data;
                try {
                    data = JSON.parse(responseText);
                } catch (parseError) {
                    console.error('JSON parse error:', parseError);
                    console.error('Response that failed to parse:', responseText);
                    throw new Error(`Invalid JSON response from server. Got: ${responseText.substring(0, 100)}...`);
                }

                // Validate that we got an array
                if (!Array.isArray(data)) {
                    throw new Error('Invalid data format received from server - expected array');
                }

                console.log('Albums loaded:', data.length); // Debug log
                setAlbums(data);
            } catch (err) {
                console.error('Error fetching albums:', err);
                setError(`Failed to load albums: ${err.message}`);
            } finally {
                setLoading(false);
            }
        };

        fetchAlbums();
    }, []);

    const filteredAlbums = albums
        .filter(album => {
            // Add null safety for filter operations
            const artist = album.artist || '';
            const albumName = album.album || '';
            const artistMatch = artist.toLowerCase().includes(artistFilter.toLowerCase());
            const albumMatch = albumName.toLowerCase().includes(albumFilter.toLowerCase());
            return artistMatch && albumMatch;
        })
        .sort((a, b) => {
            if (sortOrder === 'alpha') {
                const artistA = a.artist || '';
                const artistB = b.artist || '';
                const albumA = a.album || '';
                const albumB = b.album || '';
                return artistA.localeCompare(artistB) || albumA.localeCompare(albumB);
            }
            const rankingA = a.ranking || 0;
            const rankingB = b.ranking || 0;
            return sortOrder === 'high' ? rankingB - rankingA : rankingA - rankingB;
        });

    const clearFilters = () => {
        setArtistFilter('');
        setAlbumFilter('');
        setSortOrder('alpha');
    };

    if (loading) {
        return (
            <div className="loading-message">
                Loading albums...
                <div style={{ marginTop: '10px', fontSize: '14px', color: '#666' }}>
                    If this takes too long, the server might be initializing the database.
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="error-message">
                <div>{error}</div>
                <button
                    onClick={() => window.location.reload()}
                    style={{
                        marginTop: '10px',
                        padding: '8px 16px',
                        backgroundColor: '#007bff',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer'
                    }}
                >
                    Retry
                </button>
            </div>
        );
    }

    return (
        <>
            <h1 className="page-title">Album Rankings</h1>
            <div className="table-container">
                <div className="filters">
                    <div className="filter-group">
                        <input
                            type="text"
                            placeholder="Filter by artist..."
                            value={artistFilter}
                            onChange={(e) => setArtistFilter(e.target.value)}
                            className="filter-input"
                        />
                        {artistFilter && (
                            <button onClick={() => setArtistFilter('')} className="clear-filter">
                                ×
                            </button>
                        )}
                    </div>

                    <div className="filter-group">
                        <input
                            type="text"
                            placeholder="Filter by album..."
                            value={albumFilter}
                            onChange={(e) => setAlbumFilter(e.target.value)}
                            className="filter-input"
                        />
                        {albumFilter && (
                            <button onClick={() => setAlbumFilter('')} className="clear-filter">
                                ×
                            </button>
                        )}
                    </div>

                    <div className="filter-group">
                        <select
                            value={sortOrder}
                            onChange={(e) => setSortOrder(e.target.value)}
                            className="sort-select"
                        >
                            <option value="alpha">Alphabetical</option>
                            <option value="high">Rating: High to Low</option>
                            <option value="low">Rating: Low to High</option>
                        </select>
                    </div>

                    {(artistFilter || albumFilter || sortOrder !== 'alpha') && (
                        <button onClick={clearFilters} className="clear-all">
                            Clear All
                        </button>
                    )}
                </div>

                <div className="album-grid">
                    <div className="table-header">
                        <div>Album Information</div>
                        <div>Best & Worst Tracks</div>
                    </div>

                    {filteredAlbums.length > 0 ? (
                        filteredAlbums.map((album, index) => {
                            const safeAlbum = {
                                id: album.id || `album-${index}`,
                                artist: album.artist || 'Unknown Artist',
                                album: album.album || 'Untitled Album',
                                ranking: album.ranking || 0,
                                best_song: album.best_song || 'Not specified',
                                worst_song: album.worst_song || 'Not specified'
                            };

                            return (
                                <div key={safeAlbum.id} className="album-card">
                                    <div className="album-header">
                                        <span className="artist">{safeAlbum.artist}</span>
                                        <h2 className="album-title">
                                            {safeAlbum.album}
                                            <span className="rating">{safeAlbum.ranking}/10</span>
                                        </h2>
                                    </div>
                                    <div className="album-details">
                                        <div className="song-info">
                                            <span className="best">* Best: {safeAlbum.best_song}</span>
                                            <span className="worst">* Worst: {safeAlbum.worst_song}</span>
                                        </div>
                                    </div>
                                </div>
                            );
                        })
                    ) : (
                        <div className="no-results">
                            No albums found matching your filters
                        </div>
                    )}
                </div>

                {/* Debug info for production troubleshooting */}
                {process.env.NODE_ENV === 'development' && (
                    <div style={{
                        marginTop: '20px',
                        padding: '10px',
                        backgroundColor: '#f0f0f0',
                        fontSize: '12px',
                        borderRadius: '4px'
                    }}>
                        Debug: {albums.length} albums loaded, {filteredAlbums.length} after filtering
                    </div>
                )}
            </div>
        </>
    );
};

export default AlbumGrid;