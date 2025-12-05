const choices = ['rock', 'paper', 'scissors'];
const emojis = { rock: '🪨', paper: '📄', scissors: '✂️' };
let playerScore = 0;
let computerScore = 0;

document.addEventListener('DOMContentLoaded', () => {
    updateScore();
    
    // Choice card clicks
    document.querySelector('.choices').addEventListener('click', (e) => {
        const choiceCard = e.target.closest('.choice-card');
        if (choiceCard) play(choiceCard.dataset.choice);
    });
    
    // Keyboard support: R=Rock, P=Paper, S=Scissors
    document.addEventListener('keydown', (e) => {
        const keyToChoice = { 'r': 'rock', 'p': 'paper', 's': 'scissors' };
        if (keyToChoice[e.key.toLowerCase()]) play(keyToChoice[e.key.toLowerCase()]);
    });
    
    // Restart button
    document.getElementById('restart').addEventListener('click', restartGame);
});

function play(playerChoice) {
    const computerChoice = choices[Math.floor(Math.random() * 3)];
    
    // Animate choices
    document.querySelectorAll('.choice-card').forEach(card => {
        card.style.animation = 'shake 0.5s ease-in-out';
        setTimeout(() => card.style.animation = '', 500);
    });
    
    // Update display
    document.getElementById('player-choice-emoji').textContent = emojis[playerChoice];
    document.getElementById('computer-choice-emoji').textContent = emojis[computerChoice];
    
    // Determine winner
    const result = getWinner(playerChoice, computerChoice);
    const winnerText = document.getElementById('winner-text');
    winnerText.textContent = result.text;
    winnerText.className = `winner-text ${result.type}`;
    
    // Update scores
    if (result.type === 'win') {
        playerScore++;
    } else if (result.type === 'lose') {
        computerScore++;
    }
    updateScore();
}

function getWinner(player, computer) {
    if (player === computer) return { text: "It's a TIE!", type: 'tie' };
    const wins = { rock: 'scissors', paper: 'rock', scissors: 'paper' };
    if (wins[player] === computer) return { text: 'PLAYER WINS! 🎉', type: 'win' };
    return { text: 'COMPUTER WINS! 😤', type: 'lose' };
}

function updateScore() {
    document.getElementById('player-score').textContent = playerScore;
    document.getElementById('computer-score').textContent = computerScore;
}

function restartGame() {
    playerScore = 0;
    computerScore = 0;
    updateScore();
    document.getElementById('player-choice-emoji').textContent = '';
    document.getElementById('computer-choice-emoji').textContent = '';
    document.getElementById('winner-text').textContent = 'Game Reset! Choose to play!';
    document.getElementById('winner-text').className = 'winner-text';
}
