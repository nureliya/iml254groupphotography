// =========================
// HERO IMAGE SLIDER
// =========================

const slides = document.querySelectorAll(".hero-slide");
const dots = document.querySelectorAll(".dot");
const prevButton = document.getElementById("prevSlide");
const nextButton = document.getElementById("nextSlide");

let currentSlide = 0;
let sliderInterval;

function showSlide(index) {
if (!slides.length) return;

slides.forEach(slide => {
slide.classList.remove("active");
});

dots.forEach(dot => {
dot.classList.remove("active");
});

currentSlide = (index + slides.length) % slides.length;

slides[currentSlide].classList.add("active");

if (dots[currentSlide]) {
dots[currentSlide].classList.add("active");
}
}

function nextSlide() {
showSlide(currentSlide + 1);
}

function previousSlide() {
showSlide(currentSlide - 1);
}

function startSlider() {
clearInterval(sliderInterval);

if (slides.length > 1) {
sliderInterval = setInterval(nextSlide, 5000);
}
}

if (nextButton) {
nextButton.addEventListener("click", () => {
nextSlide();
startSlider();
});
}

if (prevButton) {
prevButton.addEventListener("click", () => {
previousSlide();
startSlider();
});
}

dots.forEach(dot => {
dot.addEventListener("click", () => {
const slideIndex = Number(dot.dataset.slide);
showSlide(slideIndex);
startSlider();
});
});

startSlider();


// =========================
// MOBILE NAVIGATION
// =========================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
menuToggle.addEventListener("click", () => {
navLinks.classList.toggle("open");

if (navLinks.classList.contains("open")) {
menuToggle.innerHTML = "&times;";
menuToggle.setAttribute("aria-label", "Close navigation");
} else {
menuToggle.innerHTML = "☰";
menuToggle.setAttribute("aria-label", "Open navigation");
}
});

document.querySelectorAll(".nav-links a").forEach(link => {
link.addEventListener("click", () => {
navLinks.classList.remove("open");
menuToggle.innerHTML = "☰";
menuToggle.setAttribute("aria-label", "Open navigation");
});
});
}


// =========================
// SCROLL REVEAL ANIMATION
// =========================

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
const revealObserver = new IntersectionObserver((entries) => {
entries.forEach(entry => {
if (entry.isIntersecting) {
entry.target.classList.add("show");
revealObserver.unobserve(entry.target);
}
});
}, {
threshold: 0.12
});

revealElements.forEach(element => {
revealObserver.observe(element);
});
} else {
revealElements.forEach(element => {
element.classList.add("show");
});
}


/* PORTFOLIO FLIPBOOK */


const flipbookAlbums = {
taufiq: {
title: "Taufiq & Niya",
category: "WEDDING COLLECTION",
pages: [
"images2/weddingTN1.JPG",
"images2/weddingTN2.JPG",
"images2/weddingTN3.JPG"
]
},

rakib: {
title: "Rakib & Aziza",
category: "WEDDING COLLECTION",
pages: [
"images2/weddingRA1.jpg",
"images2/weddingRA2.jpg",
"images2/weddingRA3.jpg"
]
},

wani: {
title: "Wani & Nizam",
category: "WEDDING COLLECTION",
pages: [
"images2/weddingWN1.JPG",
"images2/weddingWN2.JPG",
"images2/weddingWN3.JPG"
]
},

sinta: {
title: "Sinta & Mikael",
category: "WEDDING COLLECTION",
pages: [
"images2/weddingSM1.jpg",
"images2/weddingSM2.jpg",
"images2/weddingSM3.jpg"
]
},

hamidah: {
title: "Hamidah & Amer",
category: "WEDDING COLLECTION",
pages: [
"images2/weddingHA1.jpg",
"images2/weddingHA2.jpg",
"images2/weddingHA3.jpg"
]
},

event1: {
title: "Syahirah's Birthday Party",
category: "EVENT COLLECTION",
pages: [
"images/event11.jpg",
"images/event12.jpeg",
"images/event13.jpg"
]
},

event2: {
title: "Sport Day at KG6",
category: "EVENT COLLECTION",
pages: [
"images/event21.jpg",
"images/event22.jpg",
"images/event23.jpg"
]
}

};


let currentAlbum = [];
let currentPage = 0;
let currentAlbumName = "";


function openFlipbook(albumName) {
const album = flipbookAlbums[albumName];

if (!album) return;

currentAlbum = album.pages;
currentAlbumName = albumName;
currentPage = 0;

document.getElementById("flipbookTitle").textContent = album.title;

document.getElementById("flipbookModal").classList.add("active");

showFlipbookPage();
}


function showFlipbookPage() {
const leftPage = document.getElementById("leftPage");
const rightPage = document.getElementById("rightPage");

leftPage.innerHTML = "";
rightPage.innerHTML = "";

if (currentPage === 0) {
leftPage.innerHTML = `
<div class="book-title-page">
<span>A STORY TO REMEMBER</span>
<h3>${document.getElementById("flipbookTitle").textContent}</h3>
<p>${flipbookAlbums[currentAlbumName].category}</p>
</div>
`;
} else {
leftPage.innerHTML = `
<img src="${currentAlbum[currentPage - 1]}" alt="Wedding photograph">
`;
}

if (currentPage < currentAlbum.length) {
rightPage.innerHTML = `
<img src="${currentAlbum[currentPage]}" alt="Wedding photograph">
`;
}

document.getElementById("pageNumber").textContent =
(currentPage + 1) + " / " + currentAlbum.length;

addMagnifier();
}

let isFlipping = false;

function nextPage() {
if (isFlipping || currentPage >= currentAlbum.length - 1) return;

isFlipping = true;

const sheet = document.getElementById("flipSheet");
const front = document.getElementById("flipFront");
const back = document.getElementById("flipBack");

front.innerHTML = `
<img src="${currentAlbum[currentPage]}" alt="Wedding photograph">
`;

back.innerHTML = `
<img src="${currentAlbum[currentPage + 1]}" alt="Wedding photograph">
`;

sheet.classList.remove("forward");
sheet.style.display = "block";

void sheet.offsetWidth;

sheet.classList.add("forward");

sheet.addEventListener("animationend", function finishFlip() {
sheet.removeEventListener("animationend", finishFlip);

currentPage += 1;

showFlipbookPage();

sheet.classList.remove("forward");
sheet.style.display = "none";

isFlipping = false;
}, { once: true });
}


function previousPage() {
if (isFlipping || currentPage <= 0) return;

isFlipping = true;

const sheet = document.getElementById("flipSheet");
const front = document.getElementById("flipFront");
const back = document.getElementById("flipBack");

front.innerHTML = `
<img src="${currentAlbum[currentPage - 1]}" alt="Wedding photograph">
`;

if (currentPage === 1) {
back.innerHTML = `
<div class="book-title-page">
<span>A STORY TO REMEMBER</span>
<h3>${document.getElementById("flipbookTitle").textContent}</h3>
<p>${flipbookAlbums[currentAlbumName].category}</p>
</div>
`;
} else {
back.innerHTML = `
<img src="${currentAlbum[currentPage - 2]}" alt="Wedding photograph">
`;
}

sheet.classList.remove("forward", "backward");
sheet.style.display = "block";

void sheet.offsetWidth;

sheet.classList.add("backward");

sheet.addEventListener("animationend", function finishFlip() {
sheet.removeEventListener("animationend", finishFlip);

currentPage--;

showFlipbookPage();

sheet.classList.remove("backward");
sheet.style.display = "none";

isFlipping = false;
}, { once: true });
}


