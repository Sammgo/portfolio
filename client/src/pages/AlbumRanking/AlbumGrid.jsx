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
                const response = await fetch('http://localhost:8080/api/albums');
                if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
                const data = await response.json();
                setAlbums(data);
            } catch (err) {
                setError('Failed to load albums. Please try again later.');
            } finally {
                setLoading(false);
            }
        };
        fetchAlbums();
    }, []);

    const filteredAlbums = albums
        .filter(album =>
            album.artist.toLowerCase().includes(artistFilter.toLowerCase()) &&
            album.album.toLowerCase().includes(albumFilter.toLowerCase())
        )
        .sort((a, b) => {
            if (sortOrder === 'alpha') {
                return a.artist.localeCompare(b.artist) || a.album.localeCompare(b.album);
            }
            return sortOrder === 'high' ? b.ranking - a.ranking : a.ranking - b.ranking;
        });

    const clearFilters = () => {
        setArtistFilter('');
        setAlbumFilter('');
        setSortOrder('alpha');
    };

    if (loading) return <div className="loading-message">Loading albums...</div>;
    if (error) return <div className="error-message">{error}</div>;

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

                    {filteredAlbums.map(album => {
                        const safeAlbum = {
                            id: album.id || Date.now(),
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
                    })}
                </div>

                {filteredAlbums.length === 0 && !loading && (
                    <div className="no-results">No albums found matching your filters</div>
                )}
            </div>
        </>
    );
};

export default AlbumGrid;