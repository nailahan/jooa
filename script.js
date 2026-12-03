lucide.createIcons();

class SoundEngine {
    constructor() {
        this.ctx = null;
        this.muted = false;
        this.songTimer = null;
    }

    init() {
        if (!this.ctx) {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            this.ctx = new AudioCtx();
        }
        if (this.ctx.state === 'suspended') {
            this.ctx.resume();
        }
    }

    playTone(freq, type, duration, vol = 0.08, delay = 0) {
        if (this.muted) return;
        this.init();
        const now = this.ctx.currentTime + delay;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, now);
        gain.gain.setValueAtTime(vol, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + duration);
    }

    step(isRunning = false) {
        this.playTone(isRunning ? 145 : 115, 'triangle', 0.055, 0.028);
    }

    interact() {
        this.playTone(523.25, 'sine', 0.11, 0.07);
        this.playTone(659.25, 'sine', 0.14, 0.07, 0.06);
    }

    sip() {
        this.playTone(340, 'sine', 0.14, 0.06);
        this.playTone(480, 'sine', 0.12, 0.05, 0.1);
    }

    sizzle() {
        this.playTone(210 + Math.random() * 90, 'sawtooth', 0.09, 0.025);
    }

    snore() {
        this.playTone(130, 'sine', 0.45, 0.035);
    }

    bubbles() {
        this.playTone(420 + Math.random() * 280, 'sine', 0.12, 0.04);
    }

    confettiPop() {
        for (let i = 0; i < 8; i++) {
            this.playTone(300 + i * 95, 'triangle', 0.18, 0.07, i * 0.04);
        }
    }

    playHappyBirthday() {
        if (this.muted) return;
        this.init();
        // Melodi "Happy Birthday to You" (Nada Dasar C)
        const notes = [
            { f: 261.63, d: 0.3, t: 0.0 },  { f: 261.63, d: 0.2, t: 0.35 },
            { f: 293.66, d: 0.5, t: 0.6 },  { f: 261.63, d: 0.5, t: 1.15 },
            { f: 349.23, d: 0.5, t: 1.7 },  { f: 329.63, d: 0.9, t: 2.25 },

            { f: 261.63, d: 0.3, t: 3.3 },  { f: 261.63, d: 0.2, t: 3.65 },
            { f: 293.66, d: 0.5, t: 3.9 },  { f: 261.63, d: 0.5, t: 4.45 },
            { f: 392.00, d: 0.5, t: 5.0 },  { f: 349.23, d: 0.9, t: 5.55 },

            { f: 261.63, d: 0.3, t: 6.6 },  { f: 261.63, d: 0.2, t: 6.95 },
            { f: 523.25, d: 0.5, t: 7.2 },  { f: 440.00, d: 0.5, t: 7.75 },
            { f: 349.23, d: 0.5, t: 8.3 },  { f: 329.63, d: 0.5, t: 8.85 },
            { f: 293.66, d: 0.9, t: 9.4 },

            { f: 466.16, d: 0.3, t: 10.4 }, { f: 466.16, d: 0.2, t: 10.75 },
            { f: 440.00, d: 0.5, t: 11.0 }, { f: 349.23, d: 0.5, t: 11.55 },
            { f: 392.00, d: 0.5, t: 12.1 }, { f: 349.23, d: 1.1, t: 12.65 }
        ];
        notes.forEach(n => {
            this.playTone(n.f, 'triangle', n.d, 0.085, n.t);
            this.playTone(n.f * 0.5, 'sine', n.d, 0.04, n.t);
        });
    }
}
const sfx = new SoundEngine();

const birthdayConfig = {
    name: '승준',
    age: 22,
    sender: '공주',
    message: '무슨 말을 해야 할지 모르겠는데, 겨울에는 따뜻하게, 여름에는 시원하게 잘 지냈으면 좋겠다'
};

const ROOMS = [
    {
        id: 'bedroom',
        name: '안방',
        x: 60, y: 120, w: 380, h: 420,
        floorColor: '#9c6b49', plankColor: '#875a3b',
        lightOn: true, lampPos: { x: 240, y: 260 }
    },
    {
        id: 'living',
        name: '거실 & 영사기',
        x: 480, y: 120, w: 560, h: 420,
        floorColor: '#8d5b3c', plankColor: '#7a4d31',
        lightOn: true, lampPos: { x: 760, y: 310 }
    },
    {
        id: 'bathroom',
        name: '화장실',
        x: 60, y: 580, w: 380, h: 340,
        floorColor: '#b8c4c2', plankColor: '#9aa8a6', isTile: true,
        lightOn: true, lampPos: { x: 250, y: 740 }
    },
    {
        id: 'kitchen',
        name: '주방',
        x: 480, y: 580, w: 560, h: 340,
        floorColor: '#c9a679', plankColor: '#b39064', isTile: true,
        lightOn: true, lampPos: { x: 760, y: 740 }
    },
    {
        id: 'patio',
        name: '테라스 & 노을 정원',
        x: 1080, y: 160, w: 300, h: 380,
        floorColor: '#4e6e48', plankColor: '#3f5c3a', isOutdoor: true,
        lightOn: true, lampPos: { x: 1220, y: 330 }
    }
];

const DOORWAYS = [
    { x: 440, y: 265, w: 40, h: 135, floorColor: '#7c4d30', labelA: '거실 →', labelB: '← 침실', axis: 'x' },
    { x: 695, y: 540, w: 135, h: 40, floorColor: '#7c4d30', labelA: '주방 ↓', labelB: '거실 ↑', axis: 'y' },
    { x: 185, y: 540, w: 135, h: 40, floorColor: '#889694', labelA: '화장실 ↓', labelB: '침실 ↑', axis: 'y' },
    { x: 1040, y: 280, w: 40, h: 135, floorColor: '#7c4d30', labelA: '테라스 →', labelB: '← 거실', axis: 'x' }
];

const ROOM_CENTERS = {
    bedroom: { x: 265, y: 380 },
    living: { x: 760, y: 310 },
    bathroom: { x: 250, y: 740 },
    kitchen: { x: 760, y: 740 },
    patio: { x: 1185, y: 345 }
};