function closeFlipbook() {
document.getElementById("flipbookModal").classList.remove("active");
}

// =========================
// FLIPBOOK IMAGE MAGNIFIER
// =========================

function addMagnifier() {

document.querySelectorAll(".book-page img").forEach(img => {

if (img.parentElement.classList.contains("magnifier-container")) return;

const container = document.createElement("div");
container.className = "magnifier-container";

img.parentNode.insertBefore(container, img);
container.appendChild(img);

const lens = document.createElement("div");
lens.className = "magnifier-lens";

container.appendChild(lens);

const zoom = 2;

container.addEventListener("mousemove", function(e) {

const rect = img.getBoundingClientRect();

const x = e.clientX - rect.left;
const y = e.clientY - rect.top;

const lensWidth = lens.offsetWidth;
const lensHeight = lens.offsetHeight;

lens.style.display = "block";
lens.style.left = (x + img.offsetLeft) + "px";
lens.style.top = (y + img.offsetTop) + "px";

lens.style.backgroundImage = `url('${img.src}')`;
lens.style.backgroundSize =
`${img.width * zoom}px ${img.height * zoom}px`;

lens.style.backgroundPosition =
`${-(x * zoom - lensWidth / 2)}px ${-(y * zoom - lensHeight / 2)}px`;

});

container.addEventListener("mouseleave", function() {
lens.style.display = "none";
});

});

}

/* =====================================
   LANGUAGE SWITCHER
===================================== */

let currentLanguage = "en";
let currentAlbumKey = null;

const engBtn = document.getElementById("engBtn");
const bmBtn = document.getElementById("bmBtn");

function changeLanguage(language) {

    currentLanguage = language;

    document.querySelectorAll("[data-en][data-ms]").forEach(function(element) {

        element.textContent = element.getAttribute(
            language === "en" ? "data-en" : "data-ms"
        );

    });

    document.querySelectorAll("[data-placeholder-en][data-placeholder-ms]").forEach(function(element) {

        element.placeholder = element.getAttribute(
            language === "en" ? "data-placeholder-en" : "data-placeholder-ms"
        );

    });

    if (engBtn && bmBtn) {

        engBtn.classList.toggle("active", language === "en");
        bmBtn.classList.toggle("active", language === "ms");

    }

    document.documentElement.lang = language === "en" ? "en" : "ms";

    /* UPDATE PACKAGES VIDEO */

    const packagesVideo = document.getElementById("packagesVideo");

    if (packagesVideo) {

        const videoSource = packagesVideo.querySelector("source");

        videoSource.src = language === "en"
            ? "video/packages_eng.mp4"
            : "video/packages_bm.mp4";

        packagesVideo.load();

    }


    /* UPDATE PACKAGE DETAILS BUTTONS */

    document.querySelectorAll(".details-btn").forEach(function(button) {

        const details = button.nextElementSibling;

        if (!details) return;

        button.textContent = details.classList.contains("hidden")
            ? (language === "en" ? "View Details +" : "Lihat Butiran +")
            : (language === "en" ? "Hide Details −" : "Tutup Butiran −");

    });


    /* UPDATE ALBUM POPUP */

    if (currentAlbumKey) {

        showAlbumInformation(currentAlbumKey);

    }


    /* UPDATE MOON PHASE */

    if (selectedDate) {

        showMoonPhase(selectedDate);

    }

}


/* LANGUAGE BUTTON EVENTS */

if (engBtn) {

    engBtn.addEventListener("click", function() {
        changeLanguage("en");
    });

}

if (bmBtn) {

    bmBtn.addEventListener("click", function() {
        changeLanguage("ms");
    });

}

/* =====================================
   SHOW / HIDE PACKAGE DETAILS
===================================== */

function toggleDetails(button) {

    const details = button.nextElementSibling;

    details.classList.toggle("hidden");

    button.textContent = details.classList.contains("hidden")
        ? (currentLanguage === "en" ? "View Details +" : "Lihat Butiran +")
        : (currentLanguage === "en" ? "Hide Details −" : "Tutup Butiran −");

}


/* =====================================
   ALBUM INFORMATION
===================================== */

const albumData = {

    monograph: {
        name: "Mónograph",
        price: "RM240",

        description: {
            en: "A premium photo album with a thick hard cover and thick flat pages.",
            ms: "Album foto premium dengan kulit keras tebal dan halaman tebal yang rata."
        },

        specs: {
            en: [
                "Size: 8.5 × 11 inches (Landscape)",
                "Cover: Thick hard cover",
                "Pages: Thick flat pages (not folded)",
                "Total pages: 20 pages",
                "Finishing: Gloss or Matte"
            ],

            ms: [
                "Saiz: 8.5 × 11 inci (Landskap)",
                "Kulit: Kulit keras tebal",
                "Halaman: Halaman tebal dan rata (tidak berlipat)",
                "Jumlah halaman: 20 halaman",
                "Kemasan: Gloss atau Matte"
            ]
        }
    },

    memoire: {
        name: "Mémoire",
        price: "RM160",

        description: {
            en: "An elegant photo album featuring a thick hard cover and normal pages.",
            ms: "Album foto elegan dengan kulit keras tebal dan halaman biasa."
        },

        specs: {
            en: [
                "Size: 8.5 × 11 inches (Landscape)",
                "Cover: Thick hard cover",
                "Pages: Normal pages",
                "Total pages: 20 pages",
                "Finishing: Gloss or Matte"
            ],

            ms: [
                "Saiz: 8.5 × 11 inci (Landskap)",
                "Kulit: Kulit keras tebal",
                "Halaman: Halaman biasa",
                "Jumlah halaman: 20 halaman",
                "Kemasan: Gloss atau Matte"
            ]
        }
    },

    mzine: {
        name: "M'Zine",
        price: "RM100",

        description: {
            en: "A simple and lightweight photo album designed to keep your memories.",
            ms: "Album foto yang ringkas dan ringan untuk menyimpan kenangan anda."
        },

        specs: {
            en: [
                "Size: 6 × 8 inches (Landscape)",
                "Cover: Thin cover",
                "Pages: Thin pages",
                "Total pages: 20 pages",
                "Finishing: Gloss or Matte"
            ],

            ms: [
                "Saiz: 6 × 8 inci (Landskap)",
                "Kulit: Kulit nipis",
                "Halaman: Halaman nipis",
                "Jumlah halaman: 20 halaman",
                "Kemasan: Gloss atau Matte"
            ]
        }
    }

};


/* =====================================
   DISPLAY ALBUM INFORMATION
===================================== */

