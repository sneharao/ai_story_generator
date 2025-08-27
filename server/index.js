const express = require('express');
const cors = require('cors');
const OpenAI = require('openai');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Initialize OpenAI
const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

// Character templates for different story types
const characterTemplates = {
    fantasy: [
        { name: "Eldric", role: "Wise Wizard", traits: "Ancient, powerful, mysterious", personality: "Wise and contemplative" },
        { name: "Lyra", role: "Brave Warrior", traits: "Skilled fighter, determined", personality: "Courageous and loyal" },
        { name: "Thorne", role: "Rogue Thief", traits: "Agile, cunning, stealthy", personality: "Clever and resourceful" },
        { name: "Aria", role: "Noble Princess", traits: "Graceful, diplomatic, kind", personality: "Compassionate and strong-willed" },
        { name: "Grimm", role: "Dark Knight", traits: "Brooding, powerful, conflicted", personality: "Complex and tormented" }
    ],
    scifi: [
        { name: "Dr. Nova", role: "Brilliant Scientist", traits: "Genius intellect, innovative", personality: "Curious and analytical" },
        { name: "Commander Vega", role: "Space Captain", traits: "Experienced leader, tactical", personality: "Decisive and protective" },
        { name: "Cyra", role: "Android Companion", traits: "Advanced AI, learning", personality: "Inquisitive and loyal" },
        { name: "Zara", role: "Alien Diplomat", traits: "Otherworldly, wise", personality: "Peaceful and understanding" },
        { name: "Rex", role: "Bounty Hunter", traits: "Skilled tracker, ruthless", personality: "Determined and pragmatic" }
    ],
    mystery: [
        { name: "Detective Holmes", role: "Brilliant Detective", traits: "Observant, logical, sharp", personality: "Analytical and persistent" },
        { name: "Inspector Gray", role: "Police Inspector", traits: "Experienced, thorough", personality: "Dedicated and methodical" },
        { name: "Madame Clair", role: "Psychic Medium", traits: "Mystical, intuitive", personality: "Mysterious and insightful" },
        { name: "Professor Black", role: "Criminal Profiler", traits: "Expert analyst, psychological", personality: "Intense and focused" },
        { name: "Serena", role: "Investigative Journalist", traits: "Resourceful, determined", personality: "Tenacious and curious" }
    ],
    romance: [
        { name: "Emma", role: "Independent Artist", traits: "Creative, passionate, free-spirited", personality: "Warm and expressive" },
        { name: "James", role: "Successful CEO", traits: "Ambitious, driven, protective", personality: "Confident and caring" },
        { name: "Sophie", role: "Bookstore Owner", traits: "Literary, romantic, kind", personality: "Gentle and dreamy" },
        { name: "Alex", role: "Adventure Photographer", traits: "Daring, artistic, spontaneous", personality: "Bold and romantic" },
        { name: "Isabella", role: "Chef", traits: "Passionate, nurturing, creative", personality: "Warm and sensual" }
    ],
    adventure: [
        { name: "Captain Drake", role: "Treasure Hunter", traits: "Daring, experienced, lucky", personality: "Bold and adventurous" },
        { name: "Maya", role: "Archaeologist", traits: "Knowledgeable, curious, brave", personality: "Intellectual and courageous" },
        { name: "Kai", role: "Martial Artist", traits: "Disciplined, skilled, honorable", personality: "Focused and principled" },
        { name: "Luna", role: "Wilderness Guide", traits: "Survival expert, nature lover", personality: "Free-spirited and wise" },
        { name: "Orion", role: "Explorer", traits: "Fearless, resourceful, determined", personality: "Bold and persistent" }
    ]
};

// Helper function to get random characters
function getRandomCharacters(genre, count = 3) {
    const characters = characterTemplates[genre] || characterTemplates.fantasy;
    const shuffled = characters.sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count);
}

// Generate story endpoint
app.post('/api/generate-story', async (req, res) => {
    try {
        const { storyline, genre = 'fantasy', characterCount = 3, storyLength = 'medium' } = req.body;

        if (!storyline) {
            return res.status(400).json({ error: 'Storyline is required' });
        }

        // Get random characters for the selected genre
        const characters = getRandomCharacters(genre, characterCount);

        // Create character descriptions
        const characterDescriptions = characters.map(char =>
            `${char.name} - ${char.role}: ${char.traits}. Personality: ${char.personality}`
        ).join('\n');

        // Determine story length
        const lengthWords = {
            'short': '500-800',
            'medium': '1000-1500',
            'long': '2000-3000'
        };

        const prompt = `Create an engaging ${genre} story based on this storyline: "${storyline}"

Characters:
${characterDescriptions}

Requirements:
- Write a ${lengthWords[storyLength]} word story
- Incorporate all the provided characters naturally
- Make the story engaging and well-paced
- Include dialogue and descriptive scenes
- Ensure the storyline you provided is the central plot
- Write in a professional, creative writing style

Please format the story with proper paragraphs and structure.`;

        const completion = await openai.chat.completions.create({
            model: "gpt-4",
            messages: [
                {
                    role: "system",
                    content: "You are a creative writing expert specializing in genre fiction. Create engaging, well-structured stories with compelling characters and vivid descriptions."
                },
                {
                    role: "user",
                    content: prompt
                }
            ],
            max_tokens: 4000,
            temperature: 0.8,
        });

        const generatedStory = completion.choices[0].message.content;

        res.json({
            story: generatedStory,
            characters: characters,
            genre: genre,
            storyline: storyline
        });

    } catch (error) {
        console.error('Error generating story:', error);
        res.status(500).json({ error: 'Failed to generate story' });
    }
});

// Get available genres
app.get('/api/genres', (req, res) => {
    const genres = Object.keys(characterTemplates).map(genre => ({
        name: genre.charAt(0).toUpperCase() + genre.slice(1),
        value: genre,
        characterCount: characterTemplates[genre].length
    }));
    res.json(genres);
});

// Get characters for a specific genre
app.get('/api/characters/:genre', (req, res) => {
    const { genre } = req.params;
    const characters = characterTemplates[genre] || characterTemplates.fantasy;
    res.json(characters);
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
