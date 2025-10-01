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
        this.imageManager = new ImageManager();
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
        
        console.log('🚀 Starting immediate load sequence...');
        
        // Immediate progress to 100%
        if (loadingProgress) {
            loadingProgress.style.width = '100%';
        }
        
        // Update loading text
        const loadingText = document.querySelector('.loading-content p');
        if (loadingText) {
            loadingText.textContent = 'Ready to save the planet!';
        }
        
        // Transition to main menu immediately
        setTimeout(() => {
            if (loadingScreen) loadingScreen.classList.remove('active');
            if (mainMenu) mainMenu.classList.add('active');
            console.log('✅ Game loaded - main menu visible');
        }, 500); // Minimal delay for smooth transition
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
        console.log('🎮 Starting game immediately...');
        
        this.gameStarted = true;
        this.showScreen('game-screen');
        this.showHUD();
        
        // Create immediate, accessible game content
        this.createImmediateGameContent();
        
        // Update HUD
        this.updateHUD();
        
        // Start audio
        if (this.audioManager) {
            this.audioManager.playBackgroundMusic();
        }
        
        console.log('✅ Game started successfully - should be immediately accessible');
    }
    
    createImmediateGameContent() {
        const sceneContainer = document.getElementById('scene-container');
        if (!sceneContainer) {
            console.error('Scene container not found!');
            return;
        }
        
        // Clear any existing content
        sceneContainer.innerHTML = '';
        
        // Create immediately accessible game content
        sceneContainer.innerHTML = `
            <div class="immediate-game" style="
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: linear-gradient(to bottom, #87CEEB 0%, #98FB98 100%);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 10;
            ">
                <div class="game-content" style="
                    text-align: center;
                    max-width: 800px;
                    width: 90%;
                    padding: 2rem;
                    background: rgba(255, 255, 255, 0.95);
                    border-radius: 20px;
                    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
                    border: 2px solid #4CAF50;
                ">
                    <h1 style="font-size: 2.5rem; margin-bottom: 1rem; color: #2C3E50;">🏠 Welcome Home, Climate Hero!</h1>
                    <p style="font-size: 1.2rem; margin-bottom: 2rem; color: #34495E; line-height: 1.6;">
                        Your climate adventure begins at home! Every choice you make can help save our planet. 
                        Start by choosing an eco-friendly action:
                    </p>
                    
                    <div style="display: flex; flex-direction: column; gap: 1rem; max-width: 500px; margin: 0 auto;">
                        <button onclick="window.CarbonHeroGame.makeChoice('energy')" style="
                            padding: 1.2rem 2rem;
                            font-size: 1.1rem;
                            background: #4CAF50;
                            color: white;
                            border: none;
                            border-radius: 10px;
                            cursor: pointer;
                            transition: all 0.3s;
                            box-shadow: 0 4px 15px rgba(76, 175, 80, 0.3);
                        " onmouseover="this.style.background='#45a049'; this.style.transform='translateY(-2px)'" 
                           onmouseout="this.style.background='#4CAF50'; this.style.transform='translateY(0)'">
                            💡 Switch to LED Bulbs (+10 Carbon Points)
                        </button>
                        
                        <button onclick="window.CarbonHeroGame.makeChoice('transport')" style="
                            padding: 1.2rem 2rem;
                            font-size: 1.1rem;
                            background: #2196F3;
                            color: white;
                            border: none;
                            border-radius: 10px;
                            cursor: pointer;
                            transition: all 0.3s;
                            box-shadow: 0 4px 15px rgba(33, 150, 243, 0.3);
                        " onmouseover="this.style.background='#1976D2'; this.style.transform='translateY(-2px)'" 
                           onmouseout="this.style.background='#2196F3'; this.style.transform='translateY(0)'">
                            🚲 Bike to Work This Week (+15 Carbon Points)
                        </button>
                        
                        <button onclick="window.CarbonHeroGame.makeChoice('quiz')" style="
                            padding: 1.2rem 2rem;
                            font-size: 1.1rem;
                            background: #FF9800;
                            color: white;
                            border: none;
                            border-radius: 10px;
                            cursor: pointer;
                            transition: all 0.3s;
                            box-shadow: 0 4px 15px rgba(255, 152, 0, 0.3);
                        " onmouseover="this.style.background='#F57C00'; this.style.transform='translateY(-2px)'" 
                           onmouseout="this.style.background='#FF9800'; this.style.transform='translateY(0)'">
                            🧠 Take Climate Quiz (+20 Carbon Points)
                        </button>
                        
                        <button onclick="window.CarbonHeroGame.showScreen('main-menu')" style="
                            padding: 1rem 2rem;
                            font-size: 1rem;
                            background: #9E9E9E;
                            color: white;
                            border: none;
                            border-radius: 8px;
                            cursor: pointer;
                            margin-top: 1rem;
                        ">
                            ← Back to Main Menu
                        </button>
                    </div>
                    
                    <div style="margin-top: 2rem; padding: 1rem; background: rgba(76, 175, 80, 0.1); border-radius: 10px;">
                        <p style="color: #4CAF50; font-weight: bold; margin: 0;">
                            🌍 Current Carbon Score: <span id="current-score">${this.carbonScore}</span>/100
                        </p>
                        <p style="color: #666; font-size: 0.9rem; margin: 0.5rem 0 0;">
                            Higher scores mean better environmental impact!
                        </p>
                    </div>
                </div>
            </div>
        `;
        
        console.log('✅ Immediate game content created and should be visible');
    }

    showScreen(screenId) {
        console.log('Showing screen:', screenId);
        
        // Hide all screens
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        
        // Show target screen
        const targetScreen = document.getElementById(screenId);
        if (targetScreen) {
            targetScreen.classList.add('active');
            console.log('Screen activated:', screenId);
        } else {
            console.error('Screen not found:', screenId);
        }
        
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
    
    makeChoice(choiceType) {
        const choices = {
            energy: {
                points: 10,
                message: 'Great choice! LED bulbs use 75% less energy than traditional bulbs and last 25 times longer. You\'re helping reduce electricity demand and carbon emissions!'
            },
            transport: {
                points: 15,
                message: 'Excellent! Biking instead of driving for one week can save about 20 pounds of CO2 emissions. Plus you\'ll get great exercise and save money on gas!'
            },
            quiz: {
                points: 20,
                message: 'Amazing! Learning about climate science helps you make better environmental decisions. Knowledge is power for positive change!'
            }
        };
        
        const choice = choices[choiceType];
        if (choice) {
            // Update score
            this.carbonScore = Math.min(100, this.carbonScore + choice.points);
            this.updateHUD();
            
            // Update score display in game
            const scoreElement = document.getElementById('current-score');
            if (scoreElement) {
                scoreElement.textContent = this.carbonScore;
            }
            
            // Show success message
            alert(`🌟 ${choice.message}\n\n+${choice.points} Carbon Points earned!\nTotal Score: ${this.carbonScore}/100`);
            
            // Save progress
            this.saveGameState();
            
            // Show celebration if high score
            if (this.carbonScore >= 80) {
                setTimeout(() => {
                    alert('🎉 Congratulations! You\'re becoming a true Climate Hero! Your high score shows you understand how to make a positive environmental impact!');
                }, 1000);
            }
        }
    }

    createFallbackScene() {
        console.log('🚨 Creating fallback scene due to loading failure');
        
        const sceneContainer = document.getElementById('scene-container');
        const sceneData = this.gameData.scenes[this.currentScene];
        
        if (!sceneContainer) {
            console.error('Scene container not found!');
            return;
        }
        
        // Create a fully functional fallback scene
        sceneContainer.innerHTML = `
            <div class="scene scene-home" style="
                background: linear-gradient(to bottom, #87CEEB 0%, #98FB98 100%);
                display: flex;
                align-items: center;
                justify-content: center;
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                z-index: 2;
            ">
                <div class="scene-content" style="
                    text-align: center;
                    max-width: 800px;
                    padding: 2rem;
                    background: rgba(255, 255, 255, 0.95);
                    border-radius: 20px;
                    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
                    border: 2px solid #4CAF50;
                ">
                    <h1 style="font-size: 2.5rem; margin-bottom: 1rem; color: #2C3E50;">
                        🏠 ${sceneData ? sceneData.title : 'Welcome, Climate Hero!'}
                    </h1>
                    <p style="font-size: 1.1rem; margin-bottom: 2rem; color: #34495E; line-height: 1.6;">
                        ${sceneData ? sceneData.description : 'Your climate adventure begins here! Every choice you make can help save our planet.'}
                    </p>
                    
                    <!-- Climate Action Buttons -->
                    <div style="display: flex; flex-direction: column; gap: 1rem; max-width: 400px; margin: 0 auto;">
                        <button onclick="window.CarbonHeroGame.handleFallbackChoice('energy')" class="btn btn-primary" style="
                            padding: 1rem 2rem;
                            font-size: 1.1rem;
                            background: #4CAF50;
                            color: white;
                            border: none;
                            border-radius: 10px;
                            cursor: pointer;
                            transition: all 0.3s;
                        ">💡 Learn About Clean Energy</button>
                        
                        <button onclick="window.CarbonHeroGame.handleFallbackChoice('transport')" class="btn btn-secondary" style="
                            padding: 1rem 2rem;
                            font-size: 1.1rem;
                            background: #2196F3;
                            color: white;
                            border: none;
                            border-radius: 10px;
                            cursor: pointer;
                            transition: all 0.3s;
                        ">🚗 Explore Green Transportation</button>
                        
                        <button onclick="window.CarbonHeroGame.handleFallbackChoice('lifestyle')" class="btn btn-secondary" style="
                            padding: 1rem 2rem;
                            font-size: 1.1rem;
                            background: #FF9800;
                            color: white;
                            border: none;
                            border-radius: 10px;
                            cursor: pointer;
                            transition: all 0.3s;
                        ">🌱 Discover Eco-Lifestyle Tips</button>
                    </div>
                    
                    <div style="margin-top: 2rem; padding: 1rem; background: rgba(76, 175, 80, 0.1); border-radius: 10px;">
                        <p style="color: #4CAF50; font-weight: bold;">
                            🌍 Did you know? Small daily changes can reduce your carbon footprint by up to 30%!
                        </p>
                    </div>
                </div>
            </div>
        `;
        
        console.log('✅ Fallback scene created successfully');
    }

    handleFallbackChoice(choice) {
        const messages = {
            energy: {
                title: '💡 Clean Energy Solutions',
                content: 'Solar panels, wind turbines, and LED bulbs can dramatically reduce energy consumption. Even switching to energy-efficient appliances can cut your home energy use by 20-30%!'
            },
            transport: {
                title: '🚗 Green Transportation',
                content: 'Walking, biking, carpooling, or using public transport can reduce transportation emissions by up to 50%. Electric vehicles are becoming more affordable and accessible every year!'
            },
            lifestyle: {
                title: '🌱 Eco-Lifestyle Tips',
                content: 'Reduce, reuse, recycle! Composting, buying local foods, and choosing sustainable products can make a huge impact. Every small action counts toward a healthier planet!'
            }
        };
        
        const choice_data = messages[choice];
        if (choice_data) {
            // Update carbon score
            this.carbonScore += 5;
            this.updateHUD();
            
            // Show educational content
            alert(`${choice_data.title}\n\n${choice_data.content}\n\n+5 Carbon Points earned! 🌟`);
            
            // Add visual feedback
            this.showConsequence(`Great choice! You learned about ${choice}`, 5);
        }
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