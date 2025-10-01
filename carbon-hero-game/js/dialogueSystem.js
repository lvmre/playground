// Dialogue System - Handles character conversations and choice presentation
class DialogueSystem {
    constructor(gameEngine) {
        this.gameEngine = gameEngine;
        this.dialogueBox = document.getElementById('dialogue-box');
        this.characterImage = document.getElementById('character-image');
        this.characterName = document.getElementById('character-name');
        this.dialogueText = document.getElementById('dialogue-text');
        this.choicesContainer = document.getElementById('dialogue-choices');
        this.continueBtn = document.getElementById('continue-btn');
        
        this.currentChoices = [];
        this.typewriterSpeed = 30; // milliseconds per character
        this.isTyping = false;
        
        this.setupEventListeners();
    }

    setupEventListeners() {
        this.continueBtn.addEventListener('click', () => {
            this.hideDialogue();
        });
    }

    showDialogue(characterId, characterName, text, choices = []) {
        console.log(`💬 Showing dialogue from ${characterName}`);
        
        // Set character portrait with realistic image
        if (this.gameEngine.imageManager) {
            const portraitCSS = this.gameEngine.imageManager.getCharacterPortraitCSS(characterId);
            this.characterImage.style.cssText = portraitCSS;
            this.characterImage.style.display = 'block';
        } else {
            // Fallback to game data images
            const characterImageSrc = this.gameEngine.gameData.characters[characterId];
            if (characterImageSrc) {
                this.characterImage.src = characterImageSrc;
                this.characterImage.alt = characterName;
            }
        }
        
        // Set character name with enhanced styling
        this.characterName.textContent = characterName;
        this.characterName.style.cssText += `
            color: #2C3E50;
            font-weight: bold;
            text-shadow: 1px 1px 2px rgba(0,0,0,0.1);
        `;
        
        // Clear previous content
        this.dialogueText.textContent = '';
        this.choicesContainer.innerHTML = '';
        this.continueBtn.classList.add('hidden');
        
        // Store choices for later
        this.currentChoices = choices;
        
        // Show dialogue box with enhanced styling
        this.dialogueBox.classList.remove('hidden');
        this.dialogueBox.style.cssText += `
            background: rgba(255, 255, 255, 0.98);
            backdrop-filter: blur(15px);
            border-top: 3px solid #4CAF50;
        `;
        
        // Start typewriter effect
        this.typewriterEffect(text, () => {
            // After text is complete, show choices or continue button
            if (choices && choices.length > 0) {
                this.showChoices(choices);
            } else {
                this.continueBtn.classList.remove('hidden');
            }
        });
    }

    typewriterEffect(text, callback) {
        this.isTyping = true;
        let index = 0;
        const words = text.split(' ');
        
        const typeNextWord = () => {
            if (index < words.length) {
                // Add word with space
                const currentText = this.dialogueText.textContent;
                this.dialogueText.textContent = currentText + (index > 0 ? ' ' : '') + words[index];
                index++;
                
                // Continue typing with slight delay
                setTimeout(typeNextWord, this.typewriterSpeed);
            } else {
                // Typing complete
                this.isTyping = false;
                if (callback) callback();
            }
        };
        
        typeNextWord();
    }

    showChoices(choices) {
        console.log('📋 Showing choices:', choices.length);
        
        // Clear previous choices
        this.choicesContainer.innerHTML = '';
        
        choices.forEach((choice, index) => {
            const choiceElement = document.createElement('div');
            choiceElement.className = 'choice-option';
            choiceElement.textContent = choice.text;
            
            // Add carbon impact indicator
            const impactIndicator = document.createElement('span');
            impactIndicator.className = 'impact-indicator';
            const impact = choice.carbonImpact;
            
            if (impact > 0) {
                impactIndicator.innerHTML = ` <span style="color: #4CAF50;">+${impact} 🌱</span>`;
            } else if (impact < 0) {
                impactIndicator.innerHTML = ` <span style="color: #FF6B6B;">${impact} ⚠️</span>`;
            } else {
                impactIndicator.innerHTML = ` <span style="color: #FFC107;">±${impact} ⚖️</span>`;
            }
            
            choiceElement.appendChild(impactIndicator);
            
            // Add click handler
            choiceElement.addEventListener('click', () => {
                this.makeChoice(index);
            });
            
            // Add hover effect for accessibility
            choiceElement.addEventListener('mouseenter', () => {
                this.gameEngine.audioManager.playClickSound();
            });
            
            this.choicesContainer.appendChild(choiceElement);
            
            // Animate choice appearance
            setTimeout(() => {
                choiceElement.style.opacity = '0';
                choiceElement.style.transform = 'translateX(-20px)';
                choiceElement.style.transition = 'all 0.3s ease';
                
                setTimeout(() => {
                    choiceElement.style.opacity = '1';
                    choiceElement.style.transform = 'translateX(0)';
                }, 50);
            }, index * 100);
        });
    }