const WORLD_OBJECTS = [

    {
        id: 'bed_main', room: 'bedroom', name: '푹신한 침대',
        x: 85, y: 145, w: 125, h: 165, solid: true,
        type: 'bed', prompt: '침대에서 자기', color: '#d97757'
    },
    {
        id: 'nightstand_note', room: 'bedroom', name: '협탁과 쪽지',
        x: 225, y: 145, w: 58, h: 52, solid: true,
        type: 'morning_note', prompt: '작은 쪽지 읽기', color: '#5c3a21'
    },
    {
        id: 'cassette_shelf', room: 'bedroom', name: '오래된 카세트 선반',
        x: 310, y: 140, w: 95, h: 52, solid: true,
        type: 'memory_cassette', prompt: '카세트 가져가기', color: '#4a2e1b'
    },


    {
        id: 'sofa_living', room: 'living', name: '푹신한 거실 소파',
        x: 530, y: 245, w: 115, h: 56, solid: true,
        type: 'sofa', prompt: '소파에 앉기', color: '#b85d43',
        seatPos: { x: 587, y: 274, dir: 'up' }
    },
    {
        id: 'projector_table', room: 'living', name: '추억 영사기 테이블',
        x: 705, y: 145, w: 115, h: 62, solid: true,
        type: 'projector', prompt: '영사기 살펴보기', color: '#4c1d95'
    },
    {
        id: 'center_party_table', room: 'living', name: '거실 테이블',
        x: 700, y: 310, w: 125, h: 68, solid: true,
        type: 'party_table', prompt: '거실 테이블', color: '#6e472b',
        hasCake: false, candleLit: false
    },
    {
        id: 'desk_letter', room: 'living', name: '편지와 식은 커피',
        x: 880, y: 145, w: 130, h: 60, solid: true,
        type: 'handwritten_letter', prompt: '손편지 읽기', color: '#5c3a21'
    },

    {
        id: 'bathtub_bath', room: 'bathroom', name: '따뜻한 거품 욕조',
        x: 82, y: 655, w: 105, h: 170, solid: true,
        type: 'bathtub', prompt: '거품 목욕하기', color: '#e0f2fe'
    },
    {
        id: 'sink_bath', room: 'bathroom', name: '세면대와 거울',
        x: 315, y: 635, w: 105, h: 55, solid: true,
        type: 'sink', prompt: '상쾌하게 세수하기', color: '#f8fafc'
    },

    {
        id: 'cake_station', room: 'kitchen', name: '오븐과 케이크 작업대',
        x: 500, y: 625, w: 110, h: 60, solid: true,
        type: 'cake_station', prompt: '생일 케이크 만들기', color: '#be185d'
    },
    {
        id: 'stove_kitchen', room: 'kitchen', name: '가스레인지',
        x: 625, y: 625, w: 95, h: 60, solid: true,
        type: 'stove', prompt: '요리하기', color: '#334155'
    },
    {
        id: 'coffee_machine', room: 'kitchen', name: '커피 & 티 머신',
        x: 880, y: 615, w: 95, h: 58, solid: true,
        type: 'coffee_maker', prompt: '따뜻한 커피 내려 마시기', color: '#78350f'
    },
    {
        id: 'dining_table', room: 'kitchen', name: '식탁과 의자',
        x: 830, y: 765, w: 150, h: 80, solid: true,
        type: 'dining_table', prompt: '식탁에 앉아 먹기', color: '#6e472b'
    },

    {
        id: 'patio_bench', room: 'patio', name: '정원 나무 벤치',
        x: 1185, y: 185, w: 110, h: 48, solid: true,
        type: 'sofa', prompt: '벤치에 앉기', color: '#92400e',
        seatPos: { x: 1240, y: 210, dir: 'down' }
    },
    {
        id: 'patio_polaroid', room: 'patio', name: '정원 테이블과 폴라로이드',
        x: 1195, y: 315, w: 105, h: 68, solid: true,
        type: 'memory_polaroid', prompt: '폴라로이드 사진 가져가기', color: '#a16207'
    },
    {
        id: 'patio_plants', room: 'patio', name: '정원 화분',
        x: 1150, y: 465, w: 160, h: 50, solid: true,
        type: 'plants', prompt: '꽃에 물 주기', color: '#15803d'
    }
];

const cakeState = {
    cream: '#fbcfe8',
    topping: 'strawberry',
    baked: false
};

const gameState = {
    player: {
        x: 260,
        y: 265,
        vx: 0,
        vy: 0,
        radius: 12,
        maxSpeed: 225,
        sprintSpeed: 320,
        accel: 2100,
        friction: 1650,
        dir: 'down',
        walkCycle: 0,
        waypoints: [],
        actionState: null, // 'sleeping' | 'drinking' | 'eating' | 'bathing' | 'cooking' | 'sitting'
        actionTimer: 0,
        actionDuration: 0,
        actionData: null,
        savedPos: null
    },
    stats: {
        energy: 70,
        hunger: 55,
        hygiene: 65,
        mood: 75
    },
    inventory: [],
    memories: {
        cassette: false,
        polaroid: false,
        cake: false
    },
    quests: [
        { id: 'read_note', text: '침실 협탁의 아침 쪽지 읽기', done: false },
        { id: 'get_cassette', text: '침실 선반에서 카세트테이프 찾기', done: false },
        { id: 'get_polaroid', text: '테라스 테이블의 폴라로이드 가져가기', done: false },
        { id: 'bake_cake', text: '주방에서 생일 케이크 만들고 꾸미기', done: false },
        { id: 'start_party', text: '거실의 영사기 켜기!', done: false }
    ],
    isNight: false,
    currentRoom: '안방',
    activeInteractable: null,
    stepTimer: 0,
    partyMode: false,
    candlesBlown: false,
    blowProgress: 0,
    isHoldingBlow: false,
    micActive: false
};

const particles = [];
const balloons = [];

function spawnParticle(p) {
    particles.push({
        x: p.x, y: p.y,
        vx: p.vx || 0, vy: p.vy || -20,
        life: p.life || 1.0, maxLife: p.life || 1.0,
        size: p.size || 4,
        color: p.color || '#ffffff',
        text: p.text || null,
        gravity: p.gravity || 0
    });
}

const keys = {
    w: false, a: false, s: false, d: false,
    ArrowUp: false, ArrowLeft: false, ArrowDown: false, ArrowRight: false,
    Shift: false
};

const joystickInput = { x: 0, y: 0, active: false };

const KEY_CODES = { KeyW: 'w', KeyA: 'a', KeyS: 's', KeyD: 'd', KeyE: 'e' };
const getKey = (e) => KEY_CODES[e.code] || e.key;