function showAlbumInformation(albumKey) {

    const album = albumData[albumKey];

    if (!album) return;

    document.getElementById("modalAlbumName").textContent = album.name;

    document.getElementById("modalAlbumPrice").textContent = album.price;

    document.getElementById("modalAlbumDescription").textContent =
        album.description[currentLanguage];

    const specsList = document.getElementById("modalAlbumSpecs");

    specsList.innerHTML = "";

    album.specs[currentLanguage].forEach(function(spec) {

        const item = document.createElement("li");

        item.textContent = spec;

        specsList.appendChild(item);

    });

}


/* =====================================
   OPEN ALBUM PREVIEW
===================================== */

function openAlbumPreview(albumKey) {

    currentAlbumKey = albumKey;

    showAlbumInformation(albumKey);

    document.getElementById("albumModal").classList.add("show");

}


/* =====================================
   CLOSE ALBUM PREVIEW
===================================== */

function closeAlbumPreview() {

    document.getElementById("albumModal").classList.remove("show");

    currentAlbumKey = null;

}


/* =====================================
   CLICK OUTSIDE POPUP TO CLOSE
===================================== */

const albumModal = document.getElementById("albumModal");

if (albumModal) {

    albumModal.addEventListener("click", function(event) {

        if (event.target === this) {
            closeAlbumPreview();
        }

    });

}

/* =====================================
   ESCAPE KEY TO CLOSE POPUP
===================================== */

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        closeAlbumPreview();
    }

});


/* =====================================
   BOOKING CALENDAR
===================================== */

let calendarDate = new Date();
let selectedDate = null;

const bookingStatus = {
    "2027-01-10": "booked",
    "2027-01-22": "hot",
    "2027-01-15": "tentative",
    "2027-01-25": "unavailable"
};

function generateCalendar() {

    const calendarDays = document.getElementById("calendarDays");

    if (!calendarDays) return;

    const year = calendarDate.getFullYear();
    const month = calendarDate.getMonth();

    const firstDay = new Date(year, month, 1).getDay();
    const lastDate = new Date(year, month + 1, 0).getDate();

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const monthDisplay = document.getElementById("calendarMonth");

    if (monthDisplay) {
        monthDisplay.textContent = calendarDate.toLocaleString("en-US", {
            month: "long",
            year: "numeric"
        });
    }

    calendarDays.innerHTML = "";

    for (let i = 0; i < firstDay; i++) {
        calendarDays.appendChild(document.createElement("span"));
    }

    for (let day = 1; day <= lastDate; day++) {

        const dateButton = document.createElement("button");
        dateButton.type = "button";
        dateButton.textContent = day;

        const currentDate = new Date(year, month, day);

        const dateKey = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

        const status = bookingStatus[dateKey];

        if (status) {
            dateButton.classList.add(status);

            if (status === "booked" || status === "unavailable") {
                dateButton.disabled = true;
            }
        }

        if (currentDate < today) {
            dateButton.disabled = true;
        }

        if (
            selectedDate &&
            selectedDate.getFullYear() === year &&
            selectedDate.getMonth() === month &&
            selectedDate.getDate() === day
        ) {
            dateButton.classList.add("selected");
        }

        dateButton.addEventListener("click", function() {

            selectedDate = new Date(year, month, day);

            generateCalendar();
            showMoonPhase(selectedDate);

            const preview = document.getElementById("moonPhasePreview");

            if (preview) {
                preview.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });
            }

        });

        calendarDays.appendChild(dateButton);
    }
}


/* CALENDAR MONTH BUTTONS */

const prevMonth = document.getElementById("prevMonth");
const nextMonth = document.getElementById("nextMonth");

if (prevMonth) {
    prevMonth.addEventListener("click", function() {
        calendarDate.setMonth(calendarDate.getMonth() - 1);
        generateCalendar();
    });
}

if (nextMonth) {
    nextMonth.addEventListener("click", function() {
        calendarDate.setMonth(calendarDate.getMonth() + 1);
        generateCalendar();
    });
}


/* =====================================
   AUTO-FILL SELECTED PACKAGE
===================================== */

const packageParams = new URLSearchParams(window.location.search);

const packageName = packageParams.get("package");

const packageSelect = document.getElementById("selectedPackage");

if (packageName && packageSelect) {

packageSelect.value = packageName;

}

/* =====================================
   MOON PHASE CALCULATOR
===================================== */


function showMoonPhase(date) {

const preview = document.getElementById("moonPhasePreview");
const moonImage = document.getElementById("moonPhaseImage");
const moonDate = document.getElementById("selectedMoonDate");
const moonName = document.getElementById("moonPhaseName");
const moonDescription = document.getElementById("moonPhaseDescription");
const bookingMessage = document.getElementById("bookingStatusMessage");

if (
    !preview ||
    !moonImage ||
    !moonDate ||
    !moonName ||
    !moonDescription ||
    !bookingMessage
) {
    return;
}

preview.classList.add("active");

moonDate.textContent = date.toLocaleDateString("en-MY", {
    day: "numeric",
    month: "long",
    year: "numeric"
});

const synodicMonth = 29.530588853;
const newMoonDate = Date.UTC(2000, 0, 6, 18, 14);

const selectedDate = Date.UTC(
date.getFullYear(),
date.getMonth(),
date.getDate(),
12
);

let moonAge = (selectedDate - newMoonDate) / 86400000;

moonAge = ((moonAge % synodicMonth) + synodicMonth) % synodicMonth;

let phaseName;
let phaseDescription;
let phaseDescriptionBM;
let imageName;

if (moonAge < 1.84566 || moonAge >= 27.68493) {

phaseName = "New Moon";
imageName = "new_moon.jpg";
phaseDescription = "A quiet night when the Moon is barely visible. A little reminder that every new beginning starts somewhere.";
phaseDescriptionBM = "Malam yang tenang apabila bulan hampir tidak kelihatan. Setiap permulaan baharu bermula dengan langkah kecil.";

} else if (moonAge < 5.53699) {

phaseName = "Waxing Crescent";
imageName = "waxing_crescent.jpg";
phaseDescription = "A tiny crescent begins to appear in the night sky, growing a little brighter each evening.";
phaseDescriptionBM = "Bulan sabit kecil mula kelihatan di langit malam dan semakin bercahaya setiap malam.";

} else if (moonAge < 9.22831) {

phaseName = "First Quarter";
imageName = "first_quarter.jpg";
phaseDescription = "Half of the Moon is now glowing in the sky. A lovely little halfway point in its monthly journey.";
phaseDescriptionBM = "Separuh daripada bulan kini kelihatan bercahaya di langit. Satu fasa pertengahan dalam perjalanan bulan setiap bulan.";

} else if (moonAge < 12.91997) {

phaseName = "Waxing Gibbous";
imageName = "waxing_gibbous.jpg";
phaseDescription = "The Moon is looking fuller and brighter each night, getting ready for its big Full Moon moment.";
phaseDescriptionBM = "Bulan kelihatan semakin penuh dan terang setiap malam, menuju ke fasa bulan purnama.";

} else if (moonAge < 16.61163) {

phaseName = "Full Moon";
imageName = "full_moon.jpg";
phaseDescription = "The Moon shines in its fullest form, lighting up the night with its beautiful, glowing presence.";
phaseDescriptionBM = "Bulan bersinar dengan bentuk yang paling penuh, menerangi malam dengan cahayanya yang indah.";

} else if (moonAge < 20.30329) {

phaseName = "Waning Gibbous";
imageName = "waning_gibbous.jpg";
phaseDescription = "The Full Moon has passed, and its glow slowly begins to fade night by night.";
phaseDescriptionBM = "Fasa bulan purnama telah berlalu dan cahayanya mula berkurangan sedikit demi sedikit setiap malam.";

} else if (moonAge < 23.99495) {

phaseName = "Last Quarter";
imageName = "third_quarter.jpg";
phaseDescription = "Half of the Moon is still visible as its light gradually fades, making way for a new lunar cycle.";
phaseDescriptionBM = "Separuh daripada bulan masih kelihatan sementara cahayanya semakin berkurangan, menandakan permulaan kitaran bulan yang baharu.";

} else {

phaseName = "Waning Crescent";
imageName = "waning_crescent.jpg";
phaseDescription = "Just a delicate crescent remains in the sky before the Moon begins its cycle all over again.";
phaseDescriptionBM = "Hanya bulan sabit yang nipis kelihatan di langit sebelum bulan memulakan kitarannya semula.";

}

moonName.textContent = phaseName;

moonDescription.textContent = currentLanguage === "ms"
? phaseDescriptionBM
: phaseDescription;

moonImage.src = "images3/" + imageName;
moonImage.alt = phaseName;

const dateKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;

const status = bookingStatus[dateKey];

if (status === "hot") {

bookingMessage.textContent = currentLanguage === "ms"
? "Tarikh popular! Kami mengesyorkan anda membuat pertanyaan lebih awal."
: "A popular date! We recommend enquiring early.";

} else if (status === "tentative") {

bookingMessage.textContent = currentLanguage === "ms"
? "Tarikh ini masih menunggu pengesahan."
: "This date is currently pending confirmation.";

} else {

bookingMessage.textContent = currentLanguage === "ms"
? "Berita baik! Tarikh ini masih tersedia."
: "Good news! This date is currently available.";

}

}

