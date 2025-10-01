// Scene Manager - Handles scene loading, transitions, and visual effects
class SceneManager {
    constructor(gameEngine) {
        this.gameEngine = gameEngine;
        this.currentScene = null;
        this.sceneContainer = document.getElementById('scene-container');
        this.transitionDuration = 500; // milliseconds
    }

    loadScene(sceneId) {
        console.log(`🎬 Loading scene: ${sceneId}`);
        console.log('Scene container:', this.sceneContainer);
        console.log('Game data:', this.gameEngine.gameData);
        
        const sceneData = this.gameEngine.gameData.scenes[sceneId];
        if (!sceneData) {
            console.error('Scene not found:', sceneId);
            return;
        }

        console.log('Scene data found:', sceneData);
        
        // Perform scene transition
        this.transitionToScene(sceneData, sceneId);
    }

    transitionToScene(sceneData, sceneId) {
        // Fade out current scene
        this.sceneContainer.style.opacity = '0';
        
        setTimeout(() => {
            // Clear container and create new scene
            this.sceneContainer.innerHTML = '';
            this.createSceneElement(sceneData, sceneId);
            
            // Fade in new scene
            this.sceneContainer.style.opacity = '1';
            
            // Start dialogue if available
            if (sceneData.dialogue) {
                setTimeout(() => {
                    this.gameEngine.dialogueSystem.showDialogue(
                        sceneData.character,
                        sceneData.characterName,
                        sceneData.dialogue,
                        sceneData.choices
                    );
                }, 500);
            }
            
            this.currentScene = sceneId;
            
        }, this.transitionDuration);
    }

    createSceneElement(sceneData, sceneId) {
        console.log('Creating scene element for:', sceneId, sceneData);
        
        // Create main scene element
        const sceneElement = document.createElement('div');
        sceneElement.className = `scene ${sceneData.background}`;
        sceneElement.id = `scene-${sceneId}`;
        
        // Apply realistic background image
        if (this.gameEngine.imageManager) {
            this.gameEngine.imageManager.applyImageToScene(sceneElement, sceneId);
        }
        
        console.log('Scene element created:', sceneElement);
        
        // Add background effects based on scene type
        this.addBackgroundEffects(sceneElement, sceneId);
        
        // Create scene content with enhanced styling
        const contentElement = document.createElement('div');
        contentElement.className = 'scene-content';
        contentElement.style.cssText += `
            background: rgba(255, 255, 255, 0.95);
            backdrop-filter: blur(10px);
            border: 2px solid rgba(76, 175, 80, 0.3);
        `;
        
        // Add scene title and description
        const titleElement = document.createElement('h1');
        titleElement.className = 'scene-title';
        titleElement.textContent = sceneData.title;
        titleElement.style.textShadow = '2px 2px 4px rgba(0,0,0,0.3)';
        
        const descriptionElement = document.createElement('p');
        descriptionElement.className = 'scene-description';
        descriptionElement.textContent = sceneData.description;
        
        contentElement.appendChild(titleElement);
        contentElement.appendChild(descriptionElement);
        
        // Add interactive elements based on scene
        this.addSceneInteractives(contentElement, sceneData, sceneId);
        
        sceneElement.appendChild(contentElement);
        this.sceneContainer.appendChild(sceneElement);
        
        console.log('Scene element added to container. Container children:', this.sceneContainer.children.length);
        
        // Trigger scene-specific animations
        this.animateSceneEntry(sceneElement, sceneId);
    }

    addBackgroundEffects(sceneElement, sceneId) {
        switch (sceneId) {
            case 'home':
                this.addHomeEffects(sceneElement);
                break;
            case 'rural':
                this.addRuralEffects(sceneElement);
                break;
            case 'coastal':
                this.addCoastalEffects(sceneElement);
                break;
            case 'polar':
                this.addPolarEffects(sceneElement);
                break;
            case 'summit':
                this.addSummitEffects(sceneElement);
                break;
        }
    }

