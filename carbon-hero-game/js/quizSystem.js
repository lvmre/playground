// Quiz System - Handles climate science quiz battles and knowledge challenges
class QuizSystem {
    constructor(gameEngine) {
        this.gameEngine = gameEngine;
        this.quizBattle = document.getElementById('quiz-battle');
        this.quizQuestion = document.getElementById('quiz-question');
        this.quizOptions = document.getElementById('quiz-options');
        this.quizFeedback = document.getElementById('quiz-feedback');
        this.timerText = document.getElementById('timer-text');
        
        this.currentQuiz = null;
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.timeLeft = 30;
        this.timerInterval = null;
        this.isAnswering = false;
        
        this.setupEventListeners();
    }

    setupEventListeners() {
        // Click outside quiz to close (optional)
        this.quizBattle.addEventListener('click', (e) => {
            if (e.target === this.quizBattle) {
                // Optional: allow closing quiz by clicking outside
                // this.endQuiz();
            }
        });
    }

    startQuiz(quizId) {
        console.log(`🧠 Starting quiz: ${quizId}`);
        
        const quizData = this.gameEngine.gameData.quizzes[quizId];
        if (!quizData) {
            console.error('Quiz not found:', quizId);
            return;
        }
        
        this.currentQuiz = quizData;
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.isAnswering = false;
        
        // Set time limit based on difficulty
        const difficulty = this.gameEngine.gameData.difficulty;
        const timeSettings = this.gameEngine.gameData.difficultySettings[difficulty];
        this.timeLeft = timeSettings.quizTimeLimit;
        
        // Show quiz interface
        this.quizBattle.classList.remove('hidden');
        
        // Start first question
        this.showQuestion();
        
        // Play quiz start sound
        this.gameEngine.audioManager.playClickSound();
    }

    showQuestion() {
        if (this.currentQuestionIndex >= this.currentQuiz.questions.length) {
            this.endQuiz();
            return;
        }
        
        const question = this.currentQuiz.questions[this.currentQuestionIndex];
        console.log(`❓ Showing question ${this.currentQuestionIndex + 1}`);
        
        // Clear previous content
        this.quizFeedback.innerHTML = '';
        this.quizOptions.innerHTML = '';
        
        // Set question text
        this.quizQuestion.textContent = question.question;
        
        // Create option buttons
        question.options.forEach((option, index) => {
            const optionElement = document.createElement('div');
            optionElement.className = 'quiz-option';
            optionElement.textContent = option;
            optionElement.dataset.index = index;
            
            optionElement.addEventListener('click', () => {
                this.selectAnswer(index);
            });
            
            this.quizOptions.appendChild(optionElement);
            
            // Animate option appearance
            setTimeout(() => {
                optionElement.style.opacity = '0';
                optionElement.style.transform = 'translateY(20px)';
                optionElement.style.transition = 'all 0.3s ease';
                
                setTimeout(() => {
                    optionElement.style.opacity = '1';
                    optionElement.style.transform = 'translateY(0)';
                }, 50);
            }, index * 100);
        });
        
        // Reset and start timer
        this.startTimer();
        
        // Show hint if available (easy mode)
        if (this.gameEngine.gameData.difficultySettings[this.gameEngine.gameData.difficulty].hintAvailable) {
            this.showHint(question);
        }
    }

    startTimer() {
        // Reset timer display
        this.timerText.textContent = this.timeLeft;
        this.timerText.parentElement.classList.remove('warning');
        
        // Clear existing timer
        if (this.timerInterval) {
            clearInterval(this.timerInterval);
        }
        
        // Start countdown
        this.timerInterval = setInterval(() => {
            this.timeLeft--;
            this.timerText.textContent = this.timeLeft;
            
            // Warning at 10 seconds
            if (this.timeLeft <= 10) {
                this.timerText.parentElement.classList.add('warning');
            }
            
            // Time's up
            if (this.timeLeft <= 0) {
                this.timeOut();
            }
        }, 1000);
    }

    stopTimer() {
        if (this.timerInterval) {
            clearInterval(this.timerInterval);
            this.timerInterval = null;
        }
    }

    selectAnswer(answerIndex) {
        if (this.isAnswering) return; // Prevent multiple selections
        
        this.isAnswering = true;
        this.stopTimer();
        
        const question = this.currentQuiz.questions[this.currentQuestionIndex];
        const isCorrect = answerIndex === question.correct;
        
        console.log(`✅ Answer selected: ${answerIndex}, Correct: ${isCorrect}`);
        
        // Highlight selected answer and show correct answer
        const options = this.quizOptions.querySelectorAll('.quiz-option');
        options.forEach((option, index) => {
            option.style.pointerEvents = 'none'; // Disable further clicking
            
            if (index === answerIndex) {
                // User's selection
                option.classList.add(isCorrect ? 'correct' : 'incorrect');
            }
            
            if (index === question.correct && !isCorrect) {
                // Show correct answer if user was wrong
                option.classList.add('correct');
            }
            
            if (index !== question.correct && index !== answerIndex) {
                // Fade out other options
                option.style.opacity = '0.5';
            }
        });
        
        // Update score
        if (isCorrect) {
            this.score++;
            this.gameEngine.audioManager.playSuccessSound();
        } else {
            this.gameEngine.audioManager.playErrorSound();
        }
        
        // Show feedback
        this.showFeedback(isCorrect, question.explanation);
        
        // Move to next question after delay
        setTimeout(() => {
            this.currentQuestionIndex++;
            this.isAnswering = false;
            this.resetTimerForNextQuestion();
            this.showQuestion();
        }, 3000);
    }

