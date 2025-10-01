// Main entry point - Initializes and starts the Carbon Hero game
(function() {
    'use strict';
    
    console.log('🌍 Carbon Hero - Climate Adventure Game');
    console.log('Starting game initialization...');
    
    // Global game instance
    let game = null;
    
    // Initialize game when DOM is ready
    function initializeGame() {
        try {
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
            
        } catch (error) {
            console.error('❌ Failed to initialize game:', error);
            showErrorMessage('Failed to initialize the game. Please refresh the page and try again.');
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
        `;
        errorDiv.textContent = message;
        
        document.body.appendChild(errorDiv);
        
        // Auto-remove after 5 seconds
        setTimeout(() => {
            if (document.body.contains(errorDiv)) {
                document.body.removeChild(errorDiv);
            }
        }, 5000);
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