    addHomeEffects(sceneElement) {
        // Add floating particles representing energy
        const particleContainer = document.createElement('div');
        particleContainer.className = 'particle-container';
        
        for (let i = 0; i < 15; i++) {
            const particle = document.createElement('div');
            particle.className = 'energy-particle';
            particle.style.cssText = `
                position: absolute;
                width: 4px;
                height: 4px;
                background: rgba(255, 215, 0, 0.8);
                border-radius: 50%;
                left: ${Math.random() * 100}%;
                top: ${Math.random() * 100}%;
                animation: float ${3 + Math.random() * 4}s infinite linear;
                animation-delay: ${Math.random() * 2}s;
            `;
            particleContainer.appendChild(particle);
        }
        
        sceneElement.appendChild(particleContainer);
    }

    addRuralEffects(sceneElement) {
        // Add swaying trees animation
        const treesContainer = document.createElement('div');
        treesContainer.className = 'trees-background';
        treesContainer.innerHTML = `
            <div class="tree" style="left: 10%; animation-delay: 0s;">🌳</div>
            <div class="tree" style="left: 25%; animation-delay: 0.5s;">🌲</div>
            <div class="tree" style="left: 40%; animation-delay: 1s;">🌳</div>
            <div class="tree" style="left: 60%; animation-delay: 1.5s;">🌲</div>
            <div class="tree" style="left: 80%; animation-delay: 2s;">🌳</div>
        `;
        
        treesContainer.style.cssText = `
            position: absolute;
            bottom: 20%;
            width: 100%;
            height: 30%;
            pointer-events: none;
        `;
        
        // Add tree swaying animation
        const treeStyle = document.createElement('style');
        treeStyle.textContent = `
            .tree {
                position: absolute;
                bottom: 0;
                font-size: 3rem;
                animation: sway 4s ease-in-out infinite;
                transform-origin: bottom center;
            }
            
            @keyframes sway {
                0%, 100% { transform: rotate(-2deg); }
                50% { transform: rotate(2deg); }
            }
        `;
        document.head.appendChild(treeStyle);
        
        sceneElement.appendChild(treesContainer);
    }

    addCoastalEffects(sceneElement) {
        // Add water wave animation
        const wavesContainer = document.createElement('div');
        wavesContainer.className = 'waves-container';
        
        for (let i = 0; i < 3; i++) {
            const wave = document.createElement('div');
            wave.className = `wave wave-${i + 1}`;
            wave.style.cssText = `
                position: absolute;
                bottom: 0;
                left: 0;
                width: 200%;
                height: 30px;
                background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent);
                border-radius: 50%;
                animation: wave ${3 + i}s ease-in-out infinite;
                animation-delay: ${i * 0.5}s;
            `;
            wavesContainer.appendChild(wave);
        }
        
        // Add wave animation
        const waveStyle = document.createElement('style');
        waveStyle.textContent = `
            @keyframes wave {
                0%, 100% { transform: translateX(-50%) scaleX(1); }
                50% { transform: translateX(-50%) scaleX(1.5); }
            }
        `;
        document.head.appendChild(waveStyle);
        
        sceneElement.appendChild(wavesContainer);
        
        // Add floating sea elements
        this.addFloatingElements(sceneElement, ['🐟', '🐠', '🦈', '🐙'], 'sea-creature');
    }

    addPolarEffects(sceneElement) {
        // Add falling snow
        const snowContainer = document.createElement('div');
        snowContainer.className = 'snow-container';
        
        for (let i = 0; i < 50; i++) {
            const snowflake = document.createElement('div');
            snowflake.className = 'snowflake';
            snowflake.innerHTML = '❄';
            snowflake.style.cssText = `
                position: absolute;
                color: rgba(255, 255, 255, 0.8);
                font-size: ${Math.random() * 10 + 10}px;
                left: ${Math.random() * 100}%;
                animation: snowfall ${5 + Math.random() * 5}s linear infinite;
                animation-delay: ${Math.random() * 5}s;
            `;
            snowContainer.appendChild(snowflake);
        }
        
        // Add snowfall animation
        const snowStyle = document.createElement('style');
        snowStyle.textContent = `
            @keyframes snowfall {
                0% { transform: translateY(-100px) rotate(0deg); }
                100% { transform: translateY(100vh) rotate(360deg); }
            }
        `;
        document.head.appendChild(snowStyle);
        
        sceneElement.appendChild(snowContainer);
        
        // Add polar animals
        this.addFloatingElements(sceneElement, ['🐧', '🐻‍❄️', '🦭'], 'polar-animal');
    }

