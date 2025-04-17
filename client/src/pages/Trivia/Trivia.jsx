import './Trivia.css';

export default function Trivia() {
    return (
        <div className="trivia-container">
            {/* Music Panel */}
            <section className="trivia-panel music-panel">
                <div className="panel-overlay"></div>
                <div className="panel-content">
                    <div className="text-block">
                        <h2 className="panel-number">01</h2>
                        <h1 className="panel-title">Music & Bass</h1>
                        <div className="panel-body">
                            <p className="feature-text">Avid bass player and music listener</p>
                            <div className="details-grid">
                                <div className="detail-item">
                                    <h3>Some of my favourite bands</h3>
                                    <p>The Beatles<br/>Blur<br/>Led Zeppelin<br/>Dire Straits<br/>The strokes<br/></p>
                                </div>
                                <div className="detail-item">
                                    <h3>Favourite music styles</h3>
                                    <p>Britpop<br/>classic rock<br/>bass slides<br/>jazz<br/>psychedelic rock<br/>Indie rock</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="image-block">
                        <img src="/trivia-bass.jpg" alt="Bass collection" />
                    </div>
                </div>
            </section>

            {/* Gaming Panel */}
            <section className="trivia-panel gaming-panel">
                <div className="panel-overlay"></div>
                <div className="panel-content reversed">
                    <div className="image-block">
                        <img src="/trivia-overwatch.jpg" alt="Gaming setup" />
                    </div>
                    <div className="text-block">
                        <h2 className="panel-number">02</h2>
                        <h1 className="panel-title">semi Pro</h1>
                        <div className="panel-body">
                            <p className="feature-text">Overwatch Support player</p>
                            <div className="stats-grid">
                                <div className="stat-item">
                                    <span className="stat-number">Captain, Support player</span>
                                    <span className="stat-label">Dortmund ESports</span>
                                </div>
                                <div className="stat-item">
                                    <span className="stat-number">2017-2021</span>
                                    <span className="stat-label">Pro Career Span</span>
                                </div>
                                <div className="stat-item">
                                    <span className="stat-number">#34</span>
                                    <span className="stat-label">Korean Server Support peak</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Travel Panel */}
            <section className="trivia-panel travel-panel">
                <div className="panel-overlay"></div>
                <div className="panel-content">
                    <div className="text-block">
                        <h2 className="panel-number">03</h2>
                        <h1 className="panel-title">Travel experience </h1>
                        <div className="panel-body">
                            <p className="feature-text">China + Europe</p>
                            <div className="location-grid">
                                <div className="location-item">
                                    <h3>Xi'an</h3>
                                    <p>Terracotta Army<br/>Ancient City Walls</p>
                                </div>
                                <div className="location-item">
                                    <h3>Nanjing</h3>
                                    <p>Yangtze River<br/>Ming Xiaoling Mausoleum</p>
                                </div>
                                <div className="location-item">
                                    <h3>Talinn</h3>
                                    <p>Eastern Orthodox churches <br/>City walls</p>
                                </div>
                                <div className="location-item">
                                    <h3>Stockholm</h3>
                                    <p>royal palaces <br/>meatballs?</p>
                                </div>
                                <div className="location-item">
                                    <h3>Berlin</h3>
                                    <p>Berlin Wall <br/>currywurst</p>
                                </div>
                                <div className="location-item">
                                    <h3>Amsterdam</h3>
                                    <p>Cheese <br/>Rivers</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="image-block">
                        <img src="/trivia-china.jpg" alt="China travels" />
                    </div>
                </div>
            </section>
        </div>
    );
}