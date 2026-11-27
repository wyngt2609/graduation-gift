// --- Tạo nền hạt sáng lấp lánh ---
(function initParticles() {
    const container = document.getElementById('particles-bg');
    const count = 26;
    for (let i = 0; i < count; i++) {
        const dot = document.createElement('span');
        dot.className = 'particle';
        const size = 4 + Math.random() * 8;
        dot.style.width = `${size}px`;
        dot.style.height = `${size}px`;
        dot.style.left = `${Math.random() * 100}%`;
        dot.style.setProperty('--dur', `${8 + Math.random() * 10}s`);
        dot.style.setProperty('--delay', `${-Math.random() * 14}s`);
        dot.style.setProperty('--drift', `${(Math.random() - 0.5) * 90}px`);
        dot.style.setProperty('--max-opacity', `${0.35 + Math.random() * 0.5}`);
        container.appendChild(dot);
    }
})();

// --- Nhạc nền & Nút bật/tắt ---
const bgMusic = document.getElementById('bg-music');
const btnMusic = document.getElementById('btn-music');

function updateMusicButton() {
    const isPlaying = !bgMusic.paused;
    btnMusic.textContent = isPlaying ? '🔊' : '🔇';
    btnMusic.classList.toggle('playing', isPlaying);
}

function tryPlayMusic() {
    if (bgMusic.paused) {
        bgMusic.play()
            .then(updateMusicButton)
            .catch(() => console.log("Trình duyệt chặn autoplay audio"));
    }
}

btnMusic.addEventListener('click', () => {
    if (bgMusic.paused) {
        tryPlayMusic();
    } else {
        bgMusic.pause();
        updateMusicButton();
    }
});

// --- Chuyển màn hình mượt mà ---
function nextScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    document.getElementById(screenId).classList.add('active');
}

let envelopeOpened = false;
function openEnvelope() {
    if (envelopeOpened) return;
    envelopeOpened = true;
    tryPlayMusic();

    const envelope = document.getElementById('envelope');
    envelope.classList.add('opening');

    setTimeout(() => {
        nextScreen('screen-troll');
    }, 800);
}

// Hỗ trợ mở phong bì bằng phím Enter / Space
document.getElementById('envelope').addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openEnvelope();
    }
});

// --- Logic Nút "Không" chạy trốn (Hỗ trợ cả Mobile & PC, luôn nằm gọn trong khung .card) ---
const btnNo = document.getElementById('btn-no');
const jokes = ["Ấn nhầm rồi chị ơi", "Nút này hỏng rồi", "Đố bấm được", "Bấm Có đi mà!"];

function moveButton() {
    const card = document.querySelector('#screen-troll .card');

    // Đổi text trước để đo đúng kích thước mới của nút
    btnNo.innerText = jokes[Math.floor(Math.random() * jokes.length)];
    btnNo.style.position = 'absolute';
    btnNo.style.right = 'auto';
    btnNo.style.transform = 'none';

    const padding = 14;
    const maxX = Math.max(padding, card.clientWidth - btnNo.offsetWidth - padding);
    const maxY = Math.max(padding, card.clientHeight - btnNo.offsetHeight - padding);

    const randomX = Math.floor(Math.random() * (maxX - padding + 1)) + padding;
    const randomY = Math.floor(Math.random() * (maxY - padding + 1)) + padding;

    btnNo.style.left = `${randomX}px`;
    btnNo.style.top = `${randomY}px`;
}

btnNo.addEventListener('mouseover', moveButton);
btnNo.addEventListener('touchstart', (e) => {
    e.preventDefault();
    moveButton();
}, { passive: false });

// --- Hiệu ứng tung mũ cử nhân (ảnh mu-cu-nhan.png) ---
const diplomaCap = document.getElementById('diploma-cap');
const flyingCapsContainer = document.getElementById('flying-caps-container');