    addSummitEffects(sceneElement) {
        // Add conference atmosphere with floating icons
        const iconsContainer = document.createElement('div');
        iconsContainer.className = 'conference-icons';
        
        const icons = ['🌍', '🏛️', '📊', '🔬', '⚡', '🌱'];
        icons.forEach((icon, index) => {
            const iconElement = document.createElement('div');
            iconElement.className = 'conference-icon';
            iconElement.innerHTML = icon;
            iconElement.style.cssText = `
                position: absolute;
                font-size: 2rem;
                left: ${(index * 15 + 10)}%;
                top: ${20 + Math.random() * 40}%;
                animation: pulse 3s ease-in-out infinite;
                animation-delay: ${index * 0.5}s;
                opacity: 0.7;
            `;
            iconsContainer.appendChild(iconElement);
        });
        
        sceneElement.appendChild(iconsContainer);
    }

    addFloatingElements(sceneElement, elements, className) {
        const container = document.createElement('div');
        container.className = `${className}-container`;
        
        elements.forEach((element, index) => {
            const floatingElement = document.createElement('div');
            floatingElement.className = className;
            floatingElement.innerHTML = element;
            floatingElement.style.cssText = `
                position: absolute;
                font-size: 1.5rem;
                left: ${Math.random() * 80 + 10}%;
                top: ${Math.random() * 60 + 20}%;
                animation: gentle-float ${4 + Math.random() * 2}s ease-in-out infinite;
                animation-delay: ${index * 0.8}s;
            `;
            container.appendChild(floatingElement);
        });
        
        // Add floating animation if not already added
        if (!document.getElementById('floating-animation')) {
            const floatStyle = document.createElement('style');
            floatStyle.id = 'floating-animation';
            floatStyle.textContent = `
                @keyframes gentle-float {
                    0%, 100% { transform: translateY(0px) rotate(0deg); }
                    50% { transform: translateY(-20px) rotate(5deg); }
                }
                
                @keyframes pulse {
                    0%, 100% { transform: scale(1); }
                    50% { transform: scale(1.1); }
                }
            `;
            document.head.appendChild(floatStyle);
        }
        
        sceneElement.appendChild(container);
    }

    addSceneInteractives(contentElement, sceneData, sceneId) {
        // Add scene-specific interactive elements
        switch (sceneId) {
            case 'home':
                this.addHomeInteractives(contentElement);
                break;
            case 'coastal':
                this.addCoastalInteractives(contentElement);
                break;
            case 'polar':
                this.addPolarInteractives(contentElement);
                break;
            case 'victory':
                this.addVictoryInteractives(contentElement);
                break;
        }
    }

    addHomeInteractives(contentElement) {
        // Add clickable household items
        const interactiveContainer = document.createElement('div');
        interactiveContainer.className = 'interactive-home';
        interactiveContainer.innerHTML = `
            <div class="home-item lightbulb" title="Click to learn about energy-efficient lighting">💡</div>
            <div class="home-item thermostat" title="Click to learn about heating efficiency">🌡️</div>
            <div class="home-item recycling" title="Click to learn about waste reduction">♻️</div>
        `;
        
        // Add click handlers for educational popups
        interactiveContainer.addEventListener('click', (e) => {
            if (e.target.classList.contains('home-item')) {
                this.showEducationalPopup(e.target);
            }
        });
        
        contentElement.appendChild(interactiveContainer);
    }

