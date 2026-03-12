// /--------------------/ Pimateks Global JS ----------------------------------------

// 0. PRELOADER SİSTEMİ
(function() {
    const preloaderHTML = `<div id="sayfa-yukleniyor"><div class="yukleyici-icerik"><img src="img/logo.jpg" alt="Pimateks"><div class="spinner"></div></div></div>`;
    document.body.insertAdjacentHTML('afterbegin', preloaderHTML);
})();

// 1. HEADER SİSTEMİ
const headerContainer = document.getElementById('header-sistemi');
if (headerContainer) {
    headerContainer.innerHTML = `
    <header class="ust-bar">
        <div class="konteyner ust-icerik">
            <div class="logo">
                <a href="index.html"><img src="img/logo.jpg" alt="Pimateks Logo"></a>
            </div>
            <div class="header-sag-grup" style="display: flex; align-items: center; gap: 20px;">
                <nav class="ana-menu" id="nav-menu">
                    <ul>
                        <li><a href="index.html" class="nav-link">Ana Sayfa</a></li>
                        <li><a href="hakkimizda.html" class="nav-link">Hakkımızda</a></li>
                        <li><a href="urun.html" class="nav-link">Ürünlerimiz</a></li>
                        <li><a href="ofis.html" class="nav-link">Ofisimiz</a></li>
                        <li><a href="iletisim.html" class="nav-link">İletişim</a></li>
                    </ul>
                </nav>
                <div class="dil-secici notranslate" id="dilDropdown">
                    <div class="secili-dil">
                        <img src="https://flagcdn.com/w20/tr.png" id="aktif-bayrak" style="width:22px;"> 
                        <i class="fa-solid fa-chevron-down" style="font-size: 0.7rem; margin-left: 5px;"></i>
                    </div>
                    <ul class="dil-listesi" id="dilListesi">
                        <li onclick="translateLanguage('tr', 'TR', 'tr')"><img src="https://flagcdn.com/w20/tr.png" style="width:22px;"></li>
                        <li onclick="translateLanguage('en', 'EN', 'gb')"><img src="https://flagcdn.com/w20/gb.png" style="width:22px;"></li>
                        <li onclick="translateLanguage('es', 'ES', 'es')"><img src="https://flagcdn.com/w20/es.png" style="width:22px;"></li>
                        <li onclick="translateLanguage('ru', 'RU', 'ru')"><img src="https://flagcdn.com/w20/ru.png" style="width:22px;"></li>
                    </ul>
                </div>
                <div class="menu-ikon" id="hamburger-btn"><span></span><span></span><span></span></div>
            </div>
        </div>
    </header>
    <div id="google_translate_element" style="display:none;"></div>`;

    const btn = document.getElementById('hamburger-btn');
    const menu = document.getElementById('nav-menu');
    const dilDropdown = document.getElementById('dilDropdown');
    const dilListesi = document.getElementById('dilListesi');

    if(btn) { btn.onclick = (e) => { e.stopPropagation(); menu.classList.toggle('aktif'); btn.classList.toggle('acik'); }; }
    if(dilDropdown) { dilDropdown.onclick = (e) => { e.stopPropagation(); dilListesi.style.display = dilListesi.style.display === "block" ? "none" : "block"; }; }
    document.addEventListener('click', () => { if(dilListesi) dilListesi.style.display = "none"; if(menu) menu.classList.remove('aktif'); if(btn) btn.classList.remove('acik'); });
}

// 2. AKTİF SAYFA İŞARETLEME (TAM SENKRON)
(function suankiSayfayiIsaretle() {
    // Sayfanın adını al (index.html, ofis.html vb.)
    const path = window.location.pathname.split("/").pop() || "index.html";
    
    // Sayfadaki TÜM linkleri tara
    document.querySelectorAll('a').forEach(link => {
        const href = link.getAttribute('href');
        
        if (href === path) {
            link.classList.add('active'); // Hem Header hem Footer linkine bu sınıfı takar
        } else {
            link.classList.remove('active');
        }
    });
})();

