// 🌟 Navbar Transparan Saat Scroll
window.addEventListener("scroll", function () {
    let navbar = document.querySelector(".navbar");
    navbar.style.background = window.scrollY > 50 ? "rgba(0, 0, 0, 0.8)" : "transparent";
});

// 🌟 Parallax Effect pada Header
window.addEventListener("scroll", function () {
    let scrolled = window.scrollY;
    document.querySelector(".masthead").style.backgroundPositionY = -(scrolled * 0.3) + "px";
});

// 🌟 Efek Reveal Section
const sections = document.querySelectorAll(".hidden");

const revealSection = () => {
    sections.forEach((section) => {
        if (section.getBoundingClientRect().top < window.innerHeight - 100) {
            section.classList.add("show");
        }
    });
};
window.addEventListener("scroll", revealSection);

// 🌟 Ucapan Berdasarkan Waktu
function updateGreeting() {
    let greetingText = document.getElementById("greeting");
    let currentHour = new Date().getHours();

    let greeting = 
        currentHour >= 5 && currentHour < 12 ? "Selamat Pagi!" :
        currentHour >= 12 && currentHour < 15 ? "Selamat Siang!" :
        currentHour >= 15 && currentHour < 18 ? "Selamat Sore!" : 
        "Selamat Malam!";

    greetingText.textContent = greeting;
}
window.onload = updateGreeting;

// 🌟 Smooth Scrolling untuk Navbar
document.querySelectorAll('.navbar a').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        if (this.hash !== "") {
            e.preventDefault();
            let target = document.querySelector(this.hash);
            window.scrollTo({
                top: target.offsetTop - 50,
                behavior: "smooth"
            });
        }
    });
});

// 🌟 Fetch Data Kegiatan
fetch('backend/get_activities.php')
    .then(response => response.json())
    .then(data => {
        let activitySection = document.getElementById("activity-list");
        activitySection.innerHTML = "";

        data.forEach(activity => {
            let activityCard = document.createElement("div");
            activityCard.classList.add("col-md-4", "fade-in");
            activityCard.innerHTML = `
                <div class="card">
                    <img src="assets/img/${activity.image}" class="card-img-top" alt="${activity.title}">
                    <div class="card-body">
                        <h5 class="card-title">${activity.title}</h5>
                        <p class="card-text">${activity.description}</p>
                    </div>
                </div>
            `;
            activitySection.appendChild(activityCard);
        });

        // Tambahkan efek fade-in untuk gambar setelah data dimuat
        setTimeout(() => {
            document.querySelectorAll(".fade-in").forEach(item => {
                item.classList.add("show");
            });
        }, 200);
    })
    .catch(error => console.error("Error fetching activities:", error));

// 🌟 Form Kontak dengan Toast Notification
document.getElementById("contact-form").addEventListener("submit", function (e) {
    e.preventDefault();

    let formData = new FormData(this);

    fetch('backend/insert_contact.php', {
        method: 'POST',
        body: formData
    })
    .then(response => response.json())
    .then(data => {
        showToast(data.message, "success");
    })
    .catch(error => {
        console.error("Error sending contact message:", error);
        showToast("Gagal mengirim pesan!", "error");
    });
});

// 🌟 Toast Notification Function
function showToast(message, type) {
    let toast = document.createElement("div");
    toast.className = `toast-message ${type}`;
    toast.innerText = message;
    
    document.body.appendChild(toast);

    setTimeout(() => {
        toast.classList.add("fade");
    }, 2000);

    setTimeout(() => {
        toast.remove();
    }, 3000);
}

// 🌟 Dark Mode Toggle
const darkModeToggle = document.createElement("button");
darkModeToggle.innerText = "🌙 Dark Mode";
darkModeToggle.className = "dark-mode-btn";
document.body.appendChild(darkModeToggle);

darkModeToggle.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");
    darkModeToggle.innerText = document.body.classList.contains("dark-mode") ? "☀️ Light Mode" : "🌙 Dark Mode";
});