    addCoastalInteractives(contentElement) {
        // Add sea level indicator
        const seaLevelIndicator = document.createElement('div');
        seaLevelIndicator.className = 'sea-level-indicator';
        seaLevelIndicator.innerHTML = `
            <div class="indicator-label">Sea Level Rise Indicator</div>
            <div class="indicator-bar">
                <div class="current-level" style="height: 30%"></div>
                <div class="projected-level" style="height: 60%; opacity: 0.5"></div>
            </div>
        `;
        contentElement.appendChild(seaLevelIndicator);
    }

    addPolarInteractives(contentElement) {
        // Add temperature gauge
        const tempGauge = document.createElement('div');
        tempGauge.className = 'temperature-gauge';
        tempGauge.innerHTML = `
            <div class="gauge-label">Arctic Temperature Change</div>
            <div class="gauge-display">+2.3°C</div>
            <div class="gauge-description">Above 20th century average</div>
        `;
        contentElement.appendChild(tempGauge);
    }

    addVictoryInteractives(contentElement) {
        // Add achievement summary
        const achievementSummary = document.createElement('div');
        achievementSummary.className = 'achievement-summary';
        
        const totalScore = this.gameEngine.carbonScore;
        const totalBadges = this.gameEngine.badges.length;
        
        achievementSummary.innerHTML = `
            <div class="final-score">
                <h3>🏆 Your Climate Impact</h3>
                <div class="score-item">Carbon Score: ${totalScore}/100</div>
                <div class="score-item">Badges Earned: ${totalBadges}</div>
                <div class="score-item">Environmental Impact: ${this.getImpactDescription(totalScore)}</div>
            </div>
        `;
        
        contentElement.appendChild(achievementSummary);
    }

    showEducationalPopup(element) {
        const popup = document.createElement('div');
        popup.className = 'educational-popup';
        
        let content = '';
        if (element.classList.contains('lightbulb')) {
            content = `
                <h3>💡 Energy-Efficient Lighting</h3>
                <p>LED bulbs use 75% less energy and last 25 times longer than incandescent bulbs!</p>
                <p><strong>Impact:</strong> Switching 5 bulbs saves ~$75/year and prevents 600 lbs of CO₂.</p>
            `;
        } else if (element.classList.contains('thermostat')) {
            content = `
                <h3>🌡️ Smart Heating</h3>
                <p>Lowering thermostat by just 1°C can reduce heating costs by 10%!</p>
                <p><strong>Impact:</strong> Proper heating management saves ~$180/year and 2,000 lbs of CO₂.</p>
            `;
        } else if (element.classList.contains('recycling')) {
            content = `
                <h3>♻️ Waste Reduction</h3>
                <p>Recycling and composting can reduce household waste by up to 75%!</p>
                <p><strong>Impact:</strong> Proper waste management prevents 1,000 lbs of CO₂ annually.</p>
            `;
        }
        
        popup.innerHTML = `
            <div class="popup-content">
                ${content}
                <button class="close-popup">Got it!</button>
            </div>
        `;
        
        popup.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: white;
            padding: 0;
            border-radius: 15px;
            box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
            z-index: 1001;
            max-width: 400px;
            width: 90%;
        `;
        
        // Style popup content
        const popupContent = popup.querySelector('.popup-content');
        popupContent.style.cssText = `
            padding: 2rem;
            text-align: center;
        `;
        
        // Close button handler
        popup.querySelector('.close-popup').addEventListener('click', () => {
            document.body.removeChild(popup);
        });
        
        document.body.appendChild(popup);
    }

    animateSceneEntry(sceneElement, sceneId) {
        // Add entrance animation based on scene type
        sceneElement.style.opacity = '0';
        sceneElement.style.transform = 'scale(0.9)';
        
        // Animate entrance
        setTimeout(() => {
            sceneElement.style.transition = 'all 0.5s ease-out';
            sceneElement.style.opacity = '1';
            sceneElement.style.transform = 'scale(1)';
        }, 100);
        
        // Scene-specific entrance effects
        switch (sceneId) {
            case 'home':
                this.animateHomeEntrance(sceneElement);
                break;
            case 'victory':
                this.animateVictoryEntrance(sceneElement);
                break;
        }
    }

    animateHomeEntrance(sceneElement) {
        // Animate home items appearing one by one
        const homeItems = sceneElement.querySelectorAll('.home-item');
        homeItems.forEach((item, index) => {
            item.style.opacity = '0';
            item.style.transform = 'scale(0)';
            
            setTimeout(() => {
                item.style.transition = 'all 0.3s ease-out';
                item.style.opacity = '1';
                item.style.transform = 'scale(1)';
            }, 500 + index * 200);
        });
    }

    animateVictoryEntrance(sceneElement) {
        // Confetti effect
        this.createConfetti();
    }

    createConfetti() {
        const colors = ['#FFD700', '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4'];
        const confettiContainer = document.createElement('div');
        confettiContainer.className = 'confetti-container';
        confettiContainer.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: 999;
        `;
        
        for (let i = 0; i < 100; i++) {
            const confetti = document.createElement('div');
            confetti.style.cssText = `
                position: absolute;
                width: 10px;
                height: 10px;
                background: ${colors[Math.floor(Math.random() * colors.length)]};
                left: ${Math.random() * 100}%;
                animation: confetti-fall ${2 + Math.random() * 3}s linear forwards;
                animation-delay: ${Math.random() * 2}s;
                transform: rotate(${Math.random() * 360}deg);
            `;
            confettiContainer.appendChild(confetti);
        }
        
        // Add confetti animation
        const confettiStyle = document.createElement('style');
        confettiStyle.textContent = `
            @keyframes confetti-fall {
                0% { transform: translateY(-100px) rotate(0deg); }
                100% { transform: translateY(100vh) rotate(720deg); }
            }
        `;
        document.head.appendChild(confettiStyle);
        
        document.body.appendChild(confettiContainer);
        
        // Remove confetti after animation
        setTimeout(() => {
            document.body.removeChild(confettiContainer);
        }, 5000);
    }