    timeOut() {
        console.log('⏰ Time out!');
        
        this.isAnswering = true;
        this.stopTimer();
        
        const question = this.currentQuiz.questions[this.currentQuestionIndex];
        
        // Show correct answer
        const options = this.quizOptions.querySelectorAll('.quiz-option');
        options.forEach((option, index) => {
            option.style.pointerEvents = 'none';
            
            if (index === question.correct) {
                option.classList.add('correct');
            } else {
                option.style.opacity = '0.5';
            }
        });
        
        // Show timeout feedback
        this.showFeedback(false, `Time's up! ${question.explanation}`);
        
        // Move to next question
        setTimeout(() => {
            this.currentQuestionIndex++;
            this.isAnswering = false;
            this.resetTimerForNextQuestion();
            this.showQuestion();
        }, 3000);
    }

    showFeedback(isCorrect, explanation) {
        const feedbackElement = this.quizFeedback;
        
        if (isCorrect) {
            feedbackElement.innerHTML = `
                <div class="feedback-correct">
                    <h4>🎉 Correct!</h4>
                    <p>${explanation}</p>
                </div>
            `;
            feedbackElement.style.color = '#4CAF50';
        } else {
            feedbackElement.innerHTML = `
                <div class="feedback-incorrect">
                    <h4>❌ Not quite right</h4>
                    <p>${explanation}</p>
                </div>
            `;
            feedbackElement.style.color = '#FF6B6B';
        }
        
        // Animate feedback appearance
        feedbackElement.style.opacity = '0';
        feedbackElement.style.transform = 'translateY(20px)';
        feedbackElement.style.transition = 'all 0.3s ease';
        
        setTimeout(() => {
            feedbackElement.style.opacity = '1';
            feedbackElement.style.transform = 'translateY(0)';
        }, 100);
    }

    showHint(question) {
        // Simple hint system - could be expanded
        const hints = {
            "energy": "Think about efficiency and renewable sources",
            "transport": "Consider emissions per kilometer",
            "carbon": "Remember the carbon cycle",
            "climate": "Focus on scientific consensus",
            "renewable": "Compare lifecycle impacts"
        };
        
        // Find relevant hint based on question content
        const questionText = question.question.toLowerCase();
        let hint = null;
        
        Object.keys(hints).forEach(keyword => {
            if (questionText.includes(keyword)) {
                hint = hints[keyword];
            }
        });
        
        if (hint) {
            setTimeout(() => {
                this.gameEngine.dialogueSystem.showHint(`💡 Hint: ${hint}`, 3000);
            }, 5000); // Show hint after 5 seconds
        }
    }

    resetTimerForNextQuestion() {
        const difficulty = this.gameEngine.gameData.difficulty;
        const timeSettings = this.gameEngine.gameData.difficultySettings[difficulty];
        this.timeLeft = timeSettings.quizTimeLimit;
    }

    endQuiz() {
        console.log(`🏁 Quiz ended. Score: ${this.score}/${this.currentQuiz.questions.length}`);
        
        this.stopTimer();
        
        // Calculate percentage score
        const percentage = Math.round((this.score / this.currentQuiz.questions.length) * 100);
        
        // Show final score
        this.showFinalScore(percentage);
        
        // Hide quiz interface after delay
        setTimeout(() => {
            this.quizBattle.classList.add('hidden');
            
            // Notify game engine of completion
            this.gameEngine.onQuizComplete(this.score, this.currentQuiz.title);
        }, 3000);
    }

    showFinalScore(percentage) {
        // Clear quiz content and show score summary
        this.quizQuestion.textContent = '🏆 Quiz Complete!';
        this.quizOptions.innerHTML = '';
        
        let scoreMessage = '';
        let emoji = '';
        
        if (percentage >= 90) {
            scoreMessage = 'Outstanding! You\'re a climate science expert!';
            emoji = '🌟';
        } else if (percentage >= 70) {
            scoreMessage = 'Great job! You have solid climate knowledge!';
            emoji = '🎉';
        } else if (percentage >= 50) {
            scoreMessage = 'Good effort! Keep learning about climate science!';
            emoji = '👍';
        } else {
            scoreMessage = 'Nice try! There\'s always more to learn!';
            emoji = '📚';
        }
        
        this.quizFeedback.innerHTML = `
            <div class="final-score">
                <h3>${emoji} Final Score: ${this.score}/${this.currentQuiz.questions.length} (${percentage}%)</h3>
                <p>${scoreMessage}</p>
                <div class="score-breakdown">
                    <div class="score-bar">
                        <div class="score-fill" style="width: ${percentage}%; background: ${this.getScoreColor(percentage)};"></div>
                    </div>
                </div>
            </div>
        `;
        
        // Create celebratory effects for high scores
        if (percentage >= 80) {
            this.createQuizCelebration();
        }
    }

