// Audio Manager - Handles all game audio including music, sound effects, and adaptive audio
class AudioManager {
    constructor() {
        this.audioContext = null;
        this.masterVolume = 0.5;
        this.musicVolume = 0.3;
        this.effectsVolume = 0.7;
        
        this.backgroundMusic = null;
        this.currentTrack = null;
        this.soundEffects = new Map();
        
        this.isInitialized = false;
        this.isMusicPlaying = false;
        
        this.init();
    }

    async init() {
        console.log('🎵 Initializing Audio Manager...');
        
        try {
            // Initialize Web Audio API (if available)
            if (window.AudioContext || window.webkitAudioContext) {
                this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
            }
            
            // Load audio elements
            this.loadAudioElements();
            
            // Create placeholder audio for demo (since we don't have actual audio files)
            this.createPlaceholderAudio();
            
            this.isInitialized = true;
            console.log('✅ Audio Manager initialized');
            
        } catch (error) {
            console.warn('⚠️ Audio initialization failed:', error);
            this.isInitialized = false;
        }
    }

    loadAudioElements() {
        // Get audio elements from HTML
        this.backgroundMusic = document.getElementById('background-music');
        
        // Configure background music
        if (this.backgroundMusic) {
            this.backgroundMusic.volume = this.musicVolume * this.masterVolume;
            this.backgroundMusic.loop = true;
            
            // Handle music events
            this.backgroundMusic.addEventListener('ended', () => {
                this.isMusicPlaying = false;
            });
            
            this.backgroundMusic.addEventListener('error', (e) => {
                console.warn('Background music error:', e);
            });
        }
        
        // Load sound effects
        const soundIds = ['success-sound', 'error-sound'];
        soundIds.forEach(id => {
            const element = document.getElementById(id);
            if (element) {
                element.volume = this.effectsVolume * this.masterVolume;
                this.soundEffects.set(id, element);
            }
        });
    }

    createPlaceholderAudio() {
        // Create placeholder audio using Web Audio API for demo purposes
        if (!this.audioContext) return;
        
        // Create background music placeholder
        this.createBackgroundMusicLoop();
        
        // Create sound effect placeholders
        this.createSoundEffects();
    }

    createBackgroundMusicLoop() {
        if (!this.audioContext) return;
        
        // Create a simple ambient background tone
        this.createAmbientLoop();
    }

    createAmbientLoop() {
        // Create a peaceful ambient loop using oscillators
        const createOscillator = (frequency, type, gain) => {
            const oscillator = this.audioContext.createOscillator();
            const gainNode = this.audioContext.createGain();
            
            oscillator.type = type;
            oscillator.frequency.setValueAtTime(frequency, this.audioContext.currentTime);
            
            gainNode.gain.setValueAtTime(gain * this.musicVolume * this.masterVolume, this.audioContext.currentTime);
            
            oscillator.connect(gainNode);
            gainNode.connect(this.audioContext.destination);
            
            return { oscillator, gainNode };
        };
        
        // Store for later cleanup
        this.ambientOscillators = [];
    }