function launchFlyingCaps() {
    // 1. Tung chiếc mũ trên avatar lên xoay vòng
    diplomaCap.classList.remove('tossed');
    void diplomaCap.offsetWidth;
    diplomaCap.classList.add('tossed');

    // 2. Tạo mưa mũ cử nhân tung lên từ cạnh dưới màn hình
    const capCount = 10;
    for (let i = 0; i < capCount; i++) {
        setTimeout(() => {
            const cap = document.createElement('img');
            cap.src = 'assets/mu-cu-nhan.png';
            cap.alt = '';
            cap.className = 'flying-cap';

            const size = 64 + Math.random() * 44;
            const leftPercent = 5 + Math.random() * 82;
            const duration = 2 + Math.random() * 1.1;
            const peakY = -(58 + Math.random() * 28);
            const driftX = (Math.random() - 0.5) * 140;
            const spin = (Math.random() > 0.5 ? 1 : -1) * (240 + Math.random() * 260);

            cap.style.width = `${size}px`;
            cap.style.left = `${leftPercent}%`;
            cap.style.setProperty('--duration', `${duration}s`);
            cap.style.setProperty('--peak-y', `${peakY}vh`);
            cap.style.setProperty('--drift-x', `${driftX}px`);
            cap.style.setProperty('--spin', `${spin}deg`);

            flyingCapsContainer.appendChild(cap);
            setTimeout(() => cap.remove(), duration * 1000 + 100);
        }, i * 160);
    }
}

// --- Logic Pháo hoa & Mở khóa màn Gacha ---
const btnCelebrate = document.getElementById('btn-celebrate');
const btnGachaNext = document.getElementById('btn-gacha-next');
let isCelebrating = false;

btnCelebrate.addEventListener('click', () => {
    if (isCelebrating) return;
    isCelebrating = true;
    btnCelebrate.disabled = true;
    btnCelebrate.innerText = "🎉 Đang tung mũ...";

    tryPlayMusic();
    launchFlyingCaps();

    const duration = 3 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 9999 };

    function randomInRange(min, max) { return Math.random() * (max - min) + min; }

    const interval = setInterval(() => {
        const timeLeft = animationEnd - Date.now();
        if (timeLeft <= 0) {
            clearInterval(interval);
            btnCelebrate.style.display = 'none';
            btnGachaNext.style.display = 'block';
            return;
        }
        const particleCount = 50 * (timeLeft / duration);
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
    }, 250);
});

// --- Logic Rút thẻ Gacha (Kèm độ hiếm & pháo hoa mini) ---
const btnDraw = document.getElementById('btn-draw');
const gachaCard = document.getElementById('gacha-card');
const gachaCardBack = document.getElementById('gacha-card-back');
const gachaRarity = document.getElementById('gacha-rarity');
const gachaIcon = document.getElementById('gacha-icon');
const gachaResult = document.getElementById('gacha-result');
const gachaSub = document.getElementById('gacha-sub');