generateCalendar();

/* =====================================
   BOOKING FORM DATA
===================================== */

function getBookingDetails() {

    function getFieldValue(id) {
        const field = document.getElementById(id);
        return field ? field.value.trim() : "";
    }

    const customerName = getFieldValue("customerName");
    const customerEmail = getFieldValue("customerEmail");
    const customerPhone = getFieldValue("customerPhone");
    const eventType = getFieldValue("eventType");
    const selectedPackage = getFieldValue("selectedPackage");
    const eventLocation = getFieldValue("eventLocation");
    const eventDate = getFieldValue("eventDate");
    const eventTime = getFieldValue("eventTime");
    const additionalNotes = getFieldValue("additionalNotes");

    let formattedDate = eventDate;

    if (eventDate) {
        const [year, month, day] = eventDate.split("-");
        formattedDate = `${day}/${month}/${year}`;
    }

    return `Misenja Enquiry

Name: ${customerName}
Email: ${customerEmail}
Phone: ${customerPhone}

Event Type: ${eventType}
Package: ${selectedPackage}
Event Location: ${eventLocation}
Event Date: ${formattedDate}
Event Time: ${eventTime}

Additional Notes: ${additionalNotes || "None"}`;

}


/* =====================================
   SEND ENQUIRY VIA WHATSAPP
===================================== */

const whatsappButton = document.getElementById("sendWhatsApp");

if (whatsappButton) {

    whatsappButton.addEventListener("click", function() {

        const bookingForm = document.querySelector(".booking-form");

        if (!bookingForm || !bookingForm.reportValidity()) {
            return;
        }

        const bookingMessage = encodeURIComponent(getBookingDetails());
        const whatsappNumber = "601111952748";

        const whatsappURL =
            "https://wa.me/" + whatsappNumber + "?text=" + bookingMessage;

        window.open(whatsappURL, "_blank");

    });

}


/* =====================================
   SEND ENQUIRY VIA EMAIL
===================================== */

const emailButton = document.getElementById("sendEmail");

if (emailButton) {

    emailButton.addEventListener("click", function() {

        const bookingForm = document.querySelector(".booking-form");

        if (!bookingForm || !bookingForm.reportValidity()) {
            return;
        }

        const bookingDetails = encodeURIComponent(getBookingDetails());
        const emailAddress = "misenjaphotography@gmail.com";
        const emailSubject = encodeURIComponent("New Enquiry - Misenja");

        const emailURL =
            "mailto:" + emailAddress +
            "?subject=" + emailSubject +
            "&body=" + bookingDetails;

        window.location.href = emailURL;

    });

}

changeLanguage("en");

// =========================
// CUSTOM VIDEO PLAYER
// =========================

const packagesVideo = document.getElementById("packagesVideo");
const videoPlayBtn = document.getElementById("videoPlayBtn");
const videoToggle = document.getElementById("videoToggle");
const videoProgress = document.getElementById("videoProgress");
const videoCurrentTime = document.getElementById("videoCurrentTime");
const videoDuration = document.getElementById("videoDuration");
const videoMute = document.getElementById("videoMute");

function formatVideoTime(time) {

const minutes = Math.floor(time / 60);
const seconds = Math.floor(time % 60);

return minutes + ":" + String(seconds).padStart(2, "0");

}

if (packagesVideo) {

function toggleVideo() {

if (packagesVideo.paused) {
packagesVideo.play();
} else {
packagesVideo.pause();
}

}

videoPlayBtn.addEventListener("click", toggleVideo);
videoToggle.addEventListener("click", toggleVideo);

packagesVideo.addEventListener("play", function() {

videoPlayBtn.style.display = "none";
videoToggle.textContent = "Ⅱ";

});

packagesVideo.addEventListener("pause", function() {

videoPlayBtn.style.display = "block";
videoToggle.textContent = "▶";

});

packagesVideo.addEventListener("timeupdate", function() {

if (packagesVideo.duration) {

videoProgress.value =
(packagesVideo.currentTime / packagesVideo.duration) * 100;

videoCurrentTime.textContent =
formatVideoTime(packagesVideo.currentTime);

}

});

packagesVideo.addEventListener("loadedmetadata", function() {

videoDuration.textContent =
formatVideoTime(packagesVideo.duration);

});

videoProgress.addEventListener("input", function() {

if (packagesVideo.duration) {

packagesVideo.currentTime =
(videoProgress.value / 100) * packagesVideo.duration;

}

});

videoMute.addEventListener("click", function() {

packagesVideo.muted = !packagesVideo.muted;

videoMute.textContent = packagesVideo.muted ? "×" : "♪";

});

}

// =========================
// BACKGROUND MUSIC
// =========================

const backgroundMusic = document.getElementById("backgroundMusic");

if (backgroundMusic) {

    if (window.location.pathname.includes("packages.html")) {
        backgroundMusic.volume = 0.05;
    } else {
        backgroundMusic.volume = 0.2;
    }

    backgroundMusic.play().catch(function() {

        document.addEventListener("click", function startMusic() {
            backgroundMusic.play();
        }, { once: true });

    });

}// =========================
// HERO IMAGE SLIDER
// =========================

