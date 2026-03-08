document.addEventListener('DOMContentLoaded', () => {
    
    // --- KONFIGURASI NOMOR & LINK ---
    // GANTI NOMOR INI DENGAN NOMOR WA ANDA (Gunakan kode negara 62, jangan 08)
   const phoneNumber = "6287796125246"; 
    
    // GANTI LINK INI DENGAN LINK SOSIAL MEDIA ANDA
    const socialLinks = {
        instagram: "https://www.instagram.com/elteamtrans", // Ganti username
        tiktok: "https://www.tiktok.com/@elteamtrans",     // Ganti username
        email: "info@elteamtrans.com"                      // Ganti email
    };

    // --- FUNGSI LINK WHATSAPP ---
    function getWhatsAppLink() {
        const message = "Halo, apakah ini rental el team trans?";
        // Encode URI agar spasi dan tanda baca terbaca di URL
        const encodedMessage = encodeURIComponent(message);
        return `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    }

    // --- FUNGSI LINK SOSIAL MEDIA (Membuka Aplikasi) ---
    function getSocialLink(platform) {
        const url = socialLinks[platform];
        
        // Cek apakah user menggunakan HP (Mobile)
        const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);

        if (platform === 'instagram' && isMobile) {
            // Protocol khusus Instagram untuk membuka aplikasi
            return `instagram://user?username=${url.split('/').pop()}`;
        } 
        else if (platform === 'tiktok' && isMobile) {
            // Protocol khusus TikTok untuk membuka aplikasi
            return `snssdk1128://user/profile/${url.split('/').pop()}`;
        }
        else {
            // Fallback (jika di PC atau link tidak dikenali aplikasi)
            return url;
        }
    }

    // --- PENERAPAN KE TOMBOL DI HTML ---

    // 1. Tombol WhatsApp (Di Navbar & Hero)
    const waButtons = document.querySelectorAll('[id^="btn-wa"]');
    waButtons.forEach(btn => {
        btn.href = getWhatsAppLink();
        // Menambahkan atribut target="_blank" agar tidak menutup website
        btn.target = "_blank"; 
    });

    // 2. Tombol Instagram
    const btnIg = document.getElementById('btn-ig');
    if(btnIg) {
        btnIg.href = getSocialLink('instagram');
        btnIg.target = "_blank";
    }

    // 3. Tombol TikTok
    const btnTiktok = document.getElementById('btn-tiktok');
    if(btnTiktok) {
        btnTiktok.href = getSocialLink('tiktok');
        btnTiktok.target = "_blank";
    }

    // 4. Tombol Email
    const btnEmail = document.getElementById('btn-email');
    if(btnEmail) {
        btnEmail.href = `mailto:${socialLinks.email}`;
        // Email tidak perlu target blank karena membuka aplikasi email default
    }
    // 3. Tombol Facebook
const btnFacebook = document.getElementById('btn-facebook');
if(btnFacebook) {
    btnFacebook.href = getSocialLink('facebook');
    btnFacebook.target = "_blank";
}

    // --- EFEK SCROLL HALUS (Opsional untuk kesan canggih) ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
});