window.addEventListener('keydown', (e) => {
    const key = getKey(e);
    if (document.activeElement && ['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;

    if (key in keys) keys[key] = true;
    if (e.key === 'Shift') keys.Shift = true;

    if (['w', 'a', 's', 'd', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(key)) {
        if (gameState.player.actionState === 'sitting') {
            standUpFromSeat();
        }
    }

    if (key === 'e' || key === ' ') {
        if (!isAnyModalOpen() && gameState.player.actionState === 'sitting') {
            e.preventDefault();
            standUpFromSeat();
        } else if (!isAnyModalOpen() && !gameState.player.actionState && gameState.activeInteractable) {
            e.preventDefault();
            triggerInteraction(gameState.activeInteractable);
        }
    }
    if (e.key === 'Escape') {
        closeAllModals();
    }
});

window.addEventListener('keyup', (e) => {
    const key = getKey(e);
    if (key in keys) keys[key] = false;
    if (e.key === 'Shift') keys.Shift = false;
});

const joyZone = document.getElementById('joystickZone');
const joyKnob = document.getElementById('joystickKnob');
let joyTouchId = null;

function handleJoystickMove(clientX, clientY) {
    const rect = joyZone.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const maxDist = rect.width / 2 - 18;

    let dx = clientX - centerX;
    let dy = clientY - centerY;
    const dist = Math.hypot(dx, dy);

    if (dist > maxDist) {
        dx = (dx / dist) * maxDist;
        dy = (dy / dist) * maxDist;
    }

    joyKnob.style.transform = `translate(${dx}px, ${dy}px)`;
    joystickInput.x = dx / maxDist;
    joystickInput.y = dy / maxDist;
    joystickInput.active = true;
}

joyZone.addEventListener('touchstart', (e) => {
    e.preventDefault();
    const t = e.changedTouches[0];
    joyTouchId = t.identifier;
    handleJoystickMove(t.clientX, t.clientY);
});

joyZone.addEventListener('touchmove', (e) => {
    e.preventDefault();
    for (let i = 0; i < e.changedTouches.length; i++) {
        if (e.changedTouches[i].identifier === joyTouchId) {
            handleJoystickMove(e.changedTouches[i].clientX, e.changedTouches[i].clientY);
        }
    }
});

const resetJoystick = () => {
    joyTouchId = null;
    joyKnob.style.transform = 'translate(0px, 0px)';
    joystickInput.x = 0;
    joystickInput.y = 0;
    joystickInput.active = false;
};
joyZone.addEventListener('touchend', resetJoystick);
joyZone.addEventListener('touchcancel', resetJoystick);

document.getElementById('btnMobileInteract').addEventListener('click', () => {
    if (gameState.player.actionState === 'sitting') {
        standUpFromSeat();
    } else if (!gameState.player.actionState && gameState.activeInteractable) {
        triggerInteraction(gameState.activeInteractable);
    }
});

document.getElementById('btnInteractFloating').addEventListener('click', () => {
    if (gameState.player.actionState === 'sitting') {
        standUpFromSeat();
    } else if (!gameState.player.actionState && gameState.activeInteractable) {
        triggerInteraction(gameState.activeInteractable);
    }
});

function getRoomIdAt(x, y) {
    for (const r of ROOMS) {
        if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) return r.id;
    }
    return null;
}

function setAutoWalkDestination(targetX, targetY) {
    if (isAnyModalOpen()) return;
    const p = gameState.player;
    if (p.actionState === 'sitting') standUpFromSeat();
    if (p.actionState) return;

    const currentRoomId = getRoomIdAt(p.x, p.y) || 'living';
    const targetRoomId = getRoomIdAt(targetX, targetY);
    if (!targetRoomId) return;

    const waypoints = [];
    const doorBedLiving = { x: 460, y: 332 };
    const doorLivingKitchen = { x: 762, y: 560 };
    const doorBedBath = { x: 252, y: 560 };
    const doorLivingPatio = { x: 1060, y: 347 };

    const roomPaths = {
        bedroom: {
            living: [doorBedLiving],
            kitchen: [doorBedLiving, ROOM_CENTERS.living, doorLivingKitchen],
            bathroom: [doorBedBath],
            patio: [doorBedLiving, ROOM_CENTERS.living, doorLivingPatio]
        },
        living: {
            bedroom: [doorBedLiving],
            kitchen: [doorLivingKitchen],
            bathroom: [doorBedLiving, ROOM_CENTERS.bedroom, doorBedBath],
            patio: [doorLivingPatio]
        },
        kitchen: {
            living: [doorLivingKitchen],
            bedroom: [doorLivingKitchen, ROOM_CENTERS.living, doorBedLiving],
            bathroom: [doorLivingKitchen, ROOM_CENTERS.living, doorBedLiving, ROOM_CENTERS.bedroom, doorBedBath],
            patio: [doorLivingKitchen, ROOM_CENTERS.living, doorLivingPatio]
        },
        bathroom: {
            bedroom: [doorBedBath],
            living: [doorBedBath, ROOM_CENTERS.bedroom, doorBedLiving],
            kitchen: [doorBedBath, ROOM_CENTERS.bedroom, doorBedLiving, ROOM_CENTERS.living, doorLivingKitchen],
            patio: [doorBedBath, ROOM_CENTERS.bedroom, doorBedLiving, ROOM_CENTERS.living, doorLivingPatio]
        },
        patio: {
            living: [doorLivingPatio],
            bedroom: [doorLivingPatio, ROOM_CENTERS.living, doorBedLiving],
            kitchen: [doorLivingPatio, ROOM_CENTERS.living, doorLivingKitchen],
            bathroom: [doorLivingPatio, ROOM_CENTERS.living, doorBedLiving, ROOM_CENTERS.bedroom, doorBedBath]
        }
    };

    if (currentRoomId !== targetRoomId && roomPaths[currentRoomId] && roomPaths[currentRoomId][targetRoomId]) {
        waypoints.push(...roomPaths[currentRoomId][targetRoomId]);
    }
    waypoints.push({ x: targetX, y: targetY });
    p.waypoints = waypoints;
}

document.getElementById('gameCanvas').addEventListener('click', (e) => {
    if (isAnyModalOpen()) return;
    const rect = canvas.getBoundingClientRect();
    const worldX = (e.clientX - rect.left) - canvas.width / 2 + camera.x;
    const worldY = (e.clientY - rect.top) - canvas.height / 2 + camera.y;
    setAutoWalkDestination(worldX, worldY);
});

document.getElementById('minimapCanvas').addEventListener('click', (e) => {
    const rect = miniCanvas.getBoundingClientRect();
    const scale = 0.098;
    const worldX = ((e.clientX - rect.left) - 4) / scale;
    const worldY = ((e.clientY - rect.top) - 4) / scale;
    const clickedRoom = getRoomIdAt(worldX, worldY);
    if (clickedRoom && ROOM_CENTERS[clickedRoom]) {
        setAutoWalkDestination(ROOM_CENTERS[clickedRoom].x, ROOM_CENTERS[clickedRoom].y);
        showToast('🚶 선택한 방으로 가는 중...');
    }
});

const MODAL_IDS = [
    'modalLetter', 'modalCakeMaker', 'modalCooking',
    'modalProjector', 'modalBirthdayCard', 'modalTvMv'
];

function isAnyModalOpen() {
    return MODAL_IDS.some(id => {
        const el = document.getElementById(id);
        return el && !el.classList.contains('hidden');
    });
}

function openModal(id) {
    const el = document.getElementById(id);
    if (el) el.classList.remove('hidden');
    lucide.createIcons();
}

function closeModal(id) {
    const el = document.getElementById(id);
    if (el) el.classList.add('hidden');
}

function closeAllModals() {
    MODAL_IDS.forEach(id => closeModal(id));
}

function closeTvModal() {
    closeModal('modalTvMv');
}

function showToast(msg) {
    const container = document.getElementById('toastContainer');
    const el = document.createElement('div');
    el.className = 'toast-item';
    el.textContent = msg;
    container.appendChild(el);
    setTimeout(() => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(-8px)';
        setTimeout(() => el.remove(), 300);
    }, 2800);
}

function updateRealTimeClock() {
    const now = new Date();
    const hours = now.getHours();
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const formattedHours = String(hours).padStart(2, '0');

    let atmosphere = '노을빛 저녁';
    if (hours >= 5 && hours < 11) {
        atmosphere = '상쾌한 아침';
    } else if (hours >= 11 && hours < 15) {
        atmosphere = '따뜻한 낮';
    } else if (hours >= 15 && hours < 18) {
        atmosphere = '고요한 오후';
    } else {
        atmosphere = '포근한 밤';
    }

    const timeEl = document.getElementById('timeOfDayText');
    if (timeEl) {
        timeEl.textContent = `${formattedHours}:${minutes} • ${atmosphere}`;
    }

    if (!gameState.manualTimeOverride) {
        gameState.isNight = (hours >= 18 || hours < 5);
    }
}

function updateStatsUI() {
    const s = gameState.stats;
    const clamp = v => Math.max(0, Math.min(100, Math.round(v)));
    s.energy = clamp(s.energy);
    s.hunger = clamp(s.hunger);
    s.hygiene = clamp(s.hygiene);
    s.mood = clamp(s.mood);

    document.getElementById('statEnergyText').textContent = s.energy + '%';
    document.getElementById('statEnergyBar').style.width = s.energy + '%';
    document.getElementById('statHungerText').textContent = s.hunger + '%';
    document.getElementById('statHungerBar').style.width = s.hunger + '%';
    document.getElementById('statHygieneText').textContent = s.hygiene + '%';
    document.getElementById('statHygieneBar').style.width = s.hygiene + '%';
    document.getElementById('statMoodText').textContent = s.mood + '%';
    document.getElementById('statMoodBar').style.width = s.mood + '%';
}

function renderInventory() {
    const container = document.getElementById('inventorySlots');
    container.innerHTML = '';
    for (let i = 0; i < 5; i++) {
        const item = gameState.inventory[i];
        const slot = document.createElement('button');
        slot.className = item ? 'inv-slot inv-slot-filled' : 'inv-slot';
        if (item) {
            slot.innerHTML = `<span class="inv-slot-icon">${item.icon}</span><span class="inv-slot-name">${item.name}</span>`;
            slot.title = item.name + ' (클릭해서 사용)';
            slot.onclick = () => useInventoryItem(i);
        } else {
            slot.innerHTML = `<span class="inv-slot-empty-dot">•</span>`;
        }
        container.appendChild(slot);
    }
}

function addInventoryItem(item) {
    if (gameState.inventory.length >= 5) {
        gameState.inventory.shift();
    }
    gameState.inventory.push(item);
    renderInventory();
}

function useInventoryItem(index) {
    const item = gameState.inventory[index];
    if (!item) return;
    if (item.type === 'food') {
        gameState.inventory.splice(index, 1);
        renderInventory();
        startTimedAction('eating', 2.4, {
            hunger: item.hunger || 35,
            energy: item.energy || 10,
            mood: item.mood || 10,
            msg: `😋 ${item.name}, 맛있게 먹는 중!`
        });
    } else if (item.type === 'memory') {
        showToast(`✨ ${item.name}: 조각이 저장됐어!`);
    }
}

function completeQuest(questId) {
    const q = gameState.quests.find(item => item.id === questId);
    if (q && !q.done) {
        q.done = true;
        renderQuests();
        showToast(`✅ 미션 완료: ${q.text}`);
    }
}

function renderQuests() {
    const list = document.getElementById('questList');
    list.innerHTML = '';
    let doneCount = 0;
    gameState.quests.forEach(q => {
        if (q.done) doneCount++;
        const li = document.createElement('li');
        li.className = q.done ? 'quest-item quest-item-done' : 'quest-item';
        li.innerHTML = `<span>${q.done ? '✅' : '⬜'}</span><span>${q.text}</span>`;
        list.appendChild(li);
    });
    document.getElementById('questProgressCount').textContent = `${doneCount}/${gameState.quests.length}`;
}

function startTimedAction(state, duration, data = {}) {
    const p = gameState.player;
    p.waypoints = [];
    p.vx = 0;
    p.vy = 0;
    p.savedPos = { x: p.x, y: p.y };
    if (data.pos) {
        p.x = data.pos.x;
        p.y = data.pos.y;
    }
    p.actionState = state;
    p.actionTimer = 0;
    p.actionDuration = duration;
    p.actionData = data;
}

function sitOnFurniture(obj) {
    const p = gameState.player;
    p.waypoints = [];
    p.vx = 0;
    p.vy = 0;
    p.savedPos = { x: p.x, y: p.y };
    if (obj.seatPos) {
        p.x = obj.seatPos.x;
        p.y = obj.seatPos.y;
        p.dir = obj.seatPos.dir || 'down';
    }
    p.actionState = 'sitting';
    p.actionTimer = 0;
    sfx.interact();
    showToast(`🪑 ${obj.name}에 앉아 쉬는 중. 움직이거나 스페이스를 누르면 일어나.`);
}

function standUpFromSeat() {
    const p = gameState.player;
    if (p.actionState !== 'sitting') return;
    if (p.savedPos) {
        p.x = p.savedPos.x;
        p.y = p.savedPos.y;
        p.savedPos = null;
    }
    p.actionState = null;
    p.dir = 'down';
}

function updateCharacterAction(dt) {
    const p = gameState.player;
    p.actionTimer += dt;

    if (p.actionState === 'sitting') {
        gameState.stats.energy = Math.min(100, gameState.stats.energy + dt * 1.5);
        updateStatsUI();
        return;
    }

    if (p.actionState === 'sleeping' && Math.random() < 0.08) {
        sfx.snore();
        spawnParticle({ x: p.x + 12, y: p.y - 36, vy: -22, life: 1.3, text: 'Zzz', color: '#fde68a' });
    } else if (p.actionState === 'drinking' && Math.random() < 0.15) {
        sfx.sip();
        spawnParticle({ x: p.x + 10, y: p.y - 16, vy: -18, life: 0.8, size: 3, color: 'rgba(255,255,255,0.6)' });
    } else if (p.actionState === 'bathing' && Math.random() < 0.25) {
        sfx.bubbles();
        spawnParticle({ x: p.x + (Math.random() - 0.5) * 40, y: p.y + (Math.random() - 0.5) * 50, vy: -16, life: 0.9, size: 5, color: '#ffffff' });
    } else if (p.actionState === 'cooking' && Math.random() < 0.22) {
        sfx.sizzle();
        spawnParticle({ x: p.x + (Math.random() - 0.5) * 18, y: p.y - 24, vy: -24, life: 0.7, size: 4, color: '#fdba74' });
    }

    if (p.actionTimer >= p.actionDuration) {
        const finishedState = p.actionState;
        const d = p.actionData || {};
        if (p.savedPos) {
            p.x = p.savedPos.x;
            p.y = p.savedPos.y;
            p.savedPos = null;
        }
        p.actionState = null;

        if (finishedState === 'sleeping') {
            gameState.stats.energy += 45;
            gameState.stats.mood += 10;
            showToast('😴 개운하게 잘 잤어!');
        } else if (finishedState === 'drinking') {
            gameState.stats.energy += 20;
            gameState.stats.mood += 15;
            showToast('☕ 따뜻한 커피, 정말 맛있어!');
        } else if (finishedState === 'bathing') {
            gameState.stats.hygiene += 45;
            gameState.stats.mood += 15;
            showToast('🛁 거품 목욕 끝! 좋은 향기가 나!');
        } else if (finishedState === 'cooking') {
            addInventoryItem({ name: d.dishName, icon: d.icon, type: 'food', hunger: d.hunger, energy: d.energy, mood: d.mood });
            showToast(`🍳 ${d.dishName} 완성! 가방에 넣었어!`);
        } else if (finishedState === 'eating') {
            gameState.stats.hunger += d.hunger || 35;
            gameState.stats.energy += d.energy || 10;
            gameState.stats.mood += d.mood || 10;
            showToast(d.msg || '🍽️ 맛있게 다 먹었어!');
        }
        updateStatsUI();
    }
}

function triggerInteraction(obj) {
    sfx.interact();
    switch (obj.type) {
        case 'bed':
            startTimedAction('sleeping', 3.4, { pos: { x: obj.x + obj.w / 2, y: obj.y + 52 } });
            showToast('💤 침대에서 쿨쿨 자는 중...');
            break;
        case 'sofa':
            sitOnFurniture(obj);
            break;
        case 'morning_note':
            document.getElementById('letterTag').textContent = '쪽지 • 침실';
            document.getElementById('letterTitle').textContent = `Hallo, ${birthdayConfig.name}!`;
            document.getElementById('letterBody').innerHTML = `<p>Sejujurnya ini pertama kali aku bikin game dan ternyata lumayan challenging, jadi i'm so sorry kalau gamenya sederhana banget. anyway enjoy yaa!!</p>`;
            document.getElementById('letterSignature').textContent = `— ${birthdayConfig.sender}`;
            openModal('modalLetter');
            completeQuest('read_note');
            break;
        case 'handwritten_letter':
            document.getElementById('letterTag').textContent = '손편지 • 거실';
            document.getElementById('letterTitle').textContent = `Hello again, ${birthdayConfig.name}`;
            document.getElementById('letterBody').innerHTML = `<p>harusnya aku ngasih link ini pas hari kamu ulang tahun. tapi karena ngga bisa maaf ya aku baru ngasih sekarang</p>`;
            document.getElementById('letterSignature').textContent = `— ${birthdayConfig.sender}`;
            openModal('modalLetter');
            break;
        case 'memory_cassette':
            if (!gameState.memories.cassette) {
                gameState.memories.cassette = true;
                addInventoryItem({ name: '카세트', icon: '📼', type: 'memory' });
                completeQuest('get_cassette');
                updateProjectorBadges();
            } else {
                showToast('📼 카세트테이프는 이미 가방에 있어.');
            }
            break;
        case 'memory_polaroid':
            if (!gameState.memories.polaroid) {
                gameState.memories.polaroid = true;
                addInventoryItem({ name: '폴라로이드', icon: '📸', type: 'memory' });
                completeQuest('get_polaroid');
                updateProjectorBadges();
            } else {
                showToast('📸 폴라로이드 사진은 이미 가방에 있어.');
            }
            break;
        case 'bathtub':
            startTimedAction('bathing', 3.2, { pos: { x: obj.x + obj.w / 2, y: obj.y + 62 } });
            showToast('🛁 따뜻한 거품 욕조에 몸을 담그는 중...');
            break;
        case 'sink':
            gameState.stats.hygiene += 20;
            updateStatsUI();
            showToast('💦 시원한 물로 세수했어!');
            break;
        case 'cake_station':
            openModal('modalCakeMaker');
            drawCakePreview();
            break;
        case 'stove':
            openModal('modalCooking');
            break;
        case 'coffee_maker':
            startTimedAction('drinking', 2.4);
            showToast('☕ 따뜻한 커피를 내려 마시는 중...');
            break;
        case 'dining_table': {
            const foodIdx = gameState.inventory.findIndex(i => i.type === 'food');
            if (foodIdx !== -1) {
                useInventoryItem(foodIdx);
            } else {
                showToast('🍽️ 먼저 가스레인지에서 음식을 만들어 줘!');
            }
            break;
        }
        case 'plants':
            gameState.stats.mood += 12;
            updateStatsUI();
            showToast('🌿 꽃에 물을 주니 공기가 상쾌해!');
            break;
        case 'projector':
            updateProjectorBadges();
            openModal('modalProjector');
            break;
        case 'party_table':
            if (gameState.partyMode && !gameState.candlesBlown) {
                document.getElementById('blowCandleOverlay').classList.remove('hidden');
            } else {
                showToast('🕯️ 거실 테이블은 파티 준비 완료!');
            }
            break;
    }
}

function setCakeStyle(prop, val) {
    cakeState[prop] = val;
    drawCakePreview();
}

function drawCakePreview() {
    const c = document.getElementById('cakePreviewCanvas');
    if (!c) return;
    const cctx = c.getContext('2d');
    cctx.clearRect(0, 0, c.width, c.height);

    // Piring kue
    cctx.fillStyle = '#e2e8f0';
    cctx.beginPath();
    cctx.ellipse(90, 114, 65, 16, 0, 0, Math.PI * 2);
    cctx.fill();

    // Badan kue
    cctx.fillStyle = cakeState.cream;
    cctx.beginPath();
    cctx.roundRect(42, 62, 96, 48, 12);
    cctx.fill();

    // Topping
    for (let tx = 54; tx <= 126; tx += 18) {
        cctx.fillStyle = cakeState.topping === 'strawberry' ? '#f43f5e' : cakeState.topping === 'choco' ? '#451a03' : '#38bdf8';
        cctx.beginPath();
        cctx.arc(tx, 62, 5, 0, Math.PI * 2);
        cctx.fill();
    }

    // Lilin & Api
    cctx.fillStyle = '#ffffff';
    cctx.fillRect(86, 36, 8, 26);
    cctx.fillStyle = '#fbbf24';
    cctx.beginPath();
    cctx.ellipse(90, 28, 5, 8, 0, 0, Math.PI * 2);
    cctx.fill();
}

function finishBakingCake() {
    cakeState.baked = true;
    gameState.memories.cake = true;
    addInventoryItem({ name: '케이크', icon: '🎂', type: 'memory' });
    completeQuest('bake_cake');
    updateProjectorBadges();
    closeModal('modalCakeMaker');
    showToast('🎂 특별한 생일 케이크 완성!');
}

function startCharacterCooking(dishName, icon, hunger, energy, mood) {
    closeModal('modalCooking');
    startTimedAction('cooking', 2.6, { dishName, icon, hunger, energy, mood });
    showToast(`🍳 ${dishName} 요리하는 중...`);
}

function updateProjectorBadges() {
    const setBadge = (id, ok, label) => {
        const el = document.getElementById(id);
        el.textContent = (ok ? '✅ ' : '⬜ ') + label;
        el.className = ok ? 'memory-badge-ready' : 'memory-badge';
    };
    setBadge('badgeMemory1', gameState.memories.cassette, '카세트테이프');
    setBadge('badgeMemory2', gameState.memories.polaroid, '테라스 폴라로이드');
    setBadge('badgeMemory3', gameState.memories.cake, '생일 케이크');

    const m = gameState.memories;
    const ready = m.cassette && m.polaroid && m.cake;
    const btn = document.getElementById('btnStartSurpriseParty');
    btn.disabled = !ready;
    btn.classList.toggle('btn-disabled', !ready);
}

function triggerSurpriseParty() {
    const { cassette, polaroid, cake } = gameState.memories;
    if (!cassette || !polaroid || !cake) return;
    closeModal('modalProjector');
    completeQuest('start_party');
    gameState.partyMode = true;
    gameState.candlesBlown = false;
    gameState.blowProgress = 0;

    const partyTable = WORLD_OBJECTS.find(o => o.id === 'center_party_table');
    if (partyTable) {
        partyTable.hasCake = true;
        partyTable.candleLit = true;
    }

    sfx.confettiPop();
    sfx.playHappyBirthday();

    const colors = ['#f43f5e', '#fbbf24', '#38bdf8', '#a855f7', '#34d399'];
    for (let i = 0; i < 90; i++) {
        spawnParticle({
            x: 760 + (Math.random() - 0.5) * 340,
            y: 260 + (Math.random() - 0.5) * 160,
            vx: (Math.random() - 0.5) * 220,
            vy: -80 - Math.random() * 140,
            gravity: 160,
            life: 3.2,
            size: 5,
            color: colors[i % colors.length]
        });
    }
    for (let b = 0; b < 8; b++) {
        balloons.push({
            x: 560 + b * 55,
            y: 480 + Math.random() * 40,
            vy: -28 - Math.random() * 15,
            color: colors[b % colors.length]
        });
    }

    document.getElementById('blowCandleOverlay').classList.remove('hidden');
    showToast(`🎉 생일 축하해, ${birthdayConfig.name}! 촛불을 꺼 봐!`);
}

function openBirthdayCardModal() {
    document.getElementById('cardFrontName').textContent = `${birthdayConfig.name}`;
    document.getElementById('cardFrontAge').textContent = birthdayConfig.age;
    openModal('modalBirthdayCard');
}

function toggleCardFlip() {
    document.getElementById('birthdayCardInner').classList.toggle('is-open');
}

function downloadBirthdayCard() {
    const c = document.createElement('canvas');
    c.width = 800;
    c.height = 500;
    const ctx2 = c.getContext('2d');
    ctx2.fillStyle = '#fdf6e3';
    ctx2.fillRect(0, 0, 800, 500);
    ctx2.strokeStyle = '#d97706';
    ctx2.lineWidth = 10;
    ctx2.strokeRect(20, 20, 760, 460);

    ctx2.fillStyle = '#9f1239';
    ctx2.font = 'bold 36px Georgia, "Noto Sans KR", serif';
    ctx2.textAlign = 'center';
    ctx2.fillText(`${birthdayConfig.name}, ${birthdayConfig.age}번째 생일 축하해!`, 400, 105);

    ctx2.fillStyle = '#292524';
    ctx2.font = '22px Georgia, "Noto Sans KR", serif';
    const words = document.getElementById('cardInsideMessage').innerText.replace(/\s+/g, ' ').trim().split(' ');
    let line = '';
    let y = 180;
    for (const w of words) {
        const test = line + w + ' ';
        if (ctx2.measureText(test).width > 640) {
            ctx2.fillText(line, 400, y);
            line = w + ' ';
            y += 34;
        } else {
            line = test;
        }
    }
    ctx2.fillText(line, 400, y);

    ctx2.fillStyle = '#b45309';
    ctx2.font = 'italic bold 24px Georgia, "Noto Sans KR", serif';
    ctx2.fillText(document.getElementById('cardSenderName').innerText, 400, 420);

    const link = document.createElement('a');
    link.download = `생일카드_${birthdayConfig.name}.png`;
    link.href = c.toDataURL('image/png');
    link.click();
}

// Kontrol HUD & Tiup Lilin
document.getElementById('btnToggleTime').addEventListener('click', () => {
    gameState.manualTimeOverride = true;
    gameState.isNight = !gameState.isNight;
    updateRealTimeClock();
});
document.getElementById('btnMute').addEventListener('click', () => {
    sfx.muted = !sfx.muted;
    document.getElementById('muteIcon').setAttribute('data-lucide', sfx.muted ? 'volume-x' : 'volume-2');
    lucide.createIcons();
});
document.getElementById('btnToggleQuests').addEventListener('click', () => {
    document.getElementById('questList').classList.toggle('hidden');
    document.getElementById('questChevron').classList.toggle('rotate-180');
});

const btnHoldBlow = document.getElementById('btnHoldBlow');
btnHoldBlow.addEventListener('mousedown', () => gameState.isHoldingBlow = true);
btnHoldBlow.addEventListener('mouseup', () => gameState.isHoldingBlow = false);
btnHoldBlow.addEventListener('mouseleave', () => gameState.isHoldingBlow = false);
btnHoldBlow.addEventListener('touchstart', (e) => { e.preventDefault(); gameState.isHoldingBlow = true; });
btnHoldBlow.addEventListener('touchend', () => gameState.isHoldingBlow = false);

function isPointWalkable(x, y, r) {
    const inRoom = ROOMS.some(rm => x - r >= rm.x && x + r <= rm.x + rm.w && y - r >= rm.y && y + r <= rm.y + rm.h);
    const inDoor = DOORWAYS.some(d => {
        if (d.axis === 'x') return x >= d.x - r && x <= d.x + d.w + r && y - r >= d.y && y + r <= d.y + d.h;
        return x - r >= d.x && x + r <= d.x + d.w && y >= d.y - r && y <= d.y + d.h + r;
    });
    if (!inRoom && !inDoor) return false;

    for (const obj of WORLD_OBJECTS) {
        if (!obj.solid) continue;
        if (x + r > obj.x && x - r < obj.x + obj.w && y + r > obj.y && y - r < obj.y + obj.h) {
            return false;
        }
    }
    return true;
}

function movePlayerWithSliding(dx, dy) {
    const p = gameState.player;
    const nudge = 8;

    if (dx !== 0) {
        if (isPointWalkable(p.x + dx, p.y, p.radius)) {
            p.x += dx;
        } else {
            if (isPointWalkable(p.x + dx, p.y + nudge, p.radius)) p.y += nudge * 0.85;
            else if (isPointWalkable(p.x + dx, p.y - nudge, p.radius)) p.y -= nudge * 0.85;
            else p.vx = 0;
        }
    }

    if (dy !== 0) {
        if (isPointWalkable(p.x, p.y + dy, p.radius)) {
            p.y += dy;
        } else {
            if (isPointWalkable(p.x + nudge, p.y + dy, p.radius)) p.x += nudge * 0.85;
            else if (isPointWalkable(p.x - nudge, p.y + dy, p.radius)) p.x -= nudge * 0.85;
            else p.vy = 0;
        }
    }
}

function updateGame(dt) {
    const p = gameState.player;

    // Update Partikel & Balon
    for (let i = particles.length - 1; i >= 0; i--) {
        const pt = particles[i];
        pt.x += pt.vx * dt;
        pt.y += pt.vy * dt;
        pt.vy += pt.gravity * dt;
        pt.life -= dt;
        if (pt.life <= 0) particles.splice(i, 1);
    }
    for (let i = balloons.length - 1; i >= 0; i--) {
        balloons[i].y += balloons[i].vy * dt;
        if (balloons[i].y < -60) balloons.splice(i, 1);
    }

    // Tiup Lilin Pesta
    if (gameState.partyMode && !gameState.candlesBlown) {
        if (gameState.isHoldingBlow) {
            gameState.blowProgress = Math.min(100, gameState.blowProgress + dt * 55);
        } else {
            gameState.blowProgress = Math.max(0, gameState.blowProgress - dt * 20);
        }
        document.getElementById('blowProgressBar').style.width = gameState.blowProgress + '%';

        if (gameState.blowProgress >= 100) {
            gameState.candlesBlown = true;
            gameState.isHoldingBlow = false;
            const partyTable = WORLD_OBJECTS.find(o => o.id === 'center_party_table');
            if (partyTable) partyTable.candleLit = false;
            document.getElementById('blowCandleOverlay').classList.add('hidden');
            sfx.interact();
            openBirthdayCardModal();
        }
    }

    if (p.actionState) {
        if (p.actionState === 'sitting' && joystickInput.active && Math.hypot(joystickInput.x, joystickInput.y) > 0.25) {
            standUpFromSeat();
        } else {
            updateCharacterAction(dt);
            return;
        }
    }

    // Input arah target
    let inputX = 0;
    let inputY = 0;

    if (keys.w || keys.ArrowUp) inputY -= 1;
    if (keys.s || keys.ArrowDown) inputY += 1;
    if (keys.a || keys.ArrowLeft) inputX -= 1;
    if (keys.d || keys.ArrowRight) inputX += 1;

    if (joystickInput.active) {
        inputX = joystickInput.x;
        inputY = joystickInput.y;
    }

    if (inputX !== 0 || inputY !== 0) {
        p.waypoints = [];
    } else if (p.waypoints && p.waypoints.length > 0) {
        const target = p.waypoints[0];
        const dx = target.x - p.x;
        const dy = target.y - p.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 12) {
            p.waypoints.shift();
        } else {
            inputX = dx / dist;
            inputY = dy / dist;
        }
    }

    // Normalisasi vektor arah
    const mag = Math.hypot(inputX, inputY);
    if (mag > 1) {
        inputX /= mag;
        inputY /= mag;
    }

    const targetSpeed = keys.Shift ? p.sprintSpeed : p.maxSpeed;
    const targetVx = inputX * targetSpeed;
    const targetVy = inputY * targetSpeed;

    // Akselerasi & Gesekan Halus
    if (mag > 0.05) {
        p.vx += (targetVx - p.vx) * Math.min(1, (p.accel / targetSpeed) * dt);
        p.vy += (targetVy - p.vy) * Math.min(1, (p.accel / targetSpeed) * dt);
        if (Math.abs(p.vx) > Math.abs(p.vy)) {
            p.dir = p.vx > 0 ? 'right' : 'left';
        } else {
            p.dir = p.vy > 0 ? 'down' : 'up';
        }
    } else {
        p.vx *= Math.max(0, 1 - 12 * dt);
        p.vy *= Math.max(0, 1 - 12 * dt);
        if (Math.abs(p.vx) < 4) p.vx = 0;
        if (Math.abs(p.vy) < 4) p.vy = 0;
    }

    for (const d of DOORWAYS) {
        const dcx = d.x + d.w / 2;
        const dcy = d.y + d.h / 2;
        if (d.axis === 'x' && Math.abs(p.x - dcx) < 55 && Math.abs(p.y - dcy) < 60 && Math.abs(p.vx) > 20) {
            p.y += (dcy - p.y) * Math.min(1, 6 * dt);
        } else if (d.axis === 'y' && Math.abs(p.y - dcy) < 55 && Math.abs(p.x - dcx) < 60 && Math.abs(p.vy) > 20) {
            p.x += (dcx - p.x) * Math.min(1, 6 * dt);
        }
    }

    movePlayerWithSliding(p.vx * dt, p.vy * dt);

    const speedNow = Math.hypot(p.vx, p.vy);
    if (speedNow > 15) {
        p.walkCycle += speedNow * dt * 0.055;
        gameState.stepTimer += dt;
        if (gameState.stepTimer > (keys.Shift ? 0.24 : 0.34)) {
            gameState.stepTimer = 0;
            sfx.step(keys.Shift);
            spawnParticle({ x: p.x, y: p.y + 10, vy: -8, life: 0.45, size: 3, color: 'rgba(255,255,255,0.22)' });
        }
    } else {
        p.walkCycle = 0;
    }

    // Deteksi ruangan aktif
    const rmId = getRoomIdAt(p.x, p.y);
    if (rmId) {
        const rm = ROOMS.find(r => r.id === rmId);
        if (rm && gameState.currentRoom !== rm.name) {
            gameState.currentRoom = rm.name;
            document.getElementById('currentRoomName').textContent = rm.name;
        }
    }

    // Deteksi objek interaksi terdekat
    let nearest = null;
    let bestDist = 66;
    for (const obj of WORLD_OBJECTS) {
        const cx = Math.max(obj.x, Math.min(p.x, obj.x + obj.w));
        const cy = Math.max(obj.y, Math.min(p.y, obj.y + obj.h));
        const dist = Math.hypot(p.x - cx, p.y - cy);
        if (dist < bestDist) {
            bestDist = dist;
            nearest = obj;
        }
    }

    gameState.activeInteractable = nearest;
    const promptEl = document.getElementById('interactionPrompt');
    if (nearest && !isAnyModalOpen()) {
        promptEl.classList.remove('hidden');
        document.getElementById('interactionPromptText').textContent = nearest.prompt;
    } else {
        promptEl.classList.add('hidden');
    }
}