const slides = document.querySelectorAll(".hero-slide");
const dots = document.querySelectorAll(".dot");
const prevButton = document.getElementById("prevSlide");
const nextButton = document.getElementById("nextSlide");

let currentSlide = 0;
let sliderInterval;

function showSlide(index) {
if (!slides.length) return;

slides.forEach(slide => {
slide.classList.remove("active");
});

dots.forEach(dot => {
dot.classList.remove("active");
});

currentSlide = (index + slides.length) % slides.length;

slides[currentSlide].classList.add("active");

if (dots[currentSlide]) {
dots[currentSlide].classList.add("active");
}
}

function nextSlide() {
showSlide(currentSlide + 1);
}

function previousSlide() {
showSlide(currentSlide - 1);
}

function startSlider() {
clearInterval(sliderInterval);

if (slides.length > 1) {
sliderInterval = setInterval(nextSlide, 5000);
}
}

if (nextButton) {
nextButton.addEventListener("click", () => {
nextSlide();
startSlider();
});
}

if (prevButton) {
prevButton.addEventListener("click", () => {
previousSlide();
startSlider();
});
}

dots.forEach(dot => {
dot.addEventListener("click", () => {
const slideIndex = Number(dot.dataset.slide);
showSlide(slideIndex);
startSlider();
});
});

startSlider();


// =========================
// MOBILE NAVIGATION
// =========================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
menuToggle.addEventListener("click", () => {
navLinks.classList.toggle("open");

if (navLinks.classList.contains("open")) {
menuToggle.innerHTML = "&times;";
menuToggle.setAttribute("aria-label", "Close navigation");
} else {
menuToggle.innerHTML = "☰";
menuToggle.setAttribute("aria-label", "Open navigation");
}
});

document.querySelectorAll(".nav-links a").forEach(link => {
link.addEventListener("click", () => {
navLinks.classList.remove("open");
menuToggle.innerHTML = "☰";
menuToggle.setAttribute("aria-label", "Open navigation");
});
});
}


// =========================
// SCROLL REVEAL ANIMATION
// =========================

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
const revealObserver = new IntersectionObserver((entries) => {
entries.forEach(entry => {
if (entry.isIntersecting) {
entry.target.classList.add("show");
revealObserver.unobserve(entry.target);
}
});
}, {
threshold: 0.12
});

revealElements.forEach(element => {
revealObserver.observe(element);
});
} else {
revealElements.forEach(element => {
element.classList.add("show");
});
}


/* PORTFOLIO FLIPBOOK */


const flipbookAlbums = {
taufiq: {
title: "Taufiq & Niya",
category: "WEDDING COLLECTION",
pages: [
"images2/weddingTN1.jpg",
"images2/weddingTN2.jpg",
"images2/weddingTN3.jpg"
]
},

rakib: {
title: "Rakib & Aziza",
category: "WEDDING COLLECTION",
pages: [
"images2/weddingRA1.jpg",
"images2/weddingRA2.jpg",
"images2/weddingRA3.jpg"
]
},

wani: {
title: "Wani & Nizam",
category: "WEDDING COLLECTION",
pages: [
"images2/weddingWN1.jpg",
"images2/weddingWN2.jpg",
"images2/weddingWN3.jpg"
]
},

sinta: {
title: "Sinta & Mikael",
category: "WEDDING COLLECTION",
pages: [
"images2/weddingSM1.jpg",
"images2/weddingSM2.jpg",
"images2/weddingSM3.jpg"
]
},

hamidah: {
title: "Hamidah & Amer",
category: "WEDDING COLLECTION",
pages: [
"images2/weddingHA1.jpg",
"images2/weddingHA2.jpg",
"images2/weddingHA3.jpg"
]
},

event1: {
title: "Syahirah's Birthday Party",
category: "EVENT COLLECTION",
pages: [
"images/event11.jpg",
"images/event12.jpeg",
"images/event13.jpg"
]
},

event2: {
title: "Sport Day at KG6",
category: "EVENT COLLECTION",
pages: [
"images/event21.jpg",
"images/event22.jpg",
"images/event23.jpg"
]
}

};


let currentAlbum = [];
let currentPage = 0;
let currentAlbumName = "";


function openFlipbook(albumName) {
const album = flipbookAlbums[albumName];

if (!album) return;

currentAlbum = album.pages;
currentAlbumName = albumName;
currentPage = 0;

document.getElementById("flipbookTitle").textContent = album.title;

document.getElementById("flipbookModal").classList.add("active");

showFlipbookPage();
}


function showFlipbookPage() {
const leftPage = document.getElementById("leftPage");
const rightPage = document.getElementById("rightPage");

leftPage.innerHTML = "";
rightPage.innerHTML = "";

if (currentPage === 0) {
leftPage.innerHTML = `
<div class="book-title-page">
<span>A STORY TO REMEMBER</span>
<h3>${document.getElementById("flipbookTitle").textContent}</h3>
<p>${flipbookAlbums[currentAlbumName].category}</p>
</div>
`;
} else {
leftPage.innerHTML = `
<img src="${currentAlbum[currentPage - 1]}" alt="Wedding photograph">
`;
}

if (currentPage < currentAlbum.length) {
rightPage.innerHTML = `
<img src="${currentAlbum[currentPage]}" alt="Wedding photograph">
`;
}

document.getElementById("pageNumber").textContent =
(currentPage + 1) + " / " + currentAlbum.length;

addMagnifier();
}

let isFlipping = false;

function nextPage() {
if (isFlipping || currentPage >= currentAlbum.length - 1) return;

isFlipping = true;

const sheet = document.getElementById("flipSheet");
const front = document.getElementById("flipFront");
const back = document.getElementById("flipBack");

front.innerHTML = `
<img src="${currentAlbum[currentPage]}" alt="Wedding photograph">
`;

back.innerHTML = `
<img src="${currentAlbum[currentPage + 1]}" alt="Wedding photograph">
`;

sheet.classList.remove("forward");
sheet.style.display = "block";

void sheet.offsetWidth;

sheet.classList.add("forward");

sheet.addEventListener("animationend", function finishFlip() {
sheet.removeEventListener("animationend", finishFlip);

currentPage += 1;

showFlipbookPage();

sheet.classList.remove("forward");
sheet.style.display = "none";

isFlipping = false;
}, { once: true });
}


function previousPage() {
if (isFlipping || currentPage <= 0) return;

isFlipping = true;

const sheet = document.getElementById("flipSheet");
const front = document.getElementById("flipFront");
const back = document.getElementById("flipBack");

front.innerHTML = `
<img src="${currentAlbum[currentPage - 1]}" alt="Wedding photograph">
`;

if (currentPage === 1) {
back.innerHTML = `
<div class="book-title-page">
<span>A STORY TO REMEMBER</span>
<h3>${document.getElementById("flipbookTitle").textContent}</h3>
<p>${flipbookAlbums[currentAlbumName].category}</p>
</div>
`;
} else {
back.innerHTML = `
<img src="${currentAlbum[currentPage - 2]}" alt="Wedding photograph">
`;
}

sheet.classList.remove("forward", "backward");
sheet.style.display = "block";

void sheet.offsetWidth;

sheet.classList.add("backward");

sheet.addEventListener("animationend", function finishFlip() {
sheet.removeEventListener("animationend", finishFlip);

currentPage--;

showFlipbookPage();

sheet.classList.remove("backward");
sheet.style.display = "none";

isFlipping = false;
}, { once: true });
}


