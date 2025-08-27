# AI Story Generator

A modern web application that generates creative stories with different characters based on your storyline input. Built with React, Node.js, and OpenAI's GPT-4.
<img width="2880" height="6280" alt="screencapture-localhost-3001-2025-08-27-11_27_34" src="https://github.com/user-attachments/assets/d3764633-7e2a-490c-ac28-2a9a0f16e2e5" />


## ✨ Features

- **Multiple Genres**: Fantasy, Science Fiction, Mystery, Romance, and Adventure
- **Dynamic Characters**: Each genre has unique character templates that are randomly selected
- **Customizable Story Length**: Short (500-800 words), Medium (1000-1500 words), or Long (2000-3000 words)
- **Character Count Control**: Choose from 2-5 characters per story
- **Beautiful UI**: Modern, responsive design with smooth animations
- **Export Options**: Copy to clipboard or download as text file
- **Real-time Generation**: Powered by OpenAI's GPT-4 for high-quality stories

## 🚀 Quick Start

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- OpenAI API key

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ai_story_generator
   ```

2. **Install dependencies**
   ```bash
   npm run install-all
   ```

3. **Set up environment variables**
   ```bash
   cp env.example .env
   ```
   
   Edit `.env` and add your OpenAI API key:
   ```
   OPENAI_API_KEY=your_openai_api_key_here
   PORT=5000
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

   This will start both the backend server (port 5000) and frontend (port 3001).

5. **Open your browser**
   Navigate to `http://localhost:3001`

## 📖 Usage

1. **Enter your storyline**: Describe the plot, scenario, or story idea you want to explore
2. **Select genre**: Choose from Fantasy, Sci-Fi, Mystery, Romance, or Adventure
3. **Choose character count**: Select how many characters (2-5) should be in your story
4. **Pick story length**: Decide on short, medium, or long story format
5. **Generate**: Click "Generate Story" and watch the AI create your story with unique characters
6. **Export**: Copy to clipboard or download the generated story

## 🎭 Character System

Each genre comes with its own set of character templates:

### Fantasy Characters
- **Eldric** - Wise Wizard: Ancient, powerful, mysterious
- **Lyra** - Brave Warrior: Skilled fighter, determined
- **Thorne** - Rogue Thief: Agile, cunning, stealthy
- **Aria** - Noble Princess: Graceful, diplomatic, kind
- **Grimm** - Dark Knight: Brooding, powerful, conflicted

### Sci-Fi Characters
- **Dr. Nova** - Brilliant Scientist: Genius intellect, innovative
- **Commander Vega** - Space Captain: Experienced leader, tactical
- **Cyra** - Android Companion: Advanced AI, learning
- **Zara** - Alien Diplomat: Otherworldly, wise
- **Rex** - Bounty Hunter: Skilled tracker, ruthless

### Mystery Characters
- **Detective Holmes** - Brilliant Detective: Observant, logical, sharp
- **Inspector Gray** - Police Inspector: Experienced, thorough
- **Madame Clair** - Psychic Medium: Mystical, intuitive
- **Professor Black** - Criminal Profiler: Expert analyst, psychological
- **Serena** - Investigative Journalist: Resourceful, determined

### Romance Characters
- **Emma** - Independent Artist: Creative, passionate, free-spirited
- **James** - Successful CEO: Ambitious, driven, protective
- **Sophie** - Bookstore Owner: Literary, romantic, kind
- **Alex** - Adventure Photographer: Daring, artistic, spontaneous
- **Isabella** - Chef: Passionate, nurturing, creative

### Adventure Characters
- **Captain Drake** - Treasure Hunter: Daring, experienced, lucky
- **Maya** - Archaeologist: Knowledgeable, curious, brave
- **Kai** - Martial Artist: Disciplined, skilled, honorable
- **Luna** - Wilderness Guide: Survival expert, nature lover
- **Orion** - Explorer: Fearless, resourceful, determined

## 🛠️ Technology Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **OpenAI API** - AI story generation
- **CORS** - Cross-origin resource sharing

### Frontend
- **React** - UI library
- **Axios** - HTTP client
- **Framer Motion** - Animations
- **Lucide React** - Icons
- **CSS3** - Styling with modern features

## 📁 Project Structure

```
ai_story_generator/
├── server/
│   └── index.js          # Express server with API endpoints
├── client/
│   ├── public/
│   │   └── index.html    # Main HTML file
│   ├── src/
│   │   ├── App.js        # Main React component
│   │   ├── App.css       # Component styles
│   │   ├── index.js      # React entry point
│   │   └── index.css     # Global styles
│   └── package.json      # Frontend dependencies
├── package.json          # Backend dependencies and scripts
├── env.example           # Environment variables template
└── README.md            # This file
```

## 🔧 API Endpoints

- `POST /api/generate-story` - Generate a story with characters
- `GET /api/genres` - Get available genres
- `GET /api/characters/:genre` - Get characters for a specific genre

## 🎨 Customization

### Adding New Genres
1. Add genre to `characterTemplates` in `server/index.js`
2. Add corresponding CSS classes in `client/src/index.css`
3. Update the genre selection in the frontend

### Adding New Characters
1. Add character objects to the appropriate genre in `characterTemplates`
2. Each character should have: `name`, `role`, `traits`, and `personality`

### Modifying Story Generation
1. Edit the prompt template in the `generateStory` endpoint
2. Adjust OpenAI parameters (temperature, max_tokens) for different results

## 🚀 Deployment

### Backend Deployment
1. Set environment variables on your hosting platform
2. Install dependencies: `npm install --production`
3. Start the server: `npm start`

### Frontend Deployment
1. Build the project: `npm run build`
2. Deploy the `build` folder to your hosting service
3. Update the API endpoint URL in production

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- OpenAI for providing the GPT-4 API
- The React and Node.js communities
- All the creative writers who inspired this project

## 🆘 Support

If you encounter any issues or have questions:

1. Check the console for error messages
2. Ensure your OpenAI API key is valid and has sufficient credits
3. Verify all dependencies are installed correctly
4. Check that both frontend and backend servers are running

---

**Happy Storytelling! 📚✨**
