// 卡片打開動畫
const card = document.getElementById('birthdayCard');

card.addEventListener('click', () => {
    if (!card.classList.contains('opened')) {
        card.classList.add('opened');
        createConfetti();
    }
});

// 創建飄落的彩帶效果
function createConfetti() {
    const confettiContainer = document.getElementById('confettiContainer');
    const colors = ['#f5576c', '#667eea', '#f093fb', '#4facfe', '#43e97b', '#ffe0b2'];
    
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const confettiPiece = document.createElement('div');
            confettiPiece.className = 'confetti-piece';
            confettiPiece.style.left = Math.random() * 100 + '%';
            confettiPiece.style.background = colors[Math.floor(Math.random() * colors.length)];
            confettiPiece.style.animationDuration = (Math.random() * 3 + 2) + 's';
            confettiPiece.style.animationDelay = Math.random() * 2 + 's';
            confettiPiece.style.width = (Math.random() * 10 + 5) + 'px';
            confettiPiece.style.height = confettiPiece.style.width;
            
            confettiContainer.appendChild(confettiPiece);
            
            // 動畫結束後移除元素
            setTimeout(() => {
                confettiPiece.remove();
            }, 5000);
        }, i * 50);
    }
}

// 添加鍵盤支持（按空格鍵或Enter鍵打開卡片）
document.addEventListener('keydown', (e) => {
    if ((e.key === ' ' || e.key === 'Enter') && !card.classList.contains('opened')) {
        e.preventDefault();
        card.click();
    }
});

// 確保卡片內容動畫在打開時觸發
const observer = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
        if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
            if (card.classList.contains('opened')) {
                const messages = document.querySelectorAll('.message');
                messages.forEach((msg, index) => {
                    setTimeout(() => {
                        msg.style.opacity = '1';
                    }, index * 200);
                });
            }
        }
    });
});

observer.observe(card, {
    attributes: true,
    attributeFilter: ['class']
});

// 播放/暫停語音
const playButton = document.getElementById('playButton');
const voicePlayer = document.getElementById('voicePlayer');

if (playButton && voicePlayer) {
    const updateButtonUI = (isPlaying) => {
        playButton.textContent = isPlaying ? '⏸️ 暫停' : '▶️ 播放';
        playButton.classList.toggle('is-playing', isPlaying);
        playButton.setAttribute('aria-label', isPlaying ? '暫停語音' : '播放語音');
        playButton.setAttribute('title', isPlaying ? '暫停語音' : '播放語音');
    };

    playButton.addEventListener('click', (e) => {
        e.stopPropagation();
        if (voicePlayer.paused) {
            voicePlayer.play().catch(() => {
                // 若播放失敗（例如瀏覽器限制），給出輕微反饋
                playButton.animate([
                    { transform: 'translateX(0)' },
                    { transform: 'translateX(-3px)' },
                    { transform: 'translateX(3px)' },
                    { transform: 'translateX(0)' }
                ], { duration: 180 });
            });
        } else {
            voicePlayer.pause();
        }
    });

    voicePlayer.addEventListener('play', () => updateButtonUI(true));
    voicePlayer.addEventListener('pause', () => updateButtonUI(false));
    voicePlayer.addEventListener('ended', () => updateButtonUI(false));
}