const cards = [
    {
        rarity: "UR",
        rarityClass: "rarity-ur",
        icon: "💵",
        text: "Thẻ Lương Nghìn Đô",
        sub: "Tài chính rủng rỉnh cả năm 2027"
    },
    {
        rarity: "SSR",
        rarityClass: "rarity-ssr",
        icon: "🥰",
        text: "Thẻ Sếp Tâm Lý, Đồng Nghiệp Đáng Yêu",
        sub: "Đi làm mỗi ngày đều là một ngày vui"
    },
    {
        rarity: "SSR",
        rarityClass: "rarity-ssr",
        icon: "⏰",
        text: "Thẻ Đi Làm Đúng Giờ, Không Bao Giờ OT",
        sub: "Work-life balance đỉnh cao"
    },
    {
        rarity: "SR",
        rarityClass: "rarity-sr",
        icon: "🏸",
        text: "Thẻ Bách Chiến Bách Thắng Sân Cầu Lông",
        sub: "Đập cầu phát nào ăn điểm phát đó"
    },
    {
        rarity: "UR",
        rarityClass: "rarity-ur",
        icon: "🍕",
        text: "Thẻ Ăn Không Béo, Deadline Tự Xong",
        sub: "Buff nhân phẩm tối thượng"
    },
    {
        rarity: "UR",
        rarityClass: "rarity-ur",
        icon: "⚡",
        text: "Thẻ Hàn Mạch Phát Ăn Ngay, Không Cháy IC",
        sub: "Tổ nghề Điện tử độ full 100% công lực"
    },
    {
        rarity: "UR",
        rarityClass: "rarity-ur",
        icon: "🍀",
        text: "Thẻ Miễn Nhiễm Bug & Lỗi Phần Cứng",
        sub: "Bật nguồn là chạy, không cần vỗ nhẹ thiết bị"
    },
    {
        rarity: "SSR",
        rarityClass: "rarity-ssr",
        icon: "🧋",
        text: "Thẻ Trà Sữa Full Topping Không Đau Ví",
        sub: "Chiều nào cũng có người rủ và bao trà sữa"
    },
    {
        rarity: "SSR",
        rarityClass: "rarity-ssr",
        icon: "✈️",
        text: "Thẻ Xin Nghỉ Phép Là Duyệt Trong 1 Nốt Nhạc",
        sub: "Xách balo đi chơi quanh năm không bị réo"
    },
    {
        rarity: "SR",
        rarityClass: "rarity-sr",
        icon: "😴",
        text: "Thẻ Ngủ Nướng Thần Chưởng Vẫn Kịp Chấm Công",
        sub: "Dậy trễ 15 phút mà gặp toàn đèn xanh"
    },
    {
        rarity: "SSR",
        rarityClass: "rarity-ssr",
        icon: "💘",
        text: "Thẻ Độc Thân Vui Tính Hoặc Có Người Yêu Chiều",
        sub: "Vũ trụ tự chọn phiên bản hạnh phúc nhất cho chị"
    },
    {
        rarity: "SR",
        rarityClass: "rarity-sr",
        icon: "🛍️",
        text: "Thẻ Săn Sale Bách Phát Bách Trúng",
        sub: "Tay nhanh hơn 5G, chốt đơn mỏi tay ví vẫn đầy"
    },
    {
        rarity: "UR",
        rarityClass: "rarity-ur",
        icon: "🏆",
        text: "Thẻ Thăng Chức Vèo Vèo, Thưởng Tết Nặng Tay",
        sub: "Cuối năm đếm tiền thưởng mỏi tay khỏi tập tạ"
    },
    {
        rarity: "SR",
        rarityClass: "rarity-sr",
        icon: "🔧",
        text: "Thẻ Đụng Đâu Sửa Đó, Wifi Tự Mạnh",
        sub: "Tân kỹ sư đi tới đâu thiết bị ngoan tới đó"
    },
    {
        rarity: "SSR",
        rarityClass: "rarity-ssr",
        icon: "🎤",
        text: "Thẻ Quẩy Hết Mình, Sáng Mai Không Mệt",
        sub: "Tiệc tùng tới bến mà hôm sau vẫn tươi rói"
    }
];

let lastCardIndex = -1;

btnDraw.addEventListener('click', () => {
    gachaCard.classList.remove('flipped');
    btnDraw.disabled = true;
    btnDraw.innerText = "✨ Đang vận nội công...";

    setTimeout(() => {
        let nextIndex;
        do {
            nextIndex = Math.floor(Math.random() * cards.length);
        } while (cards.length > 1 && nextIndex === lastCardIndex);
        lastCardIndex = nextIndex;

        const chosen = cards[nextIndex];
        gachaCardBack.classList.remove('rarity-ur', 'rarity-ssr', 'rarity-sr');
        gachaCardBack.classList.add(chosen.rarityClass);
        gachaRarity.textContent = `${chosen.rarity} ★`;
        gachaIcon.textContent = chosen.icon;
        gachaResult.textContent = chosen.text;
        gachaSub.textContent = chosen.sub;

        gachaCard.classList.add('flipped');

        // Pháo hoa nhỏ chúc mừng khi mở thẻ
        if (typeof confetti === 'function') {
            confetti({
                particleCount: chosen.rarity === 'UR' ? 75 : 45,
                spread: 70,
                origin: { y: 0.6 },
                zIndex: 9999
            });
        }

        btnDraw.innerText = "🔄 Rút lại (Nếu nhân phẩm chưa tốt)";
        btnDraw.disabled = false;
    }, 600);
});

// --- Logic Lưu Bằng Tốt Nghiệp thành ảnh PNG ---
const btnSaveDiploma = document.getElementById('btn-save-diploma');
const diplomaCapture = document.getElementById('diploma-capture');