// 3. GOOGLE TRANSLATE SİSTEMİ
function googleTranslateElementInit() {
    new google.translate.TranslateElement({pageLanguage: 'tr', autoDisplay: false}, 'google_translate_element');
    
    // Hafızadaki dili kontrol et
    const kaydedilenDil = localStorage.getItem('pimateks_dil') || 'tr';
    const kaydedilenBayrak = localStorage.getItem('pimateks_bayrak') || 'tr';

    if (kaydedilenDil !== 'tr') {
        // Eğer dil TR değilse çeviriyi başlat
        setTimeout(() => { translateLanguage(kaydedilenDil, '', kaydedilenBayrak, false); }, 500);
    } else {
        // TR ise bayrağı ve dili TR yap
        document.getElementById("aktif-bayrak").src = `https://flagcdn.com/w20/tr.png`;
        document.documentElement.lang = 'tr';
    }
    
    // Preloader Kapat
    setTimeout(() => { document.getElementById('sayfa-yukleniyor')?.classList.add('yukleme-bitti'); }, 800);
}

function translateLanguage(lang, code, flag, save = true) {
    // Bayrağı ve Lang etiketini anında değiştir
    document.getElementById("aktif-bayrak").src = `https://flagcdn.com/w20/${flag}.png`;
    document.documentElement.lang = lang;

    if (save) {
        localStorage.setItem('pimateks_dil', lang);
        localStorage.setItem('pimateks_bayrak', flag);
    }

    // --- KRİTİK ÇÖZÜM ---
    if (lang === 'tr') {
        // 1. Google'ın çerezini temizle (Bu sayede Google 'sıfır' noktasına döner)
        document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
        document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=" + document.domain;
        
        // 2. Sayfayı yenilemeden orijinal haline döndür (Google çerçevesini ve stillerini siler)
        const frame = document.querySelector('.goog-te-banner-frame');
        if (frame) {
            frame.style.display = 'none';
            document.body.style.top = '0px';
        }
        
        // 3. Google'ın "Restore" butonuna bas (Referans site mantığı)
        try {
            const iframe = document.querySelector('iframe.goog-te-banner-frame');
            if(iframe) {
                const innerDoc = iframe.contentDocument || iframe.contentWindow.document;
                const restoreBtn = innerDoc.getElementById(':1.restore');
                if(restoreBtn) restoreBtn.click();
            }
        } catch(e) {}

        // Eğer hala düzelmediyse sayfayı bir kez yenile (Kesin çözüm)
        if(save) location.reload(); 

    } else {
        // Diğer dillerde normal Google çeviri
        const combo = document.querySelector('.goog-te-combo');
        if (combo) {
            combo.value = lang;
            combo.dispatchEvent(new Event('change'));
        }
    }
}

// Google Script Yükle
(function() {
    var gt = document.createElement('script'); gt.type = 'text/javascript'; gt.async = true;
    gt.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
    document.getElementsByTagName('script')[0].parentNode.insertBefore(gt, document.getElementsByTagName('script')[0]);
})();

// ---------------------------------------

