# 🌍 Carbon Hero - Climate Adventure Game

An interactive, educational web game that teaches climate science and environmental action through engaging storytelling, quiz challenges, and decision-making scenarios.

## 🎮 Game Overview

Carbon Hero is a story-driven climate education game where players journey through different environments, making choices that impact their carbon footprint and learning real climate science along the way. The game features:

- **Story-Driven Gameplay**: Navigate through home, rural, coastal, polar, and summit environments
- **Interactive Quizzes**: Test your climate knowledge with timed quiz battles
- **Real Climate Data**: Learn from actual scientific facts and research
- **Achievement System**: Earn badges for environmental actions and knowledge mastery
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Accessibility Features**: Keyboard navigation, screen reader support, and colorblind-friendly options

## ✨ Latest Updates (Version 2.0)

### 🖼️ Realistic Imagery
- **High-Quality Photos**: Sourced from Pexels and Unsplash (royalty-free)
- **Environmental Scenes**: Real solar panels, wind turbines, forests, and coastal areas
- **Character Portraits**: Diverse, professional character images
- **Fallback System**: SVG backups ensure game works even if images fail to load

### 🛡️ Robust Error Handling
- **Multiple Failsafes**: Game continues working even if components fail
- **Emergency Mode**: Backup interface appears if main game fails
- **Automatic Retry**: System attempts to recover from errors automatically
- **User Feedback**: Clear error messages and recovery options

### 🚀 Enhanced Loading System
- **Progress Tracking**: Real-time updates on loading status
- **Meaningful Messages**: "Loading realistic images...", "Setting up audio system..."
- **Faster Performance**: Optimized loading sequence
- **Skip Prevention**: No more getting stuck on loading screens

### 🎯 Emergency Features
- **F1 Emergency Reset**: Press F1 to force return to main menu
- **10-Second Failsafe**: Emergency button appears if game doesn't load
- **Fallback Scenes**: Fully functional backup content
- **Browser Console Logging**: Detailed error information for troubleshooting

## 🚀 Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Local web server (XAMPP, WAMP, or similar) for optimal experience

### Installation

1. **Clone or download** this repository to your XAMPP htdocs folder:
   ```
   c:\xampp\htdocs\GitHub\playground\carbon-hero-game\
   ```

2. **Start your local server** (if using XAMPP):
   - Open XAMPP Control Panel
   - Start Apache

3. **Open the game** in your browser:
   ```
   http://localhost/GitHub/playground/carbon-hero-game/
   ```

## 🎯 How to Play

### Basic Controls
- **Mouse/Touch**: Click or tap to interact with game elements
- **Keyboard Shortcuts**:
  - `1-4`: Quick select dialogue choices or quiz answers
  - `Enter/Space`: Continue dialogue
  - `Escape`: Close overlays
  - `M`: Mute/unmute audio
  - `H`: Show help
  - `Ctrl+R`: Reset game (with confirmation)

### Game Flow
1. **Start Adventure**: Begin your climate journey from the main menu
2. **Make Choices**: Each scene presents decisions that affect your carbon score
3. **Take Quizzes**: Answer climate science questions to earn bonuses
4. **Earn Badges**: Unlock achievements for environmental actions
5. **Progress Through Levels**: Advance from local to global climate action

### Scoring System
- **Carbon Score**: Tracks your environmental impact (0-100)
- **Badges**: Earned for specific achievements and knowledge milestones
- **Quiz Performance**: Bonus points for correct answers

## 🏗️ Project Structure

```
carbon-hero-game/
├── index.html              # Main game page
├── css/
│   └── styles.css          # All game styling and animations
├── js/
│   ├── gameData.js         # Game content, scenes, and quiz questions
│   ├── gameEngine.js       # Core game logic and state management
│   ├── sceneManager.js     # Scene loading and visual effects
│   ├── dialogueSystem.js   # Character conversations and choices
│   ├── quizSystem.js       # Quiz battles and knowledge challenges
│   ├── audioManager.js     # Audio and sound effect management
│   └── main.js            # Game initialization and global handlers
├── assets/                 # Audio and image assets (placeholder)
└── README.md              # This file
```

## 🎨 Features