btnSaveDiploma.addEventListener('click', async () => {
    if (typeof html2canvas !== 'function') {
        alert("Không tải được thư viện xuất ảnh. Bạn hãy kiểm tra kết nối mạng hoặc chụp màn hình nhé!");
        return;
    }

    const originalText = btnSaveDiploma.innerText;
    btnSaveDiploma.disabled = true;
    btnSaveDiploma.innerText = "⏳ Đang tạo ảnh bằng...";
    diplomaCapture.classList.add('capturing');

    try {
        const canvas = await html2canvas(diplomaCapture, {
            scale: 2,
            useCORS: true,
            backgroundColor: '#fdfaf6'
        });

        const link = document.createElement('a');
        link.download = 'Bang-Tot-Nghiep-Le-Minh-Tam.png';
        link.href = canvas.toDataURL('image/png');
        link.click();

        btnSaveDiploma.innerText = "✅ Đã lưu Bằng Tốt Nghiệp!";
        setTimeout(() => {
            btnSaveDiploma.innerText = originalText;
            btnSaveDiploma.disabled = false;
        }, 2200);
    } catch (err) {
        console.error("Lỗi xuất ảnh bằng tốt nghiệp:", err);
        btnSaveDiploma.innerText = "📸 Chụp màn hình để lưu nhé!";
        setTimeout(() => {
            btnSaveDiploma.innerText = originalText;
            btnSaveDiploma.disabled = false;
        }, 2800);
    } finally {
        diplomaCapture.classList.remove('capturing');
    }
});

// --- Màn 5: Tâm thư bí mật (Hiệu ứng gõ chữ) ---
// Bạn có thể chỉnh sửa nội dung lời chúc & chữ ký ngay tại đây:
const SECRET_LETTER_CONFIG = {
    greeting: "Gửi chị Lê Minh Tâm,",
    content: `Vậy là hành trình đại học đầy mồ hôi, deadline và những đêm thức trắng cùng mạch điện tử cuối cùng cũng đã khép lại thật rực rỡ rồi!

Chúc mừng chị chính thức trở thành Tân Kỹ Sư Khoa Công Nghệ Điện Tử. Quãng đường phía trước chắc chắn sẽ có nhiều thử thách mới, nhưng với sự kiên trì, thông minh và tinh thần "chiến hết mình" của chị, em tin chị sẽ luôn tỏa sáng ở bất cứ đâu.

Chúc chị bước sang chặng đường mới luôn giữ được nụ cười rạng rỡ, công việc thuận lợi, lương thưởng ngập tràn, gặp toàn người dễ thương và lúc nào cũng thật nhiều sức khỏe, bình an nhé!`,
    signature: "— Em Ngọt 💛"
};

const letterGreetingEl = document.getElementById('letter-greeting');
const letterTextEl = document.getElementById('letter-text');
const letterBodyEl = document.getElementById('letter-body');
const letterFooterEl = document.getElementById('letter-footer');
const letterSignatureEl = document.getElementById('letter-signature');

let typingTimer = null;
let isLetterTyped = false;

function finishLetterImmediately() {
    if (typingTimer) {
        clearInterval(typingTimer);
        typingTimer = null;
    }
    letterTextEl.textContent = SECRET_LETTER_CONFIG.content;
    letterTextEl.classList.remove('typing');
    letterFooterEl.classList.add('visible');
    isLetterTyped = true;
}

function openSecretLetter() {
    nextScreen('screen-letter');
    letterGreetingEl.textContent = SECRET_LETTER_CONFIG.greeting;
    letterSignatureEl.textContent = SECRET_LETTER_CONFIG.signature;

    // Nếu đã chạy xong trước đó thì hiển thị luôn
    if (isLetterTyped) {
        finishLetterImmediately();
        return;
    }

    if (typingTimer) clearInterval(typingTimer);
    letterTextEl.textContent = "";
    letterTextEl.classList.add('typing');
    letterFooterEl.classList.remove('visible');

    let idx = 0;
    const fullText = SECRET_LETTER_CONFIG.content;
    typingTimer = setInterval(() => {
        idx += 1;
        letterTextEl.textContent = fullText.slice(0, idx);
        if (idx >= fullText.length) {
            finishLetterImmediately();
            if (typeof confetti === 'function') {
                confetti({
                    particleCount: 60,
                    spread: 75,
                    origin: { y: 0.7 },
                    zIndex: 9999
                });
            }
        }
    }, 28);
}

// Bấm vào thân thư để hiện nhanh toàn bộ nội dung nếu không muốn chờ gõ chữ
letterBodyEl.addEventListener('click', () => {
    if (!isLetterTyped) {
        finishLetterImmediately();
    }
});