    createSoundEffects() {
        if (!this.audioContext) return;
        
        // Create success sound (pleasant chime)
        this.createSuccessSound = () => {
            const oscillator = this.audioContext.createOscillator();
            const gainNode = this.audioContext.createGain();
            
            oscillator.type = 'sine';
            oscillator.frequency.setValueAtTime(523.25, this.audioContext.currentTime); // C5
            oscillator.frequency.exponentialRampToValueAtTime(783.99, this.audioContext.currentTime + 0.3); // G5
            
            gainNode.gain.setValueAtTime(0, this.audioContext.currentTime);
            gainNode.gain.linearRampToValueAtTime(this.effectsVolume * this.masterVolume * 0.3, this.audioContext.currentTime + 0.01);
            gainNode.gain.exponentialRampToValueAtTime(0.001, this.audioContext.currentTime + 0.5);
            
            oscillator.connect(gainNode);
            gainNode.connect(this.audioContext.destination);
            
            oscillator.start();
            oscillator.stop(this.audioContext.currentTime + 0.5);
        };
        
        // Create error sound (gentle warning)
        this.createErrorSound = () => {
            const oscillator = this.audioContext.createOscillator();
            const gainNode = this.audioContext.createGain();
            
            oscillator.type = 'triangle';
            oscillator.frequency.setValueAtTime(220, this.audioContext.currentTime); // A3
            oscillator.frequency.linearRampToValueAtTime(196, this.audioContext.currentTime + 0.2); // G3
            
            gainNode.gain.setValueAtTime(0, this.audioContext.currentTime);
            gainNode.gain.linearRampToValueAtTime(this.effectsVolume * this.masterVolume * 0.2, this.audioContext.currentTime + 0.01);
            gainNode.gain.exponentialRampToValueAtTime(0.001, this.audioContext.currentTime + 0.3);
            
            oscillator.connect(gainNode);
            gainNode.connect(this.audioContext.destination);
            
            oscillator.start();
            oscillator.stop(this.audioContext.currentTime + 0.3);
        };
        
        // Create click sound (subtle feedback)
        this.createClickSound = () => {
            const oscillator = this.audioContext.createOscillator();
            const gainNode = this.audioContext.createGain();
            
            oscillator.type = 'square';
            oscillator.frequency.setValueAtTime(800, this.audioContext.currentTime);
            
            gainNode.gain.setValueAtTime(0, this.audioContext.currentTime);
            gainNode.gain.linearRampToValueAtTime(this.effectsVolume * this.masterVolume * 0.1, this.audioContext.currentTime + 0.001);
            gainNode.gain.exponentialRampToValueAtTime(0.001, this.audioContext.currentTime + 0.05);
            
            oscillator.connect(gainNode);
            gainNode.connect(this.audioContext.destination);
            
            oscillator.start();
            oscillator.stop(this.audioContext.currentTime + 0.05);
        };
        
        // Create badge sound (celebration)
        this.createBadgeSound = () => {
            // Create a celebratory ascending arpeggio
            const frequencies = [523.25, 659.25, 783.99, 1046.5]; // C-E-G-C major chord
            
            frequencies.forEach((freq, index) => {
                setTimeout(() => {
                    const oscillator = this.audioContext.createOscillator();
                    const gainNode = this.audioContext.createGain();
                    
                    oscillator.type = 'sine';
                    oscillator.frequency.setValueAtTime(freq, this.audioContext.currentTime);
                    
                    gainNode.gain.setValueAtTime(0, this.audioContext.currentTime);
                    gainNode.gain.linearRampToValueAtTime(this.effectsVolume * this.masterVolume * 0.2, this.audioContext.currentTime + 0.01);
                    gainNode.gain.exponentialRampToValueAtTime(0.001, this.audioContext.currentTime + 0.3);
                    
                    oscillator.connect(gainNode);
                    gainNode.connect(this.audioContext.destination);
                    
                    oscillator.start();
                    oscillator.stop(this.audioContext.currentTime + 0.3);
                }, index * 100);
            });
        };
    }

    playBackgroundMusic() {
        if (!this.isInitialized) return;
        
        console.log('🎵 Playing background music');
        
        // Resume audio context if suspended (browser autoplay policy)
        if (this.audioContext && this.audioContext.state === 'suspended') {
            this.audioContext.resume();
        }
        
        // Try to play HTML audio element first
        if (this.backgroundMusic && !this.isMusicPlaying) {
            this.backgroundMusic.play().catch(error => {
                console.warn('Could not play background music:', error);
                // Fallback to procedural audio
                this.playProceduralMusic();
            });
            this.isMusicPlaying = true;
        } else {
            // Use procedural audio
            this.playProceduralMusic();
        }
    }

    playProceduralMusic() {
        if (!this.audioContext) return;
        
        // Create a simple ambient soundscape
        this.stopProceduralMusic(); // Stop any existing music
        
        // Low frequency pad
        const lowPad = this.audioContext.createOscillator();
        const lowGain = this.audioContext.createGain();
        
        lowPad.type = 'sine';
        lowPad.frequency.setValueAtTime(110, this.audioContext.currentTime); // A2
        lowGain.gain.setValueAtTime(this.musicVolume * this.masterVolume * 0.1, this.audioContext.currentTime);
        
        lowPad.connect(lowGain);
        lowGain.connect(this.audioContext.destination);
        
        // Mid frequency pad
        const midPad = this.audioContext.createOscillator();
        const midGain = this.audioContext.createGain();
        
        midPad.type = 'triangle';
        midPad.frequency.setValueAtTime(220, this.audioContext.currentTime); // A3
        midGain.gain.setValueAtTime(this.musicVolume * this.masterVolume * 0.05, this.audioContext.currentTime);
        
        midPad.connect(midGain);
        midGain.connect(this.audioContext.destination);
        
        // Store oscillators for cleanup
        this.ambientOscillators = [
            { oscillator: lowPad, gain: lowGain },
            { oscillator: midPad, gain: midGain }
        ];
        
        // Start oscillators
        lowPad.start();
        midPad.start();
        
        this.isMusicPlaying = true;
    }