### Educational Content
- **Real Climate Science**: Questions and facts based on scientific research
- **Multiple Topics**: Energy, transportation, forests, renewable energy, climate data
- **Adaptive Learning**: Difficulty adjusts based on player performance

### Game Mechanics
- **Branching Narrative**: Your choices determine the story path
- **Visual Feedback**: Carbon score affects game visuals and outcomes
- **Time Challenges**: Quiz questions have time limits for engagement
- **Progressive Disclosure**: Content unlocks as you advance

### Technical Features
- **Responsive Design**: Works on all screen sizes
- **Accessibility**: WCAG compliant with keyboard navigation
- **Progressive Enhancement**: Graceful fallbacks for older browsers
- **Performance Optimized**: Efficient animations and resource usage

## 🛠️ Customization

### Adding New Scenes
Edit `js/gameData.js` to add new scenes:

```javascript
scenes: {
    newScene: {
        title: "🏭 Industrial Zone",
        description: "Visit a factory to learn about industrial emissions...",
        background: "scene-industrial",
        character: "engineer",
        characterName: "Dr. Factory",
        dialogue: "Welcome to our facility...",
        choices: [
            {
                text: "Install carbon capture technology",
                carbonImpact: 8,
                consequence: "Reduced industrial emissions!",
                nextScene: "nextLevel"
            }
        ]
    }
}
```

### Adding Quiz Questions
Add new questions to the `quizzes` section:

```javascript
quizzes: {
    newTopic: {
        title: "New Topic Challenge",
        questions: [
            {
                question: "Your question here?",
                options: ["Option 1", "Option 2", "Option 3", "Option 4"],
                correct: 0,
                explanation: "Explanation of the correct answer..."
            }
        ]
    }
}
```

### Styling Customization
Modify `css/styles.css` to change:
- Color schemes and themes
- Animation effects
- Layout and typography
- Responsive breakpoints

## 🎵 Audio System

The game includes a sophisticated audio system:
- **Procedural Background Music**: Generated ambient soundscapes
- **Scene-Adaptive Audio**: Music changes based on current environment
- **Sound Effects**: Success, error, and interaction feedback
- **Volume Controls**: Separate controls for music and effects

*Note: Audio files are currently placeholders. Replace with actual audio files for production use.*

## 🌐 Browser Compatibility

- **Chrome/Chromium**: Full support
- **Firefox**: Full support
- **Safari**: Full support (some audio limitations)
- **Edge**: Full support
- **Internet Explorer**: Not supported

## 📱 Mobile Support

The game is fully responsive and supports:
- Touch interactions
- Mobile-optimized layouts
- Reduced motion options
- Battery-conscious animations

## ♿ Accessibility

- **Keyboard Navigation**: Full game playable with keyboard
- **Screen Reader Support**: ARIA labels and live regions
- **High Contrast Mode**: Automatic detection and adaptation
- **Colorblind Support**: Alternative color palettes available
- **Reduced Motion**: Respects user motion preferences

## 🔧 Development

### Debug Tools
Access debug tools in browser console:
```javascript
// Get game instance
window.CarbonHeroDebug.getGame()

// Skip to specific scene
window.CarbonHeroDebug.skipToScene('polar')

// Add badge
window.CarbonHeroDebug.addBadge('tree-planter')

// Set carbon score
window.CarbonHeroDebug.setCarbonScore(75)

// Reset game
window.CarbonHeroDebug.resetGame()
```

### Performance Monitoring
The game includes built-in performance monitoring:
- FPS tracking
- Initialization time measurement
- Memory usage warnings

## 📚 Educational Content Sources

The game's climate science content is based on:
- IPCC Climate Change Reports
- NASA Climate Data
- EPA Environmental Guidelines
- Peer-reviewed climate research
- Educational game design best practices

## 🤝 Contributing

To contribute to this project:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly across browsers
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Climate science educators and researchers
- Environmental education game developers
- Accessibility guidelines and standards
- Open source web technology communities

## 📞 Support

For technical issues or educational content questions:
- Check browser console for error messages
- Ensure local server is running correctly
- Verify all game files are properly loaded
- Test with different browsers if issues persist

---

**Play, Learn, Act** - Every choice counts in the fight against climate change! 🌱