// 3. FOOTER SİSTEMİ (AKILLI AKTİF LİNK, BEYAZ GÖLGELİ HOVER VE MOBİL UYUMLU AHENK)
const footerContainer = document.getElementById('footer-sistemi');
if (footerContainer) {
    // Mevcut sayfa adını al
    const currentPath = window.location.pathname.split("/").pop() || "index.html";

    footerContainer.innerHTML = `
    <style>
        /* --- GENEL YAPI VE TERAZİ --- */
        .footer-ust-icerik {
            display: flex !important;
            justify-content: center !important;
            align-items: flex-start !important;
            width: 100% !important;
            max-width: 1200px !important;
            margin: 0 auto 40px auto !important;
            gap: 120px !important; /* Masaüstü sütun arası mesafe */
        }
        .footer-blok-menu, .footer-blok-iletisim { flex: 0 1 auto !important; min-width: 250px; }

        /* --- BAŞLIKLAR (EŞİTLENDİ) --- */
        .footer-blok-menu h4, .footer-blok-iletisim h4 {
            font-size: 20px !important;
            margin-bottom: 25px !important;
            border-bottom: 2px solid #fff !important;
            display: inline-block !important;
            padding-bottom: 5px !important;
            color: #fff !important;
            font-weight: 600 !important;
        }

        /* --- MENÜ SATIRLARI VE ÇİZGİ SİSTEMİ (HİÇ DOKUNULMADI) --- */
        .footer-blok-menu ul li {
            line-height: 1.6 !important;
            margin-bottom: 5px !important;
            display: flex;
            align-items: center;
        }
        .f-link-wrapper {
            position: relative;
            display: inline-block;
            text-decoration: none !important;
        }
        .f-link-text {
            color: #fff !important;
            font-size: 17px;
            transition: color 0.3s ease;
            padding-bottom: 2px;
        }
        /* Menü Alt Çizgisi */
        .f-link-wrapper::after {
            content: "";
            position: absolute;
            bottom: 0;
            left: 0;
            width: 0;
            height: 2px;
            background-color: #f1c40f;
            transition: width 0.3s ease-in-out;
        }
        .f-link-wrapper:hover::after { width: 100% !important; }
        .f-link-wrapper:hover .f-link-text { color: #f1c40f !important; }

        /* Aktif Sayfa (Menü Çizgisi Sabit) */
        .active-page .f-link-text { color: #f1c40f !important; }
        .active-page::after { width: 100% !important; }

        /* --- İLETİŞİM SATIRLARI VE GÖLGELİ BEYAZ VURGU --- */
        .i-satiri {
            display: flex;
            align-items: center;
            margin-bottom: 20px !important; /* Satır arası 20px */
            line-height: 1.8 !important;
            transition: transform 0.3s ease;
        }
        .i-satiri:hover { transform: translateX(8px); }
        
        .tel-link-golgeli {
            text-decoration: none !important;
            color: #fff !important;
            font-size: 16px;
            font-weight: 500;
            transition: all 0.4s ease;
            display: inline-block;
        }
        /* Hover: Renk Değişmez, Beyaz Parlama ve Gölge Gelir */
        .tel-link-golgeli:hover {
            color: #fff !important;
            transform: scale(1.05); /* Çok hafif büyüme */
            text-shadow: 0 0 10px rgba(255, 255, 255, 0.8), 0 0 20px rgba(255, 255, 255, 0.4); 
        }
        .i-link-genel { color: #fff !important; text-decoration: none !important; font-size: 16px; transition: all 0.3s ease; }
        .i-link-genel:hover { text-shadow: 0 0 8px rgba(255, 255, 255, 0.6); }

        /* --- MOBİL UYUMLU AHENK AYARI --- */
        @media (max-width: 768px) {
            .footer-ust-icerik {
                flex-direction: column !important;
                gap: 30px !important; /* Mobildeki o dev boşluğu 30px'e indirdik */
                align-items: flex-start !important; /* Sola yaslı ahenk bozulmasın */
                padding-left: 20px;
            }
            .footer-blok-menu, .footer-blok-iletisim {
                min-width: 100% !important;
            }
            .i-satiri { justify-content: flex-start !important; }
        }
    </style>

    <footer style="background-color: #001f54; padding: 60px 0 30px 0; color: #fff;">
        <div class="konteyner">
            <div class="footer-ust-icerik">
                <div class="footer-blok-menu">
                    <h4>Menü</h4>
                    <ul style="list-style: none; padding: 0; margin: 0;">
                        ${['index.html', 'hakkimizda.html', 'urun.html', 'ofis.html', 'iletisim.html'].map((link, i) => {
                            const names = ['Ana Sayfa', 'Hakkımızda', 'Ürünlerimiz', 'Ofisimiz', 'İletişim'];
                            const isActive = currentPath === link;
                            return `
                            <li>
                                <i class="fa-solid fa-chevron-right" style="font-size: 12px; margin-right: 10px;"></i>
                                <a href="${link}" class="f-link-wrapper ${isActive ? 'active-page' : ''}">
                                    <span class="f-link-text">${names[i]}</span>
                                    <span class="f-bottom-line"></span>
                                </a>
                            </li>`;
                        }).join('')}
                    </ul>
                </div>

                <div class="footer-blok-iletisim">
                    <h4>İletişim Bilgileri</h4>
                    <div class="i-satiri"><i class="fa-solid fa-location-dot" style="width:20px; margin-right:12px;"></i> <a href="https://www.google.com/maps/place/Pimateks/@40.2763793,29.0789582,17z/data=!3m1!4b1!4m6!3m5!1s0x14ca3fc6d5bb8911:0x3870bd4af2765d65!8m2!3d40.2763793!4d29.0789582!16s%2Fg%2F11ghp2fbc9?entry=ttu&g_ep=EgoyMDI2MDMwNC4xIKXMDSoASAFQAw%3D%3D" class="i-link-genel">Demirtaş Dumlupınar, 42. Cd. No:87/A, Bursa</a></div>
                    <div class="i-satiri"><i class="fa-solid fa-phone" style="width:20px; margin-right:12px;"></i> <a href="tel:+902242117098" class="tel-link-golgeli">+90 (224) 211 70 98</a></div>
                    <div class="i-satiri"><i class="fa-solid fa-print" style="width:20px; margin-right:12px;"></i> <a href="tel:+902242117099" class="tel-link-golgeli">+90 (224) 211 70 99</a></div>
                    
                    <div class="i-satiri">
                        <i class="fa-brands fa-whatsapp" style="width:20px; margin-right:12px; color: #fff;"></i> 
                        <a href="https://wa.me/905326855385" target="_blank" class="tel-link-golgeli">0532 685 53 85</a> 
                        <span style="display: inline-block; width: 1.5px; height: 16px; background-color: #fff; margin: 0 10px; opacity: 0.5;"></span>            
                        <a href="https://wa.me/905358227024" target="_blank" class="tel-link-golgeli">0535 822 70 24</a>
                    </div>                    
                    
                    <div class="i-satiri"><i class="fa-solid fa-envelope" style="width:20px; margin-right:12px;"></i> <a href="mailto:info@pimateks.com" class="i-link-genel">info@pimateks.com</a></div>
                </div>
            </div>

            <div style="border-top: 1px solid rgba(255,255,255,0.1); padding-top: 40px; margin-top: 20px; text-align: center;">
                <div class="ozel-imza-alani" style="margin-bottom: 30px;"> 
    <a href="https://www.instagram.com/alperen.yuzler" target="_blank" style="text-decoration: none; color: #fff; display: inline-flex; flex-direction: column; align-items: center;">
        <div style="display: flex; align-items: center; gap: 10px;">
            <i class="fa-brands fa-instagram" style="font-size: 1.2rem;"></i>
            <h4 style="border-bottom: 2px solid #fff; padding-bottom: 3px; margin: 0; font-size: 1.2rem; font-weight: 600;">Alperen YÜZLER</h4>
        </div>
        
        <div style="display: flex; align-items: center; gap: 8px; margin-top: 8px; opacity: 0.9;">
            <i class="fa-solid fa-laptop" style="font-size: 0.85rem;"></i>
            <span style="font-size: 0.9rem; letter-spacing: 0.5px;">Web Proje & Tasarım</span>
        </div>
    </a>
</div>

<p style="color: rgba(255,255,255,0.5); font-size: 0.9rem; white-space: nowrap;">
    <span>© 2026</span>&nbsp;<strong class="notranslate" style="color: #fff;">Pimateks</strong>&nbsp;<span>Tekstil. Tüm Hakları Saklıdır.</span>
</p>
</div>
        </div>
    </footer>`;
}

