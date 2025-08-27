import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import {
    BookOpen,
    Users,
    Sparkles,
    Download,
    Copy,
    RefreshCw,
    Settings,
    Heart
} from 'lucide-react';
import './App.css';

function App() {
    const [storyline, setStoryline] = useState('');
    const [genre, setGenre] = useState('fantasy');
    const [characterCount, setCharacterCount] = useState(3);
    const [storyLength, setStoryLength] = useState('medium');
    const [generatedStory, setGeneratedStory] = useState(null);
    const [characters, setCharacters] = useState([]);
    const [loading, setLoading] = useState(false);
    const [genres, setGenres] = useState([]);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchGenres();
    }, []);

    const fetchGenres = async () => {
        try {
            const response = await axios.get('/api/genres');
            setGenres(response.data);
        } catch (error) {
            console.error('Error fetching genres:', error);
        }
    };

    const generateStory = async () => {
        if (!storyline.trim()) {
            setError('Please enter a storyline');
            return;
        }

        setLoading(true);
        setError('');
        setGeneratedStory(null);

        try {
            const response = await axios.post('/api/generate-story', {
                storyline,
                genre,
                characterCount,
                storyLength
            });

            setGeneratedStory(response.data.story);
            setCharacters(response.data.characters);
        } catch (error) {
            console.error('Error generating story:', error);
            setError('Failed to generate story. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const copyToClipboard = async () => {
        if (generatedStory) {
            try {
                await navigator.clipboard.writeText(generatedStory);
                alert('Story copied to clipboard!');
            } catch (error) {
                console.error('Failed to copy:', error);
            }
        }
    };

    const downloadStory = () => {
        if (generatedStory) {
            const element = document.createElement('a');
            const file = new Blob([generatedStory], { type: 'text/plain' });
            element.href = URL.createObjectURL(file);
            element.download = `story-${genre}-${Date.now()}.txt`;
            document.body.appendChild(element);
            element.click();
            document.body.removeChild(element);
        }
    };

    const resetForm = () => {
        setStoryline('');
        setGenre('fantasy');
        setCharacterCount(3);
        setStoryLength('medium');
        setGeneratedStory(null);
        setCharacters([]);
        setError('');
    };

    return (
        <div className="App">
            <div className="container">
                <motion.header
                    className="header"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="header-content">
                        <div className="logo">
                            <BookOpen size={32} />
                            <h1>AI Story Generator</h1>
                        </div>
                        <p className="subtitle">Create amazing stories with different characters and genres</p>
                    </div>
                </motion.header>

                <div className="main-content">
                    <motion.div
                        className="story-form card"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <h2><Sparkles size={24} /> Generate Your Story</h2>

                        <div className="input-group">
                            <label htmlFor="storyline">Storyline *</label>
                            <textarea
                                id="storyline"
                                value={storyline}
                                onChange={(e) => setStoryline(e.target.value)}
                                placeholder="Enter your story idea, plot, or scenario..."
                                rows={4}
                            />
                        </div>

                        <div className="form-row">
                            <div className="input-group">
                                <label htmlFor="genre">Genre</label>
                                <select
                                    id="genre"
                                    value={genre}
                                    onChange={(e) => setGenre(e.target.value)}
                                >
                                    {genres.map((g) => (
                                        <option key={g.value} value={g.value}>
                                            {g.name}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="input-group">
                                <label htmlFor="characterCount">Number of Characters</label>
                                <select
                                    id="characterCount"
                                    value={characterCount}
                                    onChange={(e) => setCharacterCount(parseInt(e.target.value))}
                                >
                                    <option value={2}>2 Characters</option>
                                    <option value={3}>3 Characters</option>
                                    <option value={4}>4 Characters</option>
                                    <option value={5}>5 Characters</option>
                                </select>
                            </div>

                            <div className="input-group">
                                <label htmlFor="storyLength">Story Length</label>
                                <select
                                    id="storyLength"
                                    value={storyLength}
                                    onChange={(e) => setStoryLength(e.target.value)}
                                >
                                    <option value="short">Short (500-800 words)</option>
                                    <option value="medium">Medium (1000-1500 words)</option>
                                    <option value="long">Long (2000-3000 words)</option>
                                </select>
                            </div>
                        </div>

                        {error && <div className="error-message">{error}</div>}

                        <div className="form-actions">
                            <button
                                className="btn"
                                onClick={generateStory}
                                disabled={loading || !storyline.trim()}
                            >
                                {loading ? (
                                    <>
                                        <div className="spinner"></div>
                                        Generating Story...
                                    </>
                                ) : (
                                    <>
                                        <Sparkles size={20} />
                                        Generate Story
                                    </>
                                )}
                            </button>

                            <button
                                className="btn btn-secondary"
                                onClick={resetForm}
                                disabled={loading}
                            >
                                <RefreshCw size={20} />
                                Reset
                            </button>
                        </div>
                    </motion.div>

                    {characters.length > 0 && (
                        <motion.div
                            className="characters-section card"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.4 }}
                        >
                            <h3><Users size={24} /> Story Characters</h3>
                            <div className="characters-grid">
                                {characters.map((character, index) => (
                                    <div key={index} className="character-card">
                                        <div className="character-name">{character.name}</div>
                                        <div className="character-role">{character.role}</div>
                                        <div className="character-traits">
                                            <strong>Traits:</strong> {character.traits}
                                        </div>
                                        <div className="character-traits">
                                            <strong>Personality:</strong> {character.personality}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    )}

                    {generatedStory && (
                        <motion.div
                            className="story-result card"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.6 }}
                        >
                            <div className="story-header">
                                <h3><BookOpen size={24} /> Your Generated Story</h3>
                                <div className="story-meta">
                                    <span className={`genre-badge genre-${genre}`}>
                                        {genre.charAt(0).toUpperCase() + genre.slice(1)}
                                    </span>
                                    <span className="story-length">
                                        {storyLength.charAt(0).toUpperCase() + storyLength.slice(1)} Length
                                    </span>
                                </div>
                            </div>

                            <div className="story-content">
                                {generatedStory}
                            </div>

                            <div className="story-actions">
                                <button className="btn" onClick={copyToClipboard}>
                                    <Copy size={20} />
                                    Copy Story
                                </button>
                                <button className="btn btn-secondary" onClick={downloadStory}>
                                    <Download size={20} />
                                    Download
                                </button>
                            </div>
                        </motion.div>
                    )}
                </div>

                <motion.footer
                    className="footer"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.8 }}
                >
                    <p>Made with <Heart size={16} color="#e74c3c" /> using AI and React</p>
                </motion.footer>
            </div>
        </div>
    );
}

export default App;
