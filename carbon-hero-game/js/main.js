// Main entry point - Initializes and starts the Carbon Hero game
(function() {
    'use strict';
    
    console.log('🌍 Carbon Hero - Climate Adventure Game');
    console.log('Starting game initialization...');
    
    // Global game instance
    let game = null;
    let initializationAttempts = 0;
    const maxInitAttempts = 3;
    
    // Initialize game when DOM is ready with retry mechanism
    function initializeGame() {
        initializationAttempts++;
        
        try {
            console.log(`🚀 Initialization attempt ${initializationAttempts}/${maxInitAttempts}`);
            
            // Ensure all required classes are available
            if (typeof GameEngine === 'undefined') {
                throw new Error('GameEngine class not found');
            }
            
            // Create game engine instance
            game = new GameEngine();
            
            // Make game accessible globally for debugging
            window.CarbonHeroGame = game;
            
            console.log('✅ Game successfully initialized');
            
            // Add global error handling
            window.addEventListener('error', handleGlobalError);
            window.addEventListener('unhandledrejection', handleUnhandledRejection);
            
            // Add visibility change handler for audio management
            document.addEventListener('visibilitychange', handleVisibilityChange);
            
            // Add keyboard shortcuts
            document.addEventListener('keydown', handleKeyboardShortcuts);
            
            // Add touch/mouse event optimization
            setupInputOptimization();
            
            // Add emergency reset function
            window.resetGame = function() {
                location.reload();
            };
            
        } catch (error) {
            console.error(`❌ Failed to initialize game (attempt ${initializationAttempts}):`, error);
            
            if (initializationAttempts < maxInitAttempts) {
                console.log('🔄 Retrying initialization in 2 seconds...');
                setTimeout(initializeGame, 2000);
            } else {
                showErrorMessage('Failed to initialize the game after multiple attempts. Please refresh the page.');
                createEmergencyInterface();
            }
        }
    }
    
    // Error handling
    function handleGlobalError(event) {
        console.error('Global error:', event.error);
        
        // Don't show error messages for minor issues
        if (event.error && event.error.message && 
            !event.error.message.includes('ResizeObserver') &&
            !event.error.message.includes('Non-Error promise rejection')) {
            
            showErrorMessage('An error occurred. The game will continue, but you may experience issues.');
        }
    }
    
    function handleUnhandledRejection(event) {
        console.warn('Unhandled promise rejection:', event.reason);
        
        // Prevent default browser behavior for non-critical rejections
        if (event.reason && typeof event.reason === 'string' && 
            (event.reason.includes('audio') || event.reason.includes('play'))) {
            event.preventDefault();
        }
    }
    
    function showErrorMessage(message) {
        const errorDiv = document.createElement('div');
        errorDiv.style.cssText = `
            position: fixed;
            top: 20px;
            left: 50%;
            transform: translateX(-50%);
            background: #ff6b6b;
            color: white;
            padding: 1rem 2rem;
            border-radius: 10px;
            z-index: 10000;
            max-width: 400px;
            text-align: center;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
            font-family: Arial, sans-serif;
        `;
        errorDiv.innerHTML = `
            <div>${message}</div>
            <button onclick="location.reload()" style="
                margin-top: 10px;
                padding: 8px 16px;
                background: white;
                color: #ff6b6b;
                border: none;
                border-radius: 5px;
                cursor: pointer;
                font-weight: bold;
            ">🔄 Refresh Game</button>
        `;
        
        document.body.appendChild(errorDiv);
        
        // Auto-remove after 10 seconds
        setTimeout(() => {
            if (document.body.contains(errorDiv)) {
                document.body.removeChild(errorDiv);
            }
        }, 10000);
    }
    
    function createEmergencyInterface() {
        const emergencyDiv = document.createElement('div');
        emergencyDiv.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 9999;
            font-family: Arial, sans-serif;
        `;
        
        emergencyDiv.innerHTML = `
            <div style="text-align: center; max-width: 500px; padding: 2rem;">
                <h1 style="font-size: 3rem; margin-bottom: 1rem;">🌍 Carbon Hero</h1>
                <h2 style="color: #ffeb3b; margin-bottom: 2rem;">Emergency Mode</h2>
                <p style="font-size: 1.2rem; margin-bottom: 2rem; line-height: 1.6;">
                    The game encountered initialization issues. You can try refreshing the page or
                    access the basic climate education content below.
                </p>
                <div style="display: flex; flex-direction: column; gap: 1rem; max-width: 300px; margin: 0 auto;">
                    <button onclick="location.reload()" style="
                        padding: 1rem 2rem;
                        background: #4CAF50;
                        color: white;
                        border: none;
                        border-radius: 10px;
                        font-size: 1.1rem;
                        cursor: pointer;
                        transition: background 0.3s;
                    " onmouseover="this.style.background='#45a049'" onmouseout="this.style.background='#4CAF50'">
                        🔄 Refresh Game
                    </button>
                    <button onclick="showClimateInfo()" style="
                        padding: 1rem 2rem;
                        background: #2196F3;
                        color: white;
                        border: none;
                        border-radius: 10px;
                        font-size: 1.1rem;
                        cursor: pointer;
                        transition: background 0.3s;
                    " onmouseover="this.style.background='#1976D2'" onmouseout="this.style.background='#2196F3'">
                        📚 Climate Education
                    </button>
                </div>
            </div>
        `;
        
        document.body.appendChild(emergencyDiv);
        
        window.showClimateInfo = function() {
            alert(`🌍 Quick Climate Facts:\n\n` +
                  `• Transportation accounts for 29% of US greenhouse gas emissions\n` +
                  `• Buildings use 40% of total energy consumption\n` +
                  `• Renewable energy is now the cheapest power source\n` +
                  `• Small daily actions can reduce your carbon footprint by 20-30%\n\n` +
                  `Visit EPA.gov or IPCC.ch for more information!`);
        };
    }
    
    // Handle page visibility changes (for audio management)
    function handleVisibilityChange() {
        if (!game || !game.audioManager) return;
        
        if (document.hidden) {
            // Page is hidden, pause audio
            game.audioManager.stopBackgroundMusic();
        } else {
            // Page is visible, resume audio if game is active
            if (game.gameStarted && game.audioManager.masterVolume > 0) {
                setTimeout(() => {
                    game.audioManager.playBackgroundMusic();
                }, 500);
            }
        }
    }
    
    // Keyboard shortcuts for accessibility and power users
    function handleKeyboardShortcuts(event) {
        if (!game) return;
        
        // Don't interfere with input fields
        if (event.target.tagName === 'INPUT' || event.target.tagName === 'TEXTAREA') {
            return;
        }
        
        switch (event.key) {
            case 'Escape':
                // Close any open overlays
                if (game.quizSystem && !game.quizSystem.quizBattle.classList.contains('hidden')) {
                    // Don't allow escaping from quiz (would be cheating)
                    break;
                }
                
                // Hide dialogue
                if (game.dialogueSystem && !game.dialogueSystem.dialogueBox.classList.contains('hidden')) {
                    game.dialogueSystem.hideDialogue();
                }
                break;
                
            case 'Enter':
            case ' ':
                // Continue dialogue or confirm choices
                const continueBtn = document.getElementById('continue-btn');
                if (continueBtn && !continueBtn.classList.contains('hidden')) {
                    event.preventDefault();
                    continueBtn.click();
                }
                break;
                
            case '1':
            case '2':
            case '3':
            case '4':
                // Quick choice selection
                const choiceIndex = parseInt(event.key) - 1;
                const choices = document.querySelectorAll('.choice-option');
                if (choices[choiceIndex] && choices[choiceIndex].style.pointerEvents !== 'none') {
                    event.preventDefault();
                    choices[choiceIndex].click();
                }
                
                // Quiz option selection
                const quizOptions = document.querySelectorAll('.quiz-option');
                if (quizOptions[choiceIndex] && quizOptions[choiceIndex].style.pointerEvents !== 'none') {
                    event.preventDefault();
                    quizOptions[choiceIndex].click();
                }
                break;
                
            case 'm':
            case 'M':
                // Mute/unmute audio
                if (game.audioManager) {
                    const currentVolume = game.audioManager.masterVolume;
                    game.audioManager.setVolume(currentVolume > 0 ? 0 : 0.5);
                    
                    // Show feedback
                    const muteStatus = currentVolume > 0 ? 'Muted' : 'Unmuted';
                    game.dialogueSystem.showHint(`🔊 Audio ${muteStatus}`, 1500);
                }
                break;
                
            case 'h':
            case 'H':
                // Show help/controls
                game.dialogueSystem.showHint(
                    '⌨️ Controls: 1-4 for choices, Enter/Space to continue, Esc to close, M to mute',
                    4000
                );
                break;
                
            case 'r':
            case 'R':
                // Reset game (with confirmation)
                if (event.ctrlKey || event.metaKey) {
                    event.preventDefault();
                    if (confirm('Are you sure you want to reset the game? All progress will be lost.')) {
                        game.resetGame();
                    }
                }
                break;
                
            case 'F1':
                // Emergency: Force show main menu
                event.preventDefault();
                if (game) {
                    game.showScreen('main-menu');
                    document.getElementById('emergency-menu').style.display = 'none';
                    console.log('F1 pressed: Forced main menu to show');
                }
                break;
        }
    }
    
    // Optimize touch and mouse events for better performance
    function setupInputOptimization() {
        // Add passive event listeners where possible
        const passiveSupported = checkPassiveSupported();
        
        if (passiveSupported) {
            document.addEventListener('touchstart', () => {}, { passive: true });
            document.addEventListener('touchmove', () => {}, { passive: true });
        }
        
        // Debounce resize events
        let resizeTimeout;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimeout);
            resizeTimeout = setTimeout(() => {
                // Handle responsive layout adjustments
                handleResize();
            }, 250);
        });
    }
    
    function checkPassiveSupported() {
        let passiveSupported = false;
        try {
            const options = {
                get passive() {
                    passiveSupported = true;
                    return false;
                }
            };
            window.addEventListener('test', null, options);
            window.removeEventListener('test', null, options);
        } catch (err) {
            passiveSupported = false;
        }
        return passiveSupported;
    }
    
    function handleResize() {
        // Adjust UI elements for different screen sizes
        const gameContainer = document.getElementById('game-container');
        if (!gameContainer) return;
        
        const width = window.innerWidth;
        const height = window.innerHeight;
        
        // Adjust font sizes for very small screens
        if (width < 480) {
            document.body.style.fontSize = '14px';
        } else if (width < 768) {
            document.body.style.fontSize = '15px';
        } else {
            document.body.style.fontSize = '16px';
        }
        
        // Ensure game container fits viewport
        gameContainer.style.height = `${height}px`;
        
        // Notify game systems of resize
        if (game && game.sceneManager) {
            // Scene manager could adjust layouts
            console.log('🔄 Handling resize:', { width, height });
        }
    }
    
    // Performance monitoring (optional, for development)
    function setupPerformanceMonitoring() {
        if (window.performance && window.performance.mark) {
            performance.mark('game-init-start');
            
            // Monitor frame rate
            let frameCount = 0;
            let lastTime = performance.now();
            
            function measureFPS() {
                frameCount++;
                const currentTime = performance.now();
                
                if (currentTime >= lastTime + 1000) {
                    const fps = Math.round((frameCount * 1000) / (currentTime - lastTime));
                    
                    // Only log if FPS is concerning
                    if (fps < 30) {
                        console.warn(`⚠️ Low FPS detected: ${fps}`);
                    }
                    
                    frameCount = 0;
                    lastTime = currentTime;
                }
                
                requestAnimationFrame(measureFPS);
            }
            
            // Start monitoring after game loads
            setTimeout(() => {
                performance.mark('game-init-end');
                performance.measure('game-init', 'game-init-start', 'game-init-end');
                
                const measure = performance.getEntriesByName('game-init')[0];
                console.log(`⚡ Game initialization took: ${measure.duration.toFixed(2)}ms`);
                
                // Start FPS monitoring
                requestAnimationFrame(measureFPS);
            }, 1000);
        }
    }
    
    // Game state persistence helpers
    function setupStatePersistence() {
        // Auto-save game state periodically
        setInterval(() => {
            if (game && game.gameStarted) {
                game.saveGameState();
            }
        }, 30000); // Every 30 seconds
        
        // Save on page unload
        window.addEventListener('beforeunload', () => {
            if (game && game.gameStarted) {
                game.saveGameState();
            }
        });
    }
    
    // Accessibility enhancements
    function setupAccessibility() {
        // Add skip to content link
        const skipLink = document.createElement('a');
        skipLink.href = '#game-screen';
        skipLink.textContent = 'Skip to game content';
        skipLink.className = 'skip-link';
        skipLink.style.cssText = `
            position: absolute;
            top: -40px;
            left: 6px;
            background: #000;
            color: #fff;
            padding: 8px;
            z-index: 10000;
            text-decoration: none;
            border-radius: 4px;
            transition: top 0.3s;
        `;
        
        skipLink.addEventListener('focus', () => {
            skipLink.style.top = '6px';
        });
        
        skipLink.addEventListener('blur', () => {
            skipLink.style.top = '-40px';
        });
        
        document.body.insertBefore(skipLink, document.body.firstChild);
        
        // Add ARIA live region for dynamic announcements
        const liveRegion = document.createElement('div');
        liveRegion.setAttribute('aria-live', 'polite');
        liveRegion.setAttribute('aria-atomic', 'true');
        liveRegion.className = 'sr-only';
        liveRegion.style.cssText = `
            position: absolute;
            width: 1px;
            height: 1px;
            padding: 0;
            margin: -1px;
            overflow: hidden;
            clip: rect(0, 0, 0, 0);
            white-space: nowrap;
            border: 0;
        `;
        document.body.appendChild(liveRegion);
        
        // Make live region accessible to game systems
        window.announceToScreenReader = (message) => {
            liveRegion.textContent = message;
        };
    }
    
    // Initialize everything when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            initializeGame();
            setupPerformanceMonitoring();
            setupStatePersistence();
            setupAccessibility();
        });
    } else {
        // DOM is already loaded
        initializeGame();
        setupPerformanceMonitoring();
        setupStatePersistence();
        setupAccessibility();
    }
    
    // Export for debugging
    window.CarbonHeroDebug = {
        getGame: () => game,
        resetGame: () => game?.resetGame(),
        getAudioStatus: () => game?.audioManager?.getStatus(),
        skipToScene: (sceneId) => {
            if (game) {
                game.currentScene = sceneId;
                game.sceneManager.loadScene(sceneId);
            }
        },
        addBadge: (badgeId) => game?.awardBadge(badgeId),
        setCarbonScore: (score) => {
            if (game) {
                game.carbonScore = score;
                game.updateHUD();
            }
        }
    };
    
    console.log('🎮 Carbon Hero main script loaded. Debug tools available at window.CarbonHeroDebug');
    
})();