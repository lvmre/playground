// Game Engine - Core game logic and state management
class GameEngine {
    constructor() {
        this.gameData = GameData;
        this.currentScene = 'home';
        this.carbonScore = 50;
        this.badges = [];
        this.gameStarted = false;
        this.audioManager = null;
        
        // Initialize on DOM load
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.init());
        } else {
            this.init();
        }
    }

    init() {
        console.log('🌍 Carbon Hero Game initializing...');
        
        // Initialize managers
        this.audioManager = new AudioManager();
        this.sceneManager = new SceneManager(this);
        this.dialogueSystem = new DialogueSystem(this);
        this.quizSystem = new QuizSystem(this);
        
        // Load saved game state
        this.loadGameState();
        
        // Start loading sequence
        this.startLoading();
        
        // Setup event listeners
        this.setupEventListeners();
        
        console.log('✅ Game initialized successfully');
    }

    startLoading() {
        const loadingProgress = document.querySelector('.loading-progress');
        const loadingScreen = document.getElementById('loading-screen');
        const mainMenu = document.getElementById('main-menu');
        
        let progress = 0;
        const loadingInterval = setInterval(() => {
            progress += Math.random() * 15 + 5; // Random progress between 5-20%
            
            if (progress >= 100) {
                progress = 100;
                clearInterval(loadingInterval);
                
                // Show main menu after loading completes
                setTimeout(() => {
                    loadingScreen.classList.remove('active');
                    mainMenu.classList.add('active');
                }, 500);
            }
            
            loadingProgress.style.width = `${progress}%`;
        }, 300);
    }

    setupEventListeners() {
        // Main menu buttons
        document.getElementById('start-game-btn').addEventListener('click', () => {
            this.startGame();
        });

        document.getElementById('how-to-play-btn').addEventListener('click', () => {
            this.showScreen('how-to-play');
        });

        document.getElementById('settings-btn').addEventListener('click', () => {
            this.showScreen('settings');
        });

        // How to play screen
        document.getElementById('back-to-menu-btn').addEventListener('click', () => {
            this.showScreen('main-menu');
        });

        // Settings screen
        document.getElementById('save-settings-btn').addEventListener('click', () => {
            this.saveSettings();
        });

        document.getElementById('back-from-settings-btn').addEventListener('click', () => {
            this.showScreen('main-menu');
        });

        // Volume control
        document.getElementById('volume-slider').addEventListener('input', (e) => {
            const volume = e.target.value / 100;
            this.audioManager.setVolume(volume);
        });

        // Colorblind mode toggle
        document.getElementById('colorblind-mode').addEventListener('change', (e) => {
            this.toggleColorblindMode(e.target.checked);
        });

        // Difficulty selection
        document.getElementById('difficulty-select').addEventListener('change', (e) => {
            this.gameData.difficulty = e.target.value;
        });

        // Progress overlay continue button
        document.getElementById('continue-adventure-btn').addEventListener('click', () => {
            this.hideProgressOverlay();
        });
    }

    startGame() {
        console.log('🎮 Starting game...');
        this.gameStarted = true;
        this.showScreen('game-screen');
        this.showHUD();
        this.sceneManager.loadScene(this.currentScene);
        this.audioManager.playBackgroundMusic();
    }

    showScreen(screenId) {
        // Hide all screens
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        
        // Show target screen
        document.getElementById(screenId).classList.add('active');
        
        // Update audio based on screen
        if (screenId === 'game-screen') {
            this.audioManager.playBackgroundMusic();
        }
    }

    showHUD() {
        document.getElementById('game-hud').classList.remove('hidden');
        this.updateHUD();
    }

    hideHUD() {
        document.getElementById('game-hud').classList.add('hidden');
    }

    updateHUD() {
        // Update carbon score
        const carbonProgress = document.getElementById('carbon-progress');
        const carbonValue = document.getElementById('carbon-value');
        const percentage = (this.carbonScore / this.gameData.maxCarbonScore) * 100;
        
        carbonProgress.style.width = `${Math.max(0, Math.min(100, percentage))}%`;
        carbonValue.textContent = Math.round(this.carbonScore);
        
        // Update current level
        const currentLevelElement = document.getElementById('current-level');
        const sceneData = this.gameData.scenes[this.currentScene];
        if (sceneData) {
            currentLevelElement.textContent = sceneData.title;
        }
        
        // Update badges
        this.updateBadgesDisplay();
    }

    updateBadgesDisplay() {
        const badgesContainer = document.getElementById('badges-container');
        badgesContainer.innerHTML = '';
        
        this.badges.forEach(badgeId => {
            const badgeData = this.gameData.badgeDefinitions[badgeId];
            if (badgeData) {
                const badgeElement = document.createElement('div');
                badgeElement.className = 'badge';
                badgeElement.innerHTML = badgeData.emoji;
                badgeElement.title = `${badgeData.name}: ${badgeData.description}`;
                badgesContainer.appendChild(badgeElement);
            }
        });
    }

    makeChoice(choiceIndex) {
        const sceneData = this.gameData.scenes[this.currentScene];
        if (!sceneData || !sceneData.choices[choiceIndex]) {
            console.error('Invalid choice:', choiceIndex);
            return;
        }

        const choice = sceneData.choices[choiceIndex];
        
        // Apply carbon impact
        this.carbonScore += choice.carbonImpact;
        this.carbonScore = Math.max(0, Math.min(this.gameData.maxCarbonScore, this.carbonScore));
        
        // Award badge if specified
        if (choice.badge && !this.badges.includes(choice.badge)) {
            this.awardBadge(choice.badge);
        }
        
        // Show consequence
        this.showConsequence(choice.consequence, choice.carbonImpact);
        
        // Play appropriate sound
        if (choice.carbonImpact > 0) {
            this.audioManager.playSuccessSound();
        } else {
            this.audioManager.playErrorSound();
        }
        
        // Update HUD
        this.updateHUD();
        
        // Handle next scene
        setTimeout(() => {
            if (choice.nextScene && choice.nextScene.includes('quiz')) {
                // Start quiz
                this.quizSystem.startQuiz(choice.nextScene);
            } else if (choice.nextScene) {
                // Move to next scene
                this.currentScene = choice.nextScene;
                this.sceneManager.loadScene(this.currentScene);
            }
        }, 2000);
        
        // Save game state
        this.saveGameState();
    }

    awardBadge(badgeId) {
        if (!this.badges.includes(badgeId)) {
            this.badges.push(badgeId);
            this.audioManager.playBadgeSound();
            
            // Show badge notification
            const badgeData = this.gameData.badgeDefinitions[badgeId];
            if (badgeData) {
                this.showBadgeNotification(badgeData);
            }
        }
    }

    showBadgeNotification(badgeData) {
        // Create floating badge notification
        const notification = document.createElement('div');
        notification.className = 'badge-notification';
        notification.innerHTML = `
            <div class="badge-content">
                <span class="badge-emoji">${badgeData.emoji}</span>
                <span class="badge-name">${badgeData.name}</span>
            </div>
        `;
        
        // Add styles
        notification.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: linear-gradient(45deg, #FFD700, #FFA500);
            color: white;
            padding: 1rem 2rem;
            border-radius: 20px;
            font-weight: bold;
            z-index: 1000;
            animation: badgeFloat 3s ease-out forwards;
            box-shadow: 0 10px 30px rgba(255, 215, 0, 0.5);
        `;
        
        document.body.appendChild(notification);
        
        // Remove after animation
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 3000);
    }

    showConsequence(message, carbonImpact) {
        const consequenceElement = document.createElement('div');
        consequenceElement.className = 'consequence-popup';
        consequenceElement.innerHTML = `
            <div class="consequence-content">
                <h3>${carbonImpact > 0 ? '🌱 Positive Impact!' : '⚠️ Consider the Impact'}</h3>
                <p>${message}</p>
                <p><strong>Carbon Impact: ${carbonImpact > 0 ? '+' : ''}${carbonImpact} points</strong></p>
            </div>
        `;
        
        // Style the popup
        consequenceElement.style.cssText = `
            position: fixed;
            top: 20%;
            left: 50%;
            transform: translateX(-50%);
            background: ${carbonImpact > 0 ? 'rgba(76, 175, 80, 0.95)' : 'rgba(255, 152, 0, 0.95)'};
            color: white;
            padding: 1.5rem;
            border-radius: 15px;
            max-width: 400px;
            text-align: center;
            z-index: 1000;
            animation: slideDown 0.5s ease, slideUp 0.5s ease 1.5s forwards;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        `;
        
        document.body.appendChild(consequenceElement);
        
        // Remove after showing
        setTimeout(() => {
            if (document.body.contains(consequenceElement)) {
                document.body.removeChild(consequenceElement);
            }
        }, 2000);
    }

    onQuizComplete(score, topic) {
        console.log(`Quiz completed: ${topic}, Score: ${score}`);
        
        // Award carbon bonus based on performance
        const bonus = Math.floor(score * 2); // 2 points per correct answer
        this.carbonScore += bonus;
        this.carbonScore = Math.max(0, Math.min(this.gameData.maxCarbonScore, this.carbonScore));
        
        // Check for quiz mastery badge
        if (score >= 2) { // Perfect or near-perfect score
            this.awardBadge('quiz-master');
        }
        
        // Show progress overlay
        this.showProgressOverlay(
            'Quiz Complete!',
            `Great job! You earned ${bonus} carbon points. Your knowledge of climate science helps you make better decisions.`,
            []
        );
        
        // Determine next scene based on topic
        const nextSceneMap = {
            'energy_quiz': 'rural',
            'transport_choice': 'rural',
            'forest_quiz': 'coastal',
            'renewable_quiz': 'coastal',
            'climate_quiz': 'polar',
            'data_quiz': 'summit'
        };
        
        const nextScene = nextSceneMap[topic] || 'summit';
        
        // Set up for next scene
        setTimeout(() => {
            this.currentScene = nextScene;
            this.updateHUD();
        }, 1000);
    }

    showProgressOverlay(title, description, newBadges = []) {
        const overlay = document.getElementById('progress-overlay');
        const titleElement = document.getElementById('progress-title');
        const descriptionElement = document.getElementById('progress-description');
        const badgesElement = document.getElementById('new-badges');
        
        titleElement.textContent = title;
        descriptionElement.textContent = description;
        
        // Show new badges
        badgesElement.innerHTML = '';
        newBadges.forEach(badgeId => {
            const badgeData = this.gameData.badgeDefinitions[badgeId];
            if (badgeData) {
                const badgeDiv = document.createElement('div');
                badgeDiv.className = 'new-badge';
                badgeDiv.innerHTML = `${badgeData.emoji} ${badgeData.name}`;
                badgesElement.appendChild(badgeDiv);
            }
        });
        
        overlay.classList.remove('hidden');
    }

    hideProgressOverlay() {
        document.getElementById('progress-overlay').classList.add('hidden');
        
        // Continue to next scene if quiz was completed
        if (this.currentScene !== this.sceneManager.currentScene) {
            this.sceneManager.loadScene(this.currentScene);
        }
    }

    checkVictoryConditions() {
        // Check if player has achieved carbon hero status
        if (this.carbonScore >= 80 && this.badges.length >= 5) {
            this.awardBadge('carbon-hero');
            this.currentScene = 'victory';
            this.sceneManager.loadScene('victory');
        }
    }

    saveSettings() {
        const volume = document.getElementById('volume-slider').value;
        const difficulty = document.getElementById('difficulty-select').value;
        const colorblindMode = document.getElementById('colorblind-mode').checked;
        
        this.gameData.settings = {
            volume: parseInt(volume),
            colorblindMode: colorblindMode
        };
        
        this.gameData.difficulty = difficulty;
        
        // Apply settings
        this.audioManager.setVolume(volume / 100);
        this.toggleColorblindMode(colorblindMode);
        
        // Save to localStorage
        localStorage.setItem('carbonHeroSettings', JSON.stringify(this.gameData.settings));
        localStorage.setItem('carbonHeroDifficulty', difficulty);
        
        // Show confirmation
        this.showConsequence('Settings saved successfully!', 1);
        
        console.log('Settings saved:', this.gameData.settings);
    }

    loadSettings() {
        try {
            const savedSettings = localStorage.getItem('carbonHeroSettings');
            const savedDifficulty = localStorage.getItem('carbonHeroDifficulty');
            
            if (savedSettings) {
                this.gameData.settings = JSON.parse(savedSettings);
                
                // Apply loaded settings to UI
                document.getElementById('volume-slider').value = this.gameData.settings.volume;
                document.getElementById('colorblind-mode').checked = this.gameData.settings.colorblindMode;
            }
            
            if (savedDifficulty) {
                this.gameData.difficulty = savedDifficulty;
                document.getElementById('difficulty-select').value = savedDifficulty;
            }
            
            // Apply settings
            this.audioManager.setVolume(this.gameData.settings.volume / 100);
            this.toggleColorblindMode(this.gameData.settings.colorblindMode);
            
        } catch (error) {
            console.warn('Could not load settings:', error);
        }
    }

    toggleColorblindMode(enabled) {
        if (enabled) {
            document.body.classList.add('colorblind-mode');
        } else {
            document.body.classList.remove('colorblind-mode');
        }
    }

    saveGameState() {
        const gameState = {
            currentScene: this.currentScene,
            carbonScore: this.carbonScore,
            badges: this.badges,
            timestamp: Date.now()
        };
        
        localStorage.setItem('carbonHeroGameState', JSON.stringify(gameState));
    }

    loadGameState() {
        try {
            const savedState = localStorage.getItem('carbonHeroGameState');
            if (savedState) {
                const gameState = JSON.parse(savedState);
                
                // Only load if save is recent (within 24 hours)
                if (Date.now() - gameState.timestamp < 24 * 60 * 60 * 1000) {
                    this.currentScene = gameState.currentScene || 'home';
                    this.carbonScore = gameState.carbonScore || 50;
                    this.badges = gameState.badges || [];
                    
                    console.log('Game state loaded:', gameState);
                }
            }
        } catch (error) {
            console.warn('Could not load game state:', error);
        }
        
        // Load settings
        this.loadSettings();
    }

    resetGame() {
        this.currentScene = 'home';
        this.carbonScore = 50;
        this.badges = [];
        this.gameStarted = false;
        
        // Clear saved state
        localStorage.removeItem('carbonHeroGameState');
        
        // Return to main menu
        this.showScreen('main-menu');
        this.hideHUD();
        
        console.log('Game reset');
    }
}

// Add CSS animations for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes badgeFloat {
        0% { transform: translate(-50%, -50%) scale(0.5); opacity: 0; }
        20% { transform: translate(-50%, -50%) scale(1.2); opacity: 1; }
        40% { transform: translate(-50%, -50%) scale(1); }
        100% { transform: translate(-50%, -80px) scale(1); opacity: 0; }
    }
    
    @keyframes slideDown {
        0% { transform: translateX(-50%) translateY(-100px); opacity: 0; }
        100% { transform: translateX(-50%) translateY(0); opacity: 1; }
    }
    
    @keyframes slideUp {
        0% { transform: translateX(-50%) translateY(0); opacity: 1; }
        100% { transform: translateX(-50%) translateY(-100px); opacity: 0; }
    }
`;
document.head.appendChild(style);