// -----------------------------



// -------------------------

// Mevcut tasarımına dokunmadan sadece aktif olanı işaretle
    const currentPath = window.location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll('.footer-link').forEach(link => {
        if (link.getAttribute('href') === currentPath) {
            link.classList.add('active');
        }
    });



// --------------------------

// 4. SLIDER VE DİĞER SİSTEMLER (Aynen Korundu)
let slideIndex = 0;
const slides = document.querySelectorAll(".slider-img");
function showSlides() {
    if (slides.length > 0) {
        slides.forEach(s => s.style.opacity = "0");
        slideIndex++;
        if (slideIndex > slides.length) slideIndex = 1;
        slides[slideIndex - 1].style.opacity = "1";
        setTimeout(showSlides, 4000);
    }
}

document.addEventListener("DOMContentLoaded", function() {
    showSlides();

// -------------------------------------

const yilElemani = document.getElementById("deneyim-yili");
if (yilElemani) {
    // Kurumsal Başlangıç Tarihi: 5 Temmuz 2010
    const baslangicTarihi = new Date(2010, 6, 5); // JS'de aylar 0'dan başlar (0=Ocak, 6=Temmuz)
    const bugun = new Date();
    
    // Net Yıl Hesabı
    let farkYil = bugun.getFullYear() - baslangicTarihi.getFullYear();
    const ayFarki = bugun.getMonth() - baslangicTarihi.getMonth();
    
    // Eğer henüz Temmuz ayına girilmediyse veya Temmuz'un 5'i gelmediyse bir yıl düş
    if (ayFarki < 0 || (ayFarki === 0 && bugun.getDate() < baslangicTarihi.getDate())) {
        farkYil--;
    }

    const hedefYil = farkYil;
    let baslangic = 0;
    
    // Görsel Sayaç Animasyonu
   // Görsel Sayaç Animasyonu
    const sayac = setInterval(() => {
        if (hedefYil <= 0) {
            yilElemani.innerText = 0;
            clearInterval(sayac);
            return;
        }
        baslangic++;
        yilElemani.innerText = baslangic;
        
        // Buradaki 100 değerini ne kadar büyütürsen o kadar yavaşlar
        if (baslangic >= hedefYil) clearInterval(sayac);
    }, 100);
}

});