    getImpactDescription(score) {
        if (score >= 80) return "Climate Hero! 🌟";
        if (score >= 60) return "Environmental Leader 🌱";
        if (score >= 40) return "Eco-Conscious Citizen 🌿";
        if (score >= 20) return "Getting Started 🌱";
        return "Room for Improvement 📚";
    }
}

// Add CSS for scene interactives
const sceneStyle = document.createElement('style');
sceneStyle.textContent = `
    .interactive-home {
        display: flex;
        justify-content: space-around;
        margin: 2rem 0;
        flex-wrap: wrap;
        gap: 1rem;
    }
    
    .home-item {
        font-size: 3rem;
        cursor: pointer;
        transition: transform 0.3s ease;
        padding: 1rem;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.2);
    }
    
    .home-item:hover {
        transform: scale(1.2);
    }
    
    .sea-level-indicator {
        background: rgba(255, 255, 255, 0.9);
        padding: 1rem;
        border-radius: 10px;
        margin: 1rem 0;
        text-align: center;
    }
    
    .indicator-bar {
        width: 100%;
        height: 100px;
        background: #87CEEB;
        position: relative;
        border-radius: 5px;
        overflow: hidden;
        margin-top: 0.5rem;
    }
    
    .current-level, .projected-level {
        position: absolute;
        bottom: 0;
        left: 0;
        width: 100%;
        background: #FF6B6B;
        transition: height 1s ease;
    }
    
    .temperature-gauge {
        background: rgba(255, 255, 255, 0.9);
        padding: 1.5rem;
        border-radius: 15px;
        text-align: center;
        margin: 1rem 0;
    }
    
    .gauge-display {
        font-size: 2rem;
        font-weight: bold;
        color: #FF6B6B;
        margin: 0.5rem 0;
    }
    
    .achievement-summary {
        background: rgba(255, 255, 255, 0.9);
        padding: 2rem;
        border-radius: 15px;
        margin: 2rem 0;
    }
    
    .score-item {
        margin: 0.5rem 0;
        font-size: 1.1rem;
        font-weight: 600;
    }
    
    @media (max-width: 768px) {
        .home-item {
            font-size: 2rem;
            padding: 0.5rem;
        }
        
        .interactive-home {
            justify-content: center;
        }
    }
`;
document.head.appendChild(sceneStyle);