    stopBackgroundMusic() {
        console.log('🔇 Stopping background music');
        
        if (this.backgroundMusic) {
            this.backgroundMusic.pause();
            this.backgroundMusic.currentTime = 0;
        }
        
        this.stopProceduralMusic();
        this.isMusicPlaying = false;
    }

    stopProceduralMusic() {
        if (this.ambientOscillators) {
            this.ambientOscillators.forEach(({ oscillator, gain }) => {
                try {
                    gain.gain.exponentialRampToValueAtTime(0.001, this.audioContext.currentTime + 0.5);
                    oscillator.stop(this.audioContext.currentTime + 0.5);
                } catch (error) {
                    // Oscillator might already be stopped
                }
            });
            this.ambientOscillators = [];
        }
    }

    playSuccessSound() {
        if (!this.isInitialized) return;
        
        const successAudio = this.soundEffects.get('success-sound');
        if (successAudio) {
            successAudio.currentTime = 0;
            successAudio.play().catch(() => {
                // Fallback to procedural sound
                if (this.createSuccessSound) this.createSuccessSound();
            });
        } else if (this.createSuccessSound) {
            this.createSuccessSound();
        }
    }

    playErrorSound() {
        if (!this.isInitialized) return;
        
        const errorAudio = this.soundEffects.get('error-sound');
        if (errorAudio) {
            errorAudio.currentTime = 0;
            errorAudio.play().catch(() => {
                // Fallback to procedural sound
                if (this.createErrorSound) this.createErrorSound();
            });
        } else if (this.createErrorSound) {
            this.createErrorSound();
        }
    }

    playClickSound() {
        if (!this.isInitialized) return;
        
        if (this.createClickSound) {
            this.createClickSound();
        }
    }

    playBadgeSound() {
        if (!this.isInitialized) return;
        
        if (this.createBadgeSound) {
            this.createBadgeSound();
        }
    }

    setVolume(volume) {
        this.masterVolume = Math.max(0, Math.min(1, volume));
        console.log(`🔊 Volume set to: ${Math.round(this.masterVolume * 100)}%`);
        
        // Update HTML audio elements
        if (this.backgroundMusic) {
            this.backgroundMusic.volume = this.musicVolume * this.masterVolume;
        }
        
        this.soundEffects.forEach(audio => {
            audio.volume = this.effectsVolume * this.masterVolume;
        });
        
        // Update procedural audio
        if (this.ambientOscillators) {
            this.ambientOscillators.forEach(({ gain }) => {
                if (gain && gain.gain) {
                    gain.gain.setValueAtTime(this.musicVolume * this.masterVolume * 0.1, this.audioContext.currentTime);
                }
            });
        }
    }

    setMusicVolume(volume) {
        this.musicVolume = Math.max(0, Math.min(1, volume));
        
        if (this.backgroundMusic) {
            this.backgroundMusic.volume = this.musicVolume * this.masterVolume;
        }
    }

    setEffectsVolume(volume) {
        this.effectsVolume = Math.max(0, Math.min(1, volume));
        
        this.soundEffects.forEach(audio => {
            audio.volume = this.effectsVolume * this.masterVolume;
        });
    }

    // Adaptive audio based on game state
    adaptAudioToScene(sceneId) {
        if (!this.isInitialized) return;
        
        console.log(`🎭 Adapting audio for scene: ${sceneId}`);
        
        // Adjust music characteristics based on scene
        switch (sceneId) {
            case 'home':
                this.setSceneAmbience('peaceful');
                break;
            case 'rural':
                this.setSceneAmbience('natural');
                break;
            case 'coastal':
                this.setSceneAmbience('oceanic');
                break;
            case 'polar':
                this.setSceneAmbience('arctic');
                break;
            case 'summit':
                this.setSceneAmbience('dramatic');
                break;
            case 'victory':
                this.setSceneAmbience('triumphant');
                break;
        }
    }