function closeFlipbook() {
document.getElementById("flipbookModal").classList.remove("active");
}

// =========================
// FLIPBOOK IMAGE MAGNIFIER
// =========================

function addMagnifier() {

document.querySelectorAll(".book-page img").forEach(img => {

if (img.parentElement.classList.contains("magnifier-container")) return;

const container = document.createElement("div");
container.className = "magnifier-container";

img.parentNode.insertBefore(container, img);
container.appendChild(img);

const lens = document.createElement("div");
lens.className = "magnifier-lens";

container.appendChild(lens);

const zoom = 2;

container.addEventListener("mousemove", function(e) {

const rect = img.getBoundingClientRect();

const x = e.clientX - rect.left;
const y = e.clientY - rect.top;

const lensWidth = lens.offsetWidth;
const lensHeight = lens.offsetHeight;

lens.style.display = "block";
lens.style.left = (x + img.offsetLeft) + "px";
lens.style.top = (y + img.offsetTop) + "px";

lens.style.backgroundImage = `url('${img.src}')`;
lens.style.backgroundSize =
`${img.width * zoom}px ${img.height * zoom}px`;

lens.style.backgroundPosition =
`${-(x * zoom - lensWidth / 2)}px ${-(y * zoom - lensHeight / 2)}px`;

});

container.addEventListener("mouseleave", function() {
lens.style.display = "none";
});

});

}

/* =====================================
   LANGUAGE SWITCHER
===================================== */

let currentLanguage = "en";
let currentAlbumKey = null;

const engBtn = document.getElementById("engBtn");
const bmBtn = document.getElementById("bmBtn");

function changeLanguage(language) {

    currentLanguage = language;

    document.querySelectorAll("[data-en][data-ms]").forEach(function(element) {

        element.textContent = element.getAttribute(
            language === "en" ? "data-en" : "data-ms"
        );

    });

    document.querySelectorAll("[data-placeholder-en][data-placeholder-ms]").forEach(function(element) {

        element.placeholder = element.getAttribute(
            language === "en" ? "data-placeholder-en" : "data-placeholder-ms"
        );

    });

    if (engBtn && bmBtn) {

        engBtn.classList.toggle("active", language === "en");
        bmBtn.classList.toggle("active", language === "ms");

    }

    document.documentElement.lang = language === "en" ? "en" : "ms";

    /* UPDATE PACKAGES VIDEO */

    const packagesVideo = document.getElementById("packagesVideo");

    if (packagesVideo) {

        const videoSource = packagesVideo.querySelector("source");

        videoSource.src = language === "en"
            ? "video/packages_eng.mp4"
            : "video/packages_bm.mp4";

        packagesVideo.load();

    }


    /* UPDATE PACKAGE DETAILS BUTTONS */

    document.querySelectorAll(".details-btn").forEach(function(button) {

        const details = button.nextElementSibling;

        if (!details) return;

        button.textContent = details.classList.contains("hidden")
            ? (language === "en" ? "View Details +" : "Lihat Butiran +")
            : (language === "en" ? "Hide Details −" : "Tutup Butiran −");

    });


    /* UPDATE ALBUM POPUP */

    if (currentAlbumKey) {

        showAlbumInformation(currentAlbumKey);

    }


    /* UPDATE MOON PHASE */

    if (selectedDate) {

        showMoonPhase(selectedDate);

    }

}


/* LANGUAGE BUTTON EVENTS */

if (engBtn) {

    engBtn.addEventListener("click", function() {
        changeLanguage("en");
    });

}

if (bmBtn) {

    bmBtn.addEventListener("click", function() {
        changeLanguage("ms");
    });

}

/* =====================================
   SHOW / HIDE PACKAGE DETAILS
===================================== */

function toggleDetails(button) {

    const details = button.nextElementSibling;

    details.classList.toggle("hidden");

    button.textContent = details.classList.contains("hidden")
        ? (currentLanguage === "en" ? "View Details +" : "Lihat Butiran +")
        : (currentLanguage === "en" ? "Hide Details −" : "Tutup Butiran −");

}


/* =====================================
   ALBUM INFORMATION
===================================== */

const albumData = {

    monograph: {
        name: "Mónograph",
        price: "RM240",

        description: {
            en: "A premium photo album with a thick hard cover and thick flat pages.",
            ms: "Album foto premium dengan kulit keras tebal dan halaman tebal yang rata."
        },

        specs: {
            en: [
                "Size: 8.5 × 11 inches (Landscape)",
                "Cover: Thick hard cover",
                "Pages: Thick flat pages (not folded)",
                "Total pages: 20 pages",
                "Finishing: Gloss or Matte"
            ],

            ms: [
                "Saiz: 8.5 × 11 inci (Landskap)",
                "Kulit: Kulit keras tebal",
                "Halaman: Halaman tebal dan rata (tidak berlipat)",
                "Jumlah halaman: 20 halaman",
                "Kemasan: Gloss atau Matte"
            ]
        }
    },

    memoire: {
        name: "Mémoire",
        price: "RM160",

        description: {
            en: "An elegant photo album featuring a thick hard cover and normal pages.",
            ms: "Album foto elegan dengan kulit keras tebal dan halaman biasa."
        },

        specs: {
            en: [
                "Size: 8.5 × 11 inches (Landscape)",
                "Cover: Thick hard cover",
                "Pages: Normal pages",
                "Total pages: 20 pages",
                "Finishing: Gloss or Matte"
            ],

            ms: [
                "Saiz: 8.5 × 11 inci (Landskap)",
                "Kulit: Kulit keras tebal",
                "Halaman: Halaman biasa",
                "Jumlah halaman: 20 halaman",
                "Kemasan: Gloss atau Matte"
            ]
        }
    },

    mzine: {
        name: "M'Zine",
        price: "RM100",

        description: {
            en: "A simple and lightweight photo album designed to keep your memories.",
            ms: "Album foto yang ringkas dan ringan untuk menyimpan kenangan anda."
        },

        specs: {
            en: [
                "Size: 6 × 8 inches (Landscape)",
                "Cover: Thin cover",
                "Pages: Thin pages",
                "Total pages: 20 pages",
                "Finishing: Gloss or Matte"
            ],

            ms: [
                "Saiz: 6 × 8 inci (Landskap)",
                "Kulit: Kulit nipis",
                "Halaman: Halaman nipis",
                "Jumlah halaman: 20 halaman",
                "Kemasan: Gloss atau Matte"
            ]
        }
    }

};


/* =====================================
   DISPLAY ALBUM INFORMATION
===================================== */