    makeChoice(choiceIndex) {
        console.log(`✅ Choice made: ${choiceIndex}`);
        
        if (choiceIndex < 0 || choiceIndex >= this.currentChoices.length) {
            console.error('Invalid choice index:', choiceIndex);
            return;
        }
        
        // Highlight selected choice
        const choiceElements = this.choicesContainer.querySelectorAll('.choice-option');
        choiceElements.forEach((element, index) => {
            if (index === choiceIndex) {
                element.style.background = 'rgba(76, 175, 80, 0.8)';
                element.style.borderColor = '#4CAF50';
                element.style.transform = 'translateX(5px)';
            } else {
                element.style.opacity = '0.5';
                element.style.pointerEvents = 'none';
            }
        });
        
        // Hide dialogue after brief delay
        setTimeout(() => {
            this.hideDialogue();
            
            // Process the choice through game engine
            this.gameEngine.makeChoice(choiceIndex);
        }, 1000);
    }

    hideDialogue() {
        console.log('📴 Hiding dialogue');
        this.dialogueBox.classList.add('hidden');
        this.currentChoices = [];
    }

    // Method for quick dialogue without choices (for tutorials/hints)
    showQuickDialogue(characterId, characterName, text, duration = 3000) {
        console.log(`⚡ Quick dialogue from ${characterName}`);
        
        // Create temporary dialogue popup
        const quickDialogue = document.createElement('div');
        quickDialogue.className = 'quick-dialogue';
        quickDialogue.innerHTML = `
            <div class="quick-dialogue-content">
                <img src="${this.gameEngine.gameData.characters[characterId]}" alt="${characterName}" class="quick-portrait">
                <div class="quick-text">
                    <strong>${characterName}:</strong> ${text}
                </div>
            </div>
        `;
        
        // Style the quick dialogue
        quickDialogue.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: rgba(0, 0, 0, 0.9);
            color: white;
            padding: 1rem;
            border-radius: 10px;
            max-width: 300px;
            z-index: 1000;
            animation: slideInRight 0.3s ease, slideOutRight 0.3s ease ${duration - 300}ms forwards;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        `;
        
        document.body.appendChild(quickDialogue);
        
        // Remove after duration
        setTimeout(() => {
            if (document.body.contains(quickDialogue)) {
                document.body.removeChild(quickDialogue);
            }
        }, duration);
    }

    // Tutorial/hint system
    showHint(text, duration = 5000) {
        console.log('💡 Showing hint:', text);
        
        const hint = document.createElement('div');
        hint.className = 'game-hint';
        hint.innerHTML = `
            <div class="hint-content">
                <span class="hint-icon">💡</span>
                <span class="hint-text">${text}</span>
                <button class="hint-close">×</button>
            </div>
        `;
        
        hint.style.cssText = `
            position: fixed;
            bottom: 100px;
            left: 50%;
            transform: translateX(-50%);
            background: linear-gradient(45deg, #667eea, #764ba2);
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 25px;
            z-index: 1000;
            animation: bounceIn 0.5s ease;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
            max-width: 400px;
            text-align: center;
        `;
        
        // Close button handler
        hint.querySelector('.hint-close').addEventListener('click', () => {
            document.body.removeChild(hint);
        });
        
        document.body.appendChild(hint);
        
        // Auto-remove after duration
        setTimeout(() => {
            if (document.body.contains(hint)) {
                hint.style.animation = 'fadeOut 0.3s ease forwards';
                setTimeout(() => {
                    if (document.body.contains(hint)) {
                        document.body.removeChild(hint);
                    }
                }, 300);
            }
        }, duration);
    }

    // Narration system for cutscenes
    showNarration(text, duration = 4000) {
        console.log('📖 Showing narration');
        
        const narration = document.createElement('div');
        narration.className = 'narration-overlay';
        narration.innerHTML = `
            <div class="narration-content">
                <p class="narration-text">${text}</p>
            </div>
        `;
        
        narration.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.8);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 1500;
            animation: fadeIn 0.5s ease;
        `;
        
        // Style narration text
        const narrationText = narration.querySelector('.narration-text');
        narrationText.style.cssText = `
            color: white;
            font-size: 1.5rem;
            text-align: center;
            max-width: 800px;
            padding: 2rem;
            background: rgba(255, 255, 255, 0.1);
            border-radius: 20px;
            backdrop-filter: blur(10px);
            line-height: 1.6;
        `;
        
        document.body.appendChild(narration);
        
        // Remove after duration
        setTimeout(() => {
            narration.style.animation = 'fadeOut 0.5s ease forwards';
            setTimeout(() => {
                if (document.body.contains(narration)) {
                    document.body.removeChild(narration);
                }
            }, 500);
        }, duration);
    }

    // Character emotion system
    setCharacterEmotion(emotion) {
        // Add emotion-based styling to character portrait
        const emotions = {
            happy: 'filter: brightness(1.2) saturate(1.3);',
            worried: 'filter: brightness(0.8) sepia(0.3);',
            excited: 'filter: brightness(1.3) saturate(1.5); animation: bounce 0.5s ease;',
            serious: 'filter: contrast(1.2) brightness(0.9);'
        };
        
        if (emotions[emotion]) {
            this.characterImage.style.cssText = emotions[emotion];
        }
    }

    // Skip typing animation (for accessibility)
    skipTypewriter() {
        if (this.isTyping) {
            // Show complete text immediately
            const completeText = this.dialogueText.textContent;
            this.dialogueText.textContent = completeText;
            this.isTyping = false;
            
            // Show choices or continue button
            if (this.currentChoices && this.currentChoices.length > 0) {
                this.showChoices(this.currentChoices);
            } else {
                this.continueBtn.classList.remove('hidden');
            }
        }
    }
}

// Add CSS animations for dialogue system
const dialogueStyle = document.createElement('style');
dialogueStyle.textContent = `
    .quick-dialogue-content {
        display: flex;
        align-items: center;
        gap: 0.5rem;
    }
    
    .quick-portrait {
        width: 40px;
        height: 40px;
        border-radius: 50%;
        border: 2px solid #4ECDC4;
    }
    
    .quick-text {
        font-size: 0.9rem;
        line-height: 1.4;
    }
    
    .hint-content {
        display: flex;
        align-items: center;
        gap: 0.5rem;
    }
    
    .hint-icon {
        font-size: 1.2rem;
    }
    
    .hint-text {
        flex: 1;
    }
    
    .hint-close {
        background: none;
        border: none;
        color: white;
        font-size: 1.2rem;
        cursor: pointer;
        padding: 0;
        width: 20px;
        height: 20px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 50%;
        transition: background 0.3s ease;
    }
    
    .hint-close:hover {
        background: rgba(255, 255, 255, 0.2);
    }
    
    .impact-indicator {
        font-size: 0.9rem;
        font-weight: bold;
    }
    
    @keyframes slideInRight {
        0% { transform: translateX(100%); }
        100% { transform: translateX(0); }
    }
    
    @keyframes slideOutRight {
        0% { transform: translateX(0); }
        100% { transform: translateX(100%); }
    }
    
    @keyframes bounceIn {
        0% { transform: translateX(-50%) scale(0.3); }
        50% { transform: translateX(-50%) scale(1.05); }
        70% { transform: translateX(-50%) scale(0.9); }
        100% { transform: translateX(-50%) scale(1); }
    }
    
    @keyframes fadeIn {
        0% { opacity: 0; }
        100% { opacity: 1; }
    }
    
    @keyframes fadeOut {
        0% { opacity: 1; }
        100% { opacity: 0; }
    }
    
    @keyframes bounce {
        0%, 20%, 60%, 100% { transform: translateY(0); }
        40% { transform: translateY(-10px); }
        80% { transform: translateY(-5px); }
    }
    
    /* Responsive dialogue adjustments */
    @media (max-width: 768px) {
        .quick-dialogue {
            top: 10px !important;
            right: 10px !important;
            left: 10px !important;
            max-width: none !important;
        }
        
        .narration-text {
            font-size: 1.2rem !important;
            padding: 1.5rem !important;
        }
        
        .game-hint {
            bottom: 80px !important;
            left: 10px !important;
            right: 10px !important;
            transform: none !important;
            max-width: none !important;
        }
    }
    
    /* High contrast mode support */
    @media (prefers-contrast: high) {
        .choice-option {
            border: 2px solid white !important;
        }
        
        .quick-dialogue {
            border: 2px solid white !important;
        }
    }
`;
document.head.appendChild(dialogueStyle);