    setSceneAmbience(type) {
        if (!this.audioContext) return;
        
        // Stop current procedural music
        this.stopProceduralMusic();
        
        // Create scene-specific ambience
        switch (type) {
            case 'peaceful':
                this.createPeacefulAmbience();
                break;
            case 'natural':
                this.createNaturalAmbience();
                break;
            case 'oceanic':
                this.createOceanicAmbience();
                break;
            case 'arctic':
                this.createArcticAmbience();
                break;
            case 'dramatic':
                this.createDramaticAmbience();
                break;
            case 'triumphant':
                this.createTriumphantAmbience();
                break;
        }
    }

    createPeacefulAmbience() {
        // Soft, warm tones for home environment
        this.createAmbientTone(220, 'sine', 0.08, 0); // A3
        this.createAmbientTone(330, 'triangle', 0.04, 0.5); // E4
    }

    createNaturalAmbience() {
        // Earthy, organic tones for rural scenes
        this.createAmbientTone(196, 'triangle', 0.1, 0); // G3
        this.createAmbientTone(293, 'sine', 0.06, 1); // D4
    }

    createOceanicAmbience() {
        // Flowing, wave-like tones for coastal scenes
        this.createWaveEffect(110, 0.08); // Low wave
        this.createAmbientTone(247, 'sine', 0.05, 0.7); // B3
    }

    createArcticAmbience() {
        // Crystalline, sparse tones for polar scenes
        this.createAmbientTone(523, 'sine', 0.03, 0); // C5
        this.createAmbientTone(370, 'triangle', 0.04, 2); // F#4
    }

    createDramaticAmbience() {
        // Tense, important tones for summit scenes
        this.createAmbientTone(165, 'sawtooth', 0.06, 0); // E3
        this.createAmbientTone(247, 'triangle', 0.08, 1); // B3
    }

    createTriumphantAmbience() {
        // Uplifting, victorious tones
        this.createAmbientTone(262, 'sine', 0.1, 0); // C4
        this.createAmbientTone(392, 'triangle', 0.07, 0.5); // G4
        this.createAmbientTone(523, 'sine', 0.05, 1); // C5
    }

    createAmbientTone(frequency, type, gain, delay) {
        setTimeout(() => {
            const oscillator = this.audioContext.createOscillator();
            const gainNode = this.audioContext.createGain();
            
            oscillator.type = type;
            oscillator.frequency.setValueAtTime(frequency, this.audioContext.currentTime);
            
            gainNode.gain.setValueAtTime(gain * this.musicVolume * this.masterVolume, this.audioContext.currentTime);
            
            oscillator.connect(gainNode);
            gainNode.connect(this.audioContext.destination);
            
            oscillator.start();
            
            // Store for cleanup
            if (!this.ambientOscillators) this.ambientOscillators = [];
            this.ambientOscillators.push({ oscillator, gain: gainNode });
            
        }, delay * 1000);
    }

    createWaveEffect(baseFreq, gain) {
        // Create a wave-like modulation effect
        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();
        const lfo = this.audioContext.createOscillator(); // Low Frequency Oscillator
        const lfoGain = this.audioContext.createGain();
        
        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(baseFreq, this.audioContext.currentTime);
        
        lfo.type = 'sine';
        lfo.frequency.setValueAtTime(0.3, this.audioContext.currentTime); // Slow modulation
        
        lfoGain.gain.setValueAtTime(10, this.audioContext.currentTime); // Modulation depth
        gainNode.gain.setValueAtTime(gain * this.musicVolume * this.masterVolume, this.audioContext.currentTime);
        
        // Connect LFO to oscillator frequency for wave effect
        lfo.connect(lfoGain);
        lfoGain.connect(oscillator.frequency);
        
        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext.destination);
        
        oscillator.start();
        lfo.start();
        
        // Store for cleanup
        if (!this.ambientOscillators) this.ambientOscillators = [];
        this.ambientOscillators.push(
            { oscillator, gain: gainNode },
            { oscillator: lfo, gain: lfoGain }
        );
    }

    // Cleanup method
    cleanup() {
        console.log('🧹 Cleaning up Audio Manager');
        
        this.stopBackgroundMusic();
        
        if (this.audioContext) {
            this.audioContext.close();
        }
    }

    // Get audio status for debugging
    getStatus() {
        return {
            initialized: this.isInitialized,
            musicPlaying: this.isMusicPlaying,
            masterVolume: this.masterVolume,
            musicVolume: this.musicVolume,
            effectsVolume: this.effectsVolume,
            audioContext: this.audioContext ? this.audioContext.state : 'unavailable'
        };
    }
}