    getScoreColor(percentage) {
        if (percentage >= 80) return 'linear-gradient(90deg, #4CAF50, #8BC34A)';
        if (percentage >= 60) return 'linear-gradient(90deg, #2196F3, #03A9F4)';
        if (percentage >= 40) return 'linear-gradient(90deg, #FF9800, #FFC107)';
        return 'linear-gradient(90deg, #FF5722, #F44336)';
    }

    createQuizCelebration() {
        // Create floating emojis for celebration
        const emojis = ['🎉', '🌟', '⭐', '✨', '🏆'];
        
        for (let i = 0; i < 20; i++) {
            const emoji = document.createElement('div');
            emoji.textContent = emojis[Math.floor(Math.random() * emojis.length)];
            emoji.style.cssText = `
                position: fixed;
                font-size: 2rem;
                pointer-events: none;
                z-index: 2000;
                left: ${Math.random() * 100}%;
                top: ${Math.random() * 100}%;
                animation: celebration-float ${2 + Math.random() * 3}s ease-out forwards;
                animation-delay: ${Math.random() * 1}s;
            `;
            
            document.body.appendChild(emoji);
            
            // Remove after animation
            setTimeout(() => {
                if (document.body.contains(emoji)) {
                    document.body.removeChild(emoji);
                }
            }, 5000);
        }
    }

    // Method to create custom quiz questions dynamically
    createCustomQuiz(title, questions) {
        return {
            title: title,
            questions: questions
        };
    }

    // Method to get quiz statistics
    getQuizStats() {
        return {
            currentScore: this.score,
            totalQuestions: this.currentQuiz ? this.currentQuiz.questions.length : 0,
            timeRemaining: this.timeLeft,
            difficulty: this.gameEngine.gameData.difficulty
        };
    }
}

// Add CSS for quiz system effects
const quizStyle = document.createElement('style');
quizStyle.textContent = `
    .feedback-correct h4,
    .feedback-incorrect h4 {
        margin: 0 0 0.5rem 0;
        font-size: 1.2rem;
    }
    
    .feedback-correct p,
    .feedback-incorrect p {
        margin: 0;
        font-size: 1rem;
        line-height: 1.4;
    }
    
    .final-score {
        text-align: center;
        padding: 1rem;
    }
    
    .final-score h3 {
        margin: 0 0 1rem 0;
        font-size: 1.5rem;
    }
    
    .final-score p {
        margin: 0 0 1rem 0;
        font-size: 1.1rem;
    }
    
    .score-breakdown {
        margin-top: 1rem;
    }
    
    .score-bar {
        width: 100%;
        height: 20px;
        background: rgba(255, 255, 255, 0.2);
        border-radius: 10px;
        overflow: hidden;
    }
    
    .score-fill {
        height: 100%;
        transition: width 1s ease;
        border-radius: 10px;
        position: relative;
    }
    
    .score-fill::after {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent);
        animation: score-shimmer 2s infinite;
    }
    
    @keyframes score-shimmer {
        0% { transform: translateX(-100%); }
        100% { transform: translateX(100%); }
    }
    
    @keyframes celebration-float {
        0% { 
            transform: translateY(0) rotate(0deg) scale(0);
            opacity: 1;
        }
        50% {
            transform: translateY(-50px) rotate(180deg) scale(1);
            opacity: 1;
        }
        100% { 
            transform: translateY(-100px) rotate(360deg) scale(0);
            opacity: 0;
        }
    }
    
    /* Quiz accessibility improvements */
    .quiz-option:focus {
        outline: 3px solid #4ECDC4;
        outline-offset: 2px;
    }
    
    .quiz-option[aria-selected="true"] {
        background: rgba(78, 205, 196, 0.3);
    }
    
    /* Mobile optimizations */
    @media (max-width: 768px) {
        .quiz-battle {
            margin: 0.5rem !important;
            width: calc(100% - 1rem) !important;
            padding: 1.5rem !important;
        }
        
        .quiz-header {
            flex-direction: column;
            gap: 1rem;
            text-align: center;
        }
        
        .timer {
            width: 50px !important;
            height: 50px !important;
            font-size: 1rem !important;
        }
        
        .quiz-options {
            gap: 0.5rem !important;
        }
        
        .quiz-option {
            padding: 0.8rem !important;
            font-size: 0.9rem !important;
        }
    }
    
    /* High contrast mode */
    @media (prefers-contrast: high) {
        .quiz-option {
            border: 2px solid white !important;
        }
        
        .quiz-option.correct {
            background: #000 !important;
            color: #0f0 !important;
        }
        
        .quiz-option.incorrect {
            background: #000 !important;
            color: #f00 !important;
        }
    }
`;
document.head.appendChild(quizStyle);