function showAlbumInformation(albumKey) {

    const album = albumData[albumKey];

    if (!album) return;

    document.getElementById("modalAlbumName").textContent = album.name;

    document.getElementById("modalAlbumPrice").textContent = album.price;

    document.getElementById("modalAlbumDescription").textContent =
        album.description[currentLanguage];

    const specsList = document.getElementById("modalAlbumSpecs");

    specsList.innerHTML = "";

    album.specs[currentLanguage].forEach(function(spec) {

        const item = document.createElement("li");

        item.textContent = spec;

        specsList.appendChild(item);

    });

}


/* =====================================
   OPEN ALBUM PREVIEW
===================================== */

function openAlbumPreview(albumKey) {

    currentAlbumKey = albumKey;

    showAlbumInformation(albumKey);

    document.getElementById("albumModal").classList.add("show");

}


/* =====================================
   CLOSE ALBUM PREVIEW
===================================== */

function closeAlbumPreview() {

    document.getElementById("albumModal").classList.remove("show");

    currentAlbumKey = null;

}


/* =====================================
   CLICK OUTSIDE POPUP TO CLOSE
===================================== */

const albumModal = document.getElementById("albumModal");

if (albumModal) {

    albumModal.addEventListener("click", function(event) {

        if (event.target === this) {
            closeAlbumPreview();
        }

    });

}

/* =====================================
   ESCAPE KEY TO CLOSE POPUP
===================================== */

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        closeAlbumPreview();
    }

});


/* =====================================
   BOOKING CALENDAR
===================================== */

let calendarDate = new Date();
let selectedDate = null;

const bookingStatus = {
    "2027-01-10": "booked",
    "2027-01-22": "hot",
    "2027-01-15": "tentative",
    "2027-01-25": "unavailable"
};

function generateCalendar() {

    const calendarDays = document.getElementById("calendarDays");

    if (!calendarDays) return;

    const year = calendarDate.getFullYear();
    const month = calendarDate.getMonth();

    const firstDay = new Date(year, month, 1).getDay();
    const lastDate = new Date(year, month + 1, 0).getDate();

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const monthDisplay = document.getElementById("calendarMonth");

    if (monthDisplay) {
        monthDisplay.textContent = calendarDate.toLocaleString("en-US", {
            month: "long",
            year: "numeric"
        });
    }

    calendarDays.innerHTML = "";

    for (let i = 0; i < firstDay; i++) {
        calendarDays.appendChild(document.createElement("span"));
    }

    for (let day = 1; day <= lastDate; day++) {

        const dateButton = document.createElement("button");
        dateButton.type = "button";
        dateButton.textContent = day;

        const currentDate = new Date(year, month, day);

        const dateKey = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

        const status = bookingStatus[dateKey];

        if (status) {
            dateButton.classList.add(status);

            if (status === "booked" || status === "unavailable") {
                dateButton.disabled = true;
            }
        }

        if (currentDate < today) {
            dateButton.disabled = true;
        }

        if (
            selectedDate &&
            selectedDate.getFullYear() === year &&
            selectedDate.getMonth() === month &&
            selectedDate.getDate() === day
        ) {
            dateButton.classList.add("selected");
        }

        dateButton.addEventListener("click", function() {

            selectedDate = new Date(year, month, day);

            generateCalendar();
            showMoonPhase(selectedDate);

            const preview = document.getElementById("moonPhasePreview");

            if (preview) {
                preview.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });
            }

        });

        calendarDays.appendChild(dateButton);
    }
}


/* CALENDAR MONTH BUTTONS */

const prevMonth = document.getElementById("prevMonth");
const nextMonth = document.getElementById("nextMonth");

if (prevMonth) {
    prevMonth.addEventListener("click", function() {
        calendarDate.setMonth(calendarDate.getMonth() - 1);
        generateCalendar();
    });
}

if (nextMonth) {
    nextMonth.addEventListener("click", function() {
        calendarDate.setMonth(calendarDate.getMonth() + 1);
        generateCalendar();
    });
}


/* =====================================
   AUTO-FILL SELECTED PACKAGE
===================================== */

const packageParams = new URLSearchParams(window.location.search);

const packageName = packageParams.get("package");

const packageSelect = document.getElementById("selectedPackage");

if (packageName && packageSelect) {

packageSelect.value = packageName;

}

/* =====================================
   MOON PHASE CALCULATOR
===================================== */


function showMoonPhase(date) {

const preview = document.getElementById("moonPhasePreview");
const moonImage = document.getElementById("moonPhaseImage");
const moonDate = document.getElementById("selectedMoonDate");
const moonName = document.getElementById("moonPhaseName");
const moonDescription = document.getElementById("moonPhaseDescription");
const bookingMessage = document.getElementById("bookingStatusMessage");

if (
    !preview ||
    !moonImage ||
    !moonDate ||
    !moonName ||
    !moonDescription ||
    !bookingMessage
) {
    return;
}

preview.classList.add("active");

moonDate.textContent = date.toLocaleDateString("en-MY", {
    day: "numeric",
    month: "long",
    year: "numeric"
});

const synodicMonth = 29.530588853;
const newMoonDate = Date.UTC(2000, 0, 6, 18, 14);

const selectedDate = Date.UTC(
date.getFullYear(),
date.getMonth(),
date.getDate(),
12
);

let moonAge = (selectedDate - newMoonDate) / 86400000;

moonAge = ((moonAge % synodicMonth) + synodicMonth) % synodicMonth;

let phaseName;
let phaseDescription;
let phaseDescriptionBM;
let imageName;

if (moonAge < 1.84566 || moonAge >= 27.68493) {

phaseName = "New Moon";
imageName = "new_moon.jpg";
phaseDescription = "A quiet night when the Moon is barely visible. A little reminder that every new beginning starts somewhere.";
phaseDescriptionBM = "Malam yang tenang apabila bulan hampir tidak kelihatan. Setiap permulaan baharu bermula dengan langkah kecil.";

} else if (moonAge < 5.53699) {

phaseName = "Waxing Crescent";
imageName = "waxing_crescent.jpg";
phaseDescription = "A tiny crescent begins to appear in the night sky, growing a little brighter each evening.";
phaseDescriptionBM = "Bulan sabit kecil mula kelihatan di langit malam dan semakin bercahaya setiap malam.";

} else if (moonAge < 9.22831) {

phaseName = "First Quarter";
imageName = "first_quarter.jpg";
phaseDescription = "Half of the Moon is now glowing in the sky. A lovely little halfway point in its monthly journey.";
phaseDescriptionBM = "Separuh daripada bulan kini kelihatan bercahaya di langit. Satu fasa pertengahan dalam perjalanan bulan setiap bulan.";

} else if (moonAge < 12.91997) {

phaseName = "Waxing Gibbous";
imageName = "waxing_gibbous.jpg";
phaseDescription = "The Moon is looking fuller and brighter each night, getting ready for its big Full Moon moment.";
phaseDescriptionBM = "Bulan kelihatan semakin penuh dan terang setiap malam, menuju ke fasa bulan purnama.";

} else if (moonAge < 16.61163) {

phaseName = "Full Moon";
imageName = "full_moon.jpg";
phaseDescription = "The Moon shines in its fullest form, lighting up the night with its beautiful, glowing presence.";
phaseDescriptionBM = "Bulan bersinar dengan bentuk yang paling penuh, menerangi malam dengan cahayanya yang indah.";

} else if (moonAge < 20.30329) {

phaseName = "Waning Gibbous";
imageName = "waning_gibbous.jpg";
phaseDescription = "The Full Moon has passed, and its glow slowly begins to fade night by night.";
phaseDescriptionBM = "Fasa bulan purnama telah berlalu dan cahayanya mula berkurangan sedikit demi sedikit setiap malam.";

} else if (moonAge < 23.99495) {

phaseName = "Last Quarter";
imageName = "third_quarter.jpg";
phaseDescription = "Half of the Moon is still visible as its light gradually fades, making way for a new lunar cycle.";
phaseDescriptionBM = "Separuh daripada bulan masih kelihatan sementara cahayanya semakin berkurangan, menandakan permulaan kitaran bulan yang baharu.";

} else {

phaseName = "Waning Crescent";
imageName = "waning_crescent.jpg";
phaseDescription = "Just a delicate crescent remains in the sky before the Moon begins its cycle all over again.";
phaseDescriptionBM = "Hanya bulan sabit yang nipis kelihatan di langit sebelum bulan memulakan kitarannya semula.";

}

moonName.textContent = phaseName;

moonDescription.textContent = currentLanguage === "ms"
? phaseDescriptionBM
: phaseDescription;

moonImage.src = "images3/" + imageName;
moonImage.alt = phaseName;

const dateKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;

const status = bookingStatus[dateKey];

if (status === "hot") {

bookingMessage.textContent = currentLanguage === "ms"
? "Tarikh popular! Kami mengesyorkan anda membuat pertanyaan lebih awal."
: "A popular date! We recommend enquiring early.";

} else if (status === "tentative") {

bookingMessage.textContent = currentLanguage === "ms"
? "Tarikh ini masih menunggu pengesahan."
: "This date is currently pending confirmation.";

} else {

bookingMessage.textContent = currentLanguage === "ms"
? "Berita baik! Tarikh ini masih tersedia."
: "Good news! This date is currently available.";

}

}

