const links = {
    quran: {t: "المصحف الشريف", u: "https://quran.com/ar?embed=true"},
    azkar: {t: "أذكار المسلم", u: "https://www.hisnmuslim.com/ar/index.html"},
    qibla: {t: "بوصلة القبلة", u: "https://qiblafinder.withgoogle.com/"},
    live: {t: "بث مباشر مكة", u: "https://www.youtube.com/embed/live_stream?channel=UC8v_p9NstL5Y_L8G-zL6i0A&autoplay=1"}
};

const keys = Object.keys(links);
let currentIndex = 0;

function openMe(k) {
    currentIndex = keys.indexOf(k);
    const ovl = document.getElementById('ovl');
    const ifr = document.getElementById('ifr');
    const ot = document.getElementById('ot');
    
    ot.innerText = links[k].t;
    ovl.style.display = 'flex';
    ifr.src = links[k].u;
    document.body.style.overflow = 'hidden';
}

function navMe(direction) {
    currentIndex += direction;
    if (currentIndex >= keys.length) currentIndex = 0;
    if (currentIndex < 0) currentIndex = keys.length - 1;
    openMe(keys[currentIndex]);
}

function closeMe() {
    const ovl = document.getElementById('ovl');
    const ifr = document.getElementById('ifr');
    ovl.style.display = 'none';
    ifr.src = "";
    document.body.style.overflow = 'auto';
}

function toggleMode() {
    const body = document.getElementById('body');
    const btn = document.getElementById('modeBtn');
    body.classList.toggle('light-mode');
    const isLight = body.classList.contains('light-mode');
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
    btn.innerHTML = isLight ? '<i class="fas fa-moon"></i>' : '<i class="fas fa-sun"></i>';
}

// الحفظ التلقائي للسبحة
let count = localStorage.getItem('mCount') || 0;
document.getElementById('tc').innerText = count;

function doT() {
    count++;
    document.getElementById('tc').innerText = count;
    localStorage.setItem('mCount', count);
    if(navigator.vibrate) navigator.vibrate(50);
}

// مشغل الصوت
const audio = document.getElementById('mAudio');
const pBtn = document.getElementById('pBtn');
const sSelect = document.getElementById('sSelect');
let playing = false;

pBtn.onclick = () => {
    if(!playing) {
        audio.src = sSelect.value;
        audio.play();
        pBtn.innerHTML = '<i class="fas fa-pause"></i> إيقاف';
    } else {
        audio.pause();
        pBtn.innerHTML = '<i class="fas fa-play"></i> استماع';
    }
    playing = !playing;
};

// فحص الثيم عند التحميل
if(localStorage.getItem('theme') === 'light') toggleMode();