const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const miniCanvas = document.getElementById('minimapCanvas');
const miniCtx = miniCanvas.getContext('2d');
const camera = { x: 260, y: 265 };

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

function drawCharacter() {
    const p = gameState.player;
    ctx.save();
    ctx.translate(p.x, p.y);

    // Bayangan bawah karakter
    ctx.fillStyle = 'rgba(0, 0, 0, 0.32)';
    ctx.beginPath();
    ctx.ellipse(0, 12, 13, 6, 0, 0, Math.PI * 2);
    ctx.fill();

    if (p.actionState === 'sleeping') {
        ctx.fillStyle = '#fde68a';
        ctx.beginPath();
        ctx.arc(0, -14, 10, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#3b2314';
        ctx.beginPath();
        ctx.arc(0, -17, 10, Math.PI, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#f43f5e';
        ctx.beginPath();
        ctx.roundRect(-24, -4, 48, 36, 8);
        ctx.fill();
        ctx.restore();
        return;
    }

    if (p.actionState === 'bathing') {
        ctx.fillStyle = '#fde68a';
        ctx.beginPath();
        ctx.arc(0, -8, 10, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#3b2314';
        ctx.beginPath();
        ctx.arc(0, -11, 10, Math.PI, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,0.85)';
        for (let b = -18; b <= 18; b += 9) {
            ctx.beginPath();
            ctx.arc(b, 6 + Math.sin(b) * 3, 7, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.restore();
        return;
    }

    const isSitting = p.actionState === 'sitting';
    const bob = isSitting ? 0 : Math.abs(Math.sin(p.walkCycle)) * 3.5;
    const legSwing = isSitting ? 0 : Math.sin(p.walkCycle) * 5;

    // Kaki
    ctx.fillStyle = '#1e293b';
    if (isSitting) {
        ctx.beginPath();
        ctx.roundRect(-8, 4, 6, 9, 3);
        ctx.roundRect(2, 4, 6, 9, 3);
        ctx.fill();
    } else {
        ctx.beginPath();
        ctx.roundRect(-7, 4 + legSwing * 0.4, 5, 10, 2.5);
        ctx.roundRect(2, 4 - legSwing * 0.4, 5, 10, 2.5);
        ctx.fill();
    }

    // Badan (Sweter Hangat)
    ctx.fillStyle = '#f59e0b';
    ctx.beginPath();
    ctx.roundRect(-10, -12 - bob, 20, 19, 7);
    ctx.fill();

    // Kepala
    ctx.fillStyle = '#fde68a';
    ctx.beginPath();
    ctx.arc(0, -21 - bob, 10.5, 0, Math.PI * 2);
    ctx.fill();

    // Rambut
    ctx.fillStyle = '#291d18';
    ctx.beginPath();
    ctx.arc(0, -23 - bob, 11, Math.PI * 0.92, Math.PI * 2.08);
    ctx.fill();

    // Mata sesuai arah
    ctx.fillStyle = '#1c1917';
    const eyeOffsetX = p.dir === 'left' ? -3.5 : p.dir === 'right' ? 3.5 : 0;
    if (p.dir !== 'up') {
        ctx.beginPath();
        ctx.arc(-3.5 + eyeOffsetX, -20 - bob, 1.4, 0, Math.PI * 2);
        ctx.arc(3.5 + eyeOffsetX, -20 - bob, 1.4, 0, Math.PI * 2);
        ctx.fill();
    }

    // Prop aksi
    if (p.actionState === 'drinking') {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(9, -12, 6, 7);
    } else if (p.actionState === 'cooking') {
        ctx.fillStyle = '#94a3b8';
        ctx.fillRect(10, -10, 12, 3);
    }

    ctx.restore();
}

function renderGame() {
    const p = gameState.player;
    camera.x += (p.x - camera.x) * 0.12;
    camera.y += (p.y - camera.y) * 0.12;

    ctx.fillStyle = gameState.isNight ? '#0d0a09' : '#181310';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const isMobile = window.innerWidth < 768;
    const cameraZoom = isMobile ? 0.68 : 1.0;
    
    ctx.save();
    ctx.translate(canvas.width / 2, canvas.height / 2);
    ctx.scale(cameraZoom, cameraZoom);
    ctx.translate(-camera.x, -camera.y);

    ctx.save();
    ctx.translate(canvas.width / 2 - camera.x, canvas.height / 2 - camera.y);

    // Gambar Lantai & Dinding Tiap Ruangan
    for (const rm of ROOMS) {
        ctx.fillStyle = '#2c221e';
        ctx.beginPath();
        ctx.roundRect(rm.x - 10, rm.y - 10, rm.w + 20, rm.h + 20, 14);
        ctx.fill();

        ctx.fillStyle = rm.floorColor;
        ctx.fillRect(rm.x, rm.y, rm.w, rm.h);

        ctx.strokeStyle = rm.plankColor;
        ctx.lineWidth = 1;
        if (rm.isTile) {
            for (let tx = rm.x; tx <= rm.x + rm.w; tx += 36) {
                ctx.beginPath(); ctx.moveTo(tx, rm.y); ctx.lineTo(tx, rm.y + rm.h); ctx.stroke();
            }
            for (let ty = rm.y; ty <= rm.y + rm.h; ty += 36) {
                ctx.beginPath(); ctx.moveTo(rm.x, ty); ctx.lineTo(rm.x + rm.w, ty); ctx.stroke();
            }
        } else if (!rm.isOutdoor) {
            for (let ty = rm.y + 24; ty < rm.y + rm.h; ty += 24) {
                ctx.beginPath(); ctx.moveTo(rm.x, ty); ctx.lineTo(rm.x + rm.w, ty); ctx.stroke();
            }
        }
    }

    // Gambar Pintu Penghubung & Penunjuk Arah
    for (const d of DOORWAYS) {
        ctx.fillStyle = d.floorColor;
        ctx.fillRect(d.x, d.y, d.w, d.h);

        ctx.fillStyle = 'rgba(251, 191, 36, 0.25)';
        ctx.fillRect(d.x + 4, d.y + 4, d.w - 8, d.h - 8);

        ctx.fillStyle = 'rgba(254, 243, 199, 0.85)';
        ctx.font = '600 10px Inter, "Noto Sans KR", sans-serif';
        ctx.textAlign = 'center';
        if (d.axis === 'x') {
            ctx.fillText(d.labelA, d.x + d.w / 2, d.y - 6);
            ctx.fillText(d.labelB, d.x + d.w / 2, d.y + d.h + 14);
        } else {
            ctx.fillText(d.labelA, d.x + d.w / 2, d.y + 15);
            ctx.fillText(d.labelB, d.x + d.w / 2, d.y + d.h - 6);
        }
    }

    // Gambar Jejak Auto-Walk jika aktif
    if (p.waypoints && p.waypoints.length > 0) {
        const dest = p.waypoints[p.waypoints.length - 1];
        ctx.strokeStyle = 'rgba(251, 191, 36, 0.75)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(dest.x, dest.y, 10 + Math.sin(performance.now() * 0.008) * 3, 0, Math.PI * 2);
        ctx.stroke();
    }

    // Gambar Perabot & Objek Interaktif
    for (const obj of WORLD_OBJECTS) {
        const isHighlighted = gameState.activeInteractable && gameState.activeInteractable.id === obj.id;
        ctx.save();

        ctx.fillStyle = 'rgba(0,0,0,0.28)';
        ctx.beginPath();
        ctx.roundRect(obj.x + 3, obj.y + 5, obj.w, obj.h, 10);
        ctx.fill();

        ctx.fillStyle = obj.color;
        ctx.beginPath();
        ctx.roundRect(obj.x, obj.y, obj.w, obj.h, 10);
        ctx.fill();

        if (obj.type === 'bed') {
            ctx.fillStyle = '#f8fafc';
            ctx.beginPath();
            ctx.roundRect(obj.x + 12, obj.y + 10, obj.w - 24, 34, 8);
            ctx.fill();
            ctx.fillStyle = '#be123c';
            ctx.beginPath();
            ctx.roundRect(obj.x + 6, obj.y + 54, obj.w - 12, obj.h - 60, 8);
            ctx.fill();
        } else if (obj.type === 'party_table' && obj.hasCake) {
            ctx.fillStyle = cakeState.cream;
            ctx.beginPath();
            ctx.arc(obj.x + obj.w / 2, obj.y + obj.h / 2, 16, 0, Math.PI * 2);
            ctx.fill();
            if (obj.candleLit) {
                ctx.fillStyle = '#fbbf24';
                ctx.beginPath();
                ctx.arc(obj.x + obj.w / 2, obj.y + obj.h / 2 - 6, 4 + Math.sin(performance.now() * 0.02) * 1.2, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        if (isHighlighted) {
            ctx.strokeStyle = '#fbbf24';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.roundRect(obj.x - 2, obj.y - 2, obj.w + 4, obj.h + 4, 12);
            ctx.stroke();
        }

        ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
        ctx.font = '600 10px Inter, "Noto Sans KR", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(obj.name, obj.x + obj.w / 2, obj.y - 6);

        ctx.restore();
    }

    // Gambar Karakter Utama
    drawCharacter();

    // Gambar Partikel & Balon Pesta
    for (const pt of particles) {
        ctx.save();
        ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
        if (pt.text) {
            ctx.fillStyle = pt.color;
            ctx.font = 'bold 13px Inter, "Noto Sans KR", sans-serif';
            ctx.fillText(pt.text, pt.x, pt.y);
        } else {
            ctx.fillStyle = pt.color;
            ctx.beginPath();
            ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.restore();
    }

    for (const b of balloons) {
        ctx.fillStyle = b.color;
        ctx.beginPath();
        ctx.ellipse(b.x, b.y, 12, 15, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.6)';
        ctx.beginPath();
        ctx.moveTo(b.x, b.y + 15);
        ctx.lineTo(b.x, b.y + 34);
        ctx.stroke();
    }

    // Efek pencahayaan malam
    if (gameState.isNight) {
        ctx.fillStyle = 'rgba(10, 14, 30, 0.36)';
        ctx.fillRect(0, 0, 1500, 1050);
    }

    ctx.restore();
    renderMinimap();
}

function renderMinimap() {
    miniCtx.clearRect(0, 0, miniCanvas.width, miniCanvas.height);
    const scale = 0.098;
    miniCtx.save();
    miniCtx.translate(4, 4);

    for (const rm of ROOMS) {
        miniCtx.fillStyle = rm.floorColor;
        miniCtx.fillRect(rm.x * scale, rm.y * scale, rm.w * scale, rm.h * scale);
        miniCtx.strokeStyle = '#57463e';
        miniCtx.lineWidth = 1;
        miniCtx.strokeRect(rm.x * scale, rm.y * scale, rm.w * scale, rm.h * scale);
    }

    for (const d of DOORWAYS) {
        miniCtx.fillStyle = '#fbbf24';
        miniCtx.fillRect(d.x * scale, d.y * scale, d.w * scale, d.h * scale);
    }

    // Titik posisi pemain
    miniCtx.fillStyle = '#f43f5e';
    miniCtx.beginPath();
    miniCtx.arc(gameState.player.x * scale, gameState.player.y * scale, 3.5, 0, Math.PI * 2);
    miniCtx.fill();

    miniCtx.restore();
}

let lastTime = performance.now();
function gameLoop(now) {
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;
    updateGame(dt);
    renderGame();
    requestAnimationFrame(gameLoop);
}

window.onload = function () {
    updateRealTimeClock();
    setInterval(updateRealTimeClock, 1000);
    updateStatsUI();
    renderInventory();
    renderQuests();
    requestAnimationFrame(gameLoop);
};