generateCalendar();

/* =====================================
   BOOKING FORM DATA
===================================== */

function getBookingDetails() {

    function getFieldValue(id) {
        const field = document.getElementById(id);
        return field ? field.value.trim() : "";
    }

    const customerName = getFieldValue("customerName");
    const customerEmail = getFieldValue("customerEmail");
    const customerPhone = getFieldValue("customerPhone");
    const eventType = getFieldValue("eventType");
    const selectedPackage = getFieldValue("selectedPackage");
    const eventLocation = getFieldValue("eventLocation");
    const eventDate = getFieldValue("eventDate");
    const eventTime = getFieldValue("eventTime");
    const additionalNotes = getFieldValue("additionalNotes");

    let formattedDate = eventDate;

    if (eventDate) {
        const [year, month, day] = eventDate.split("-");
        formattedDate = `${day}/${month}/${year}`;
    }

    return `Misenja Enquiry

Name: ${customerName}
Email: ${customerEmail}
Phone: ${customerPhone}

Event Type: ${eventType}
Package: ${selectedPackage}
Event Location: ${eventLocation}
Event Date: ${formattedDate}
Event Time: ${eventTime}

Additional Notes: ${additionalNotes || "None"}`;

}


/* =====================================
   SEND ENQUIRY VIA WHATSAPP
===================================== */

const whatsappButton = document.getElementById("sendWhatsApp");

if (whatsappButton) {

    whatsappButton.addEventListener("click", function() {

        const bookingForm = document.querySelector(".booking-form");

        if (!bookingForm || !bookingForm.reportValidity()) {
            return;
        }

        const bookingMessage = encodeURIComponent(getBookingDetails());
        const whatsappNumber = "601111952748";

        const whatsappURL =
            "https://wa.me/" + whatsappNumber + "?text=" + bookingMessage;

        window.open(whatsappURL, "_blank");

    });

}


/* =====================================
   SEND ENQUIRY VIA EMAIL
===================================== */

const emailButton = document.getElementById("sendEmail");

if (emailButton) {

    emailButton.addEventListener("click", function() {

        const bookingForm = document.querySelector(".booking-form");

        if (!bookingForm || !bookingForm.reportValidity()) {
            return;
        }

        const bookingDetails = encodeURIComponent(getBookingDetails());
        const emailAddress = "misenjaphotography@gmail.com";
        const emailSubject = encodeURIComponent("New Enquiry - Misenja");

        const emailURL =
            "mailto:" + emailAddress +
            "?subject=" + emailSubject +
            "&body=" + bookingDetails;

        window.location.href = emailURL;

    });

}

changeLanguage("en");

// =========================
// CUSTOM VIDEO PLAYER
// =========================

const packagesVideo = document.getElementById("packagesVideo");
const videoPlayBtn = document.getElementById("videoPlayBtn");
const videoToggle = document.getElementById("videoToggle");
const videoProgress = document.getElementById("videoProgress");
const videoCurrentTime = document.getElementById("videoCurrentTime");
const videoDuration = document.getElementById("videoDuration");
const videoMute = document.getElementById("videoMute");

function formatVideoTime(time) {

const minutes = Math.floor(time / 60);
const seconds = Math.floor(time % 60);

return minutes + ":" + String(seconds).padStart(2, "0");

}

if (packagesVideo) {

function toggleVideo() {

if (packagesVideo.paused) {
packagesVideo.play();
} else {
packagesVideo.pause();
}

}

videoPlayBtn.addEventListener("click", toggleVideo);
videoToggle.addEventListener("click", toggleVideo);

packagesVideo.addEventListener("play", function() {

videoPlayBtn.style.display = "none";
videoToggle.textContent = "Ⅱ";

});

packagesVideo.addEventListener("pause", function() {

videoPlayBtn.style.display = "block";
videoToggle.textContent = "▶";

});

packagesVideo.addEventListener("timeupdate", function() {

if (packagesVideo.duration) {

videoProgress.value =
(packagesVideo.currentTime / packagesVideo.duration) * 100;

videoCurrentTime.textContent =
formatVideoTime(packagesVideo.currentTime);

}

});

packagesVideo.addEventListener("loadedmetadata", function() {

videoDuration.textContent =
formatVideoTime(packagesVideo.duration);

});

videoProgress.addEventListener("input", function() {

if (packagesVideo.duration) {

packagesVideo.currentTime =
(videoProgress.value / 100) * packagesVideo.duration;

}

});

videoMute.addEventListener("click", function() {

packagesVideo.muted = !packagesVideo.muted;

videoMute.textContent = packagesVideo.muted ? "×" : "♪";

});

}

// =========================
// BACKGROUND MUSIC
// =========================

const backgroundMusic = document.getElementById("backgroundMusic");

if (backgroundMusic) {

    if (window.location.pathname.includes("packages.html")) {
        backgroundMusic.volume = 0.05;
    } else {
        backgroundMusic.volume = 0.2;
    }

    backgroundMusic.play().catch(function() {

        document.addEventListener("click", function startMusic() {
            backgroundMusic.play();
        }, { once: true });

    });

}
