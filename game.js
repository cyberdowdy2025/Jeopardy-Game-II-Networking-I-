// Game Configuration
const categories = ["VLANs", "OSI Model", "IP Addressing", "Hardware", "Troubleshooting"];
const values = [100, 200, 300, 400, 500];

// Game State
let score = 0;
let usedQuestions = [];
let gameQuestions = [];
let questionsAnswered = 0;

// Utility Functions
function shuffleArray(array) {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
}

// Initialize Game
function initGame() {
    console.log('Initializing game...');

    score = 0;
    usedQuestions = [];
    questionsAnswered = 0;

    const scoreEl = document.getElementById('score');
    const questionsLeftEl = document.getElementById('questionsLeft');
    const board = document.getElementById('gameBoard');

    if (!scoreEl || !questionsLeftEl || !board) {
        console.error('Required elements not found!');
        return;
    }

    scoreEl.textContent = score;
    questionsLeftEl.textContent = 25;

    // Shuffle and select 25 random questions
    const shuffled = shuffleArray(allQuestions);
    gameQuestions = shuffled.slice(0, 25);

    // Build game board
    board.innerHTML = '';
    board.className = 'board';

    // Add category headers
    categories.forEach(function(cat) {
        const catDiv = document.createElement('div');
        catDiv.className = 'category';
        catDiv.textContent = cat;
        board.appendChild(catDiv);
    });

    // Add question tiles
    let questionIndex = 0;
    values.forEach(function(value) {
        categories.forEach(function() {
            const tile = document.createElement('div');
            tile.className = 'tile';
            tile.textContent = '$' + value;
            tile.setAttribute('data-value', value);
            tile.setAttribute('data-index', questionIndex);

            // Create closure to capture current values
            (function(idx, val) {
                tile.addEventListener('click', function() {
                    openQuestion(idx, val);
                });
            })(questionIndex, value);

            board.appendChild(tile);
            questionIndex++;
        });
    });

    console.log('Game initialized successfully!');
}

// Open Question Modal
function openQuestion(index, value) {
    console.log('Opening question:', index, value);

    const tile = document.querySelector('[data-index="' + index + '"]');
    if (!tile) {
        console.error('Tile not found!');
        return;
    }

    if (tile.classList.contains('used')) {
        console.log('Question already used');
        return;
    }

    const question = gameQuestions[index];
    if (!question) {
        console.error('Question not found!');
        return;
    }

    // Shuffle answers
    const shuffledAnswers = question.answers.map(function(ans, idx) {
        return {
            text: ans,
            isCorrect: idx === question.correct
        };
    });
    const finalAnswers = shuffleArray(shuffledAnswers);

    // Build modal content
    let html = '<div class="question-text">' + question.q + '</div>';

    finalAnswers.forEach(function(ans, idx) {
        const btnId = 'answer-' + idx;
        html += '<button class="answer-btn" id="' + btnId + '">' + ans.text + '</button>';
    });

    html += '<div class="explanation" id="explanation"></div>';
    html += '<button class="close-btn" id="closeBtn">Continue</button>';

    const modalBody = document.getElementById('modalBody');
    if (!modalBody) {
        console.error('Modal body not found!');
        return;
    }

    modalBody.innerHTML = html;

    // Add event listeners to answer buttons
    finalAnswers.forEach(function(ans, idx) {
        const btn = document.getElementById('answer-' + idx);
        if (btn) {
            btn.addEventListener('click', function() {
                checkAnswer(index, value, ans.isCorrect, this);
            });
        }
    });

    // Add event listener to close button
    const closeBtn = document.getElementById('closeBtn');
    if (closeBtn) {
        closeBtn.addEventListener('click', closeModal);
    }

    const modal = document.getElementById('modal');
    if (modal) {
        modal.style.display = 'flex';
    }
}

// Check Answer
function checkAnswer(index, value, isCorrect, btn) {
    console.log('Checking answer:', isCorrect);

    const buttons = document.querySelectorAll('.answer-btn');
    buttons.forEach(function(b) {
        b.disabled = true;
    });

    if (isCorrect) {
        btn.classList.add('correct');
        score += value;
    } else {
        btn.classList.add('incorrect');
        score -= value;

        // Highlight correct answer
        const correctAnswer = gameQuestions[index].answers[gameQuestions[index].correct];
        buttons.forEach(function(b) {
            if (b.textContent === correctAnswer) {
                b.classList.add('correct');
            }
        });
    }

    // Update score
    const scoreEl = document.getElementById('score');
    if (scoreEl) {
        scoreEl.textContent = score;
    }

    // Show explanation
    const explanation = document.getElementById('explanation');
    if (explanation) {
        explanation.innerHTML = '<strong>' + (isCorrect ? '✅ Correct!' : '❌ Incorrect') + '</strong><br><br>' + gameQuestions[index].explanation;
        explanation.classList.add('show');
    }

    // Mark tile as used
    const tile = document.querySelector('[data-index="' + index + '"]');
    if (tile) {
        tile.classList.add('used');
    }

    // Update questions left
    questionsAnswered++;
    const questionsLeftEl = document.getElementById('questionsLeft');
    if (questionsLeftEl) {
        questionsLeftEl.textContent = 25 - questionsAnswered;
    }

    // Check if game is over
    if (questionsAnswered === 25) {
        setTimeout(function() {
            closeModal();
            showGameOver();
        }, 2000);
    }
}

// Close Modal
function closeModal() {
    const modal = document.getElementById('modal');
    if (modal) {
        modal.style.display = 'none';
    }
}

// Show Game Over Screen
function showGameOver() {
    let rank = '';
    let rankMessage = '';
    let emoji = '';

    if (score >= 2000) {
        rank = '🏆 NETWORK MASTER';
        rankMessage = 'Outstanding! You are ready for the Network+ exam!';
        emoji = '🎉';
    } else if (score >= 1500) {
        rank = '⭐ EXPERT';
        rankMessage = 'Excellent work! You have a strong grasp of networking!';
        emoji = '🌟';
    } else if (score >= 1000) {
        rank = '💪 PROFICIENT';
        rankMessage = 'Good job! Keep studying and you will ace it!';
        emoji = '👍';
    } else if (score >= 500) {
        rank = '📚 LEARNER';
        rankMessage = 'You are making progress! Review the material and try again!';
        emoji = '📖';
    } else {
        rank = '🔰 BEGINNER';
        rankMessage = 'Keep studying! Practice makes perfect!';
        emoji = '💡';
    }

    const html = '<div class="game-over">' +
        '<h2>Game Over! ' + emoji + '</h2>' +
        '<div class="rank">' + rank + '</div>' +
        '<div style="font-size: 2em; margin: 20px 0;">Final Score: <strong>' + score + '</strong></div>' +
        '<div class="rank-message">' + rankMessage + '</div>' +
        '<button class="restart-btn" id="restartBtn">Play Again 🎮</button>' +
        '</div>';

    const modalBody = document.getElementById('modalBody');
    if (modalBody) {
        modalBody.innerHTML = html;
    }

    // Add event listener to restart button
    const restartBtn = document.getElementById('restartBtn');
    if (restartBtn) {
        restartBtn.addEventListener('click', restartGame);
    }

    const modal = document.getElementById('modal');
    if (modal) {
        modal.style.display = 'flex';
    }
}

// Restart Game
function restartGame() {
    closeModal();
    initGame();
}

// Start the game when page loads
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGame);
} else {
    initGame();
}