// ---------------------------------

    
// --- PİMATEKS ÜRÜN MODAL SİSTEMİ (KESİN ÇÖZÜM - GECİKMESİZ) ---

const modal = document.getElementById('urun-modal');
const img = document.getElementById('buyuk-resim');
const container = document.querySelector('.modal-resim-alani');
const kapatBtn = document.querySelector('.modal-kapat');

let scale = 1;
let isDragging = false;
let startX, startY;
let translateX = 0, translateY = 0;
let initialDistance = null;

// KRİTİK DOKUNUŞ: Tarayıcının resmi kendi kafasına göre sürüklemesini engelle
// Videodaki o takılmanın sebebi tam olarak buydu.
img.addEventListener('dragstart', (e) => e.preventDefault());

function updateTransform() {
    const limitX = (img.offsetWidth * scale - container.offsetWidth) / 2;
    const limitY = (img.offsetHeight * scale - container.offsetHeight) / 2;

    translateX = Math.max(Math.min(translateX, Math.max(limitX, 0)), -Math.max(limitX, 0));
    translateY = Math.max(Math.min(translateY, Math.max(limitY, 0)), -Math.max(limitY, 0));

    img.style.transform = `translate(calc(-50% + ${translateX}px), calc(-50% + ${translateY}px)) scale(${scale})`;
}

// MODAL AÇMA
function modalAc(e) {
    const imgSrc = e.currentTarget.querySelector('img').src;
    scale = 1; translateX = 0; translateY = 0;
    img.src = imgSrc;
    updateTransform(); 
    modal.style.display = "flex";
    setTimeout(() => modal.classList.add('aktif'), 10);
}

document.querySelectorAll('.urun-kart').forEach(kart => {
    kart.addEventListener('click', modalAc);
});

// ZOOM (PC)
container.addEventListener('wheel', (e) => {
    e.preventDefault();
    const zoomHizi = 0.15;
    const newScale = e.deltaY < 0 ? scale + zoomHizi : scale - zoomHizi;
    if (newScale >= 1 && newScale <= 4) {
        scale = newScale;
        if (scale <= 1.05) { translateX = 0; translateY = 0; }
        updateTransform();
    }
}, { passive: false });

// SÜRÜKLEME BAŞLANGIÇ
function handleStart(e) {
    if (e.type === 'touchstart' && e.touches.length === 2) {
        initialDistance = Math.hypot(
            e.touches[0].clientX - e.touches[1].clientX,
            e.touches[0].clientY - e.touches[1].clientY
        );
        return;
    }

    isDragging = true;
    const pos = e.type.includes('touch') ? e.touches[0] : e;
    startX = pos.clientX - translateX;
    startY = pos.clientY - translateY;
    
    if (scale > 1.05) container.style.cursor = 'grabbing';
}

// SÜRÜKLEME HAREKET
function handleMove(e) {
    if (e.type === 'touchmove' && e.touches.length === 2) {
        e.preventDefault();
        const dist = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
        if (initialDistance !== null) {
            const delta = dist / initialDistance;
            let newScale = scale * delta;
            if (newScale >= 1 && newScale <= 4) { scale = newScale; updateTransform(); }
            initialDistance = dist;
        }
        return;
    }

    if (!isDragging || scale <= 1.05) return;
    
    if (e.type === 'touchmove') e.preventDefault(); 
    const pos = e.type.includes('touch') ? e.touches[0] : e;
    translateX = pos.clientX - startX;
    translateY = pos.clientY - startY;
    updateTransform();
}

function handleEnd() {
    isDragging = false;
    initialDistance = null;
    container.style.cursor = 'grab';
}

// Event Listeners
container.addEventListener('mousedown', handleStart);
container.addEventListener('touchstart', handleStart, { passive: false });
window.addEventListener('mousemove', handleMove);
window.addEventListener('touchmove', handleMove, { passive: false });
window.addEventListener('mouseup', handleEnd);
window.addEventListener('touchend', handleEnd);

// KAPATMA
function modalKapat() {
    modal.classList.remove('aktif');
    setTimeout(() => {
        modal.style.display = "none";
        scale = 1; translateX = 0; translateY = 0;
        updateTransform();
    }, 300);
}

kapatBtn.addEventListener('click', (e) => { e.stopPropagation(); modalKapat(); });
modal.addEventListener('click', (e) => { if (e.target === modal || e.target === container) modalKapat(); });

