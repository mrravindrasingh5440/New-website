
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");
});


document.querySelectorAll(".nav-menu a").forEach(link => {

    link.addEventListener("click", () => {

        navMenu.classList.remove("active");

    });

});


const header = document.getElementById("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        header.style.boxShadow =
            "0 8px 30px rgb(74, 191, 214)";

    } else {

        header.style.boxShadow = "none";

    }

});

const galleryItems =
    document.querySelectorAll(".gallery-item");


const galleryObserver =
    new IntersectionObserver(

        (entries) => {

            entries.forEach((entry, index) => {

                if (entry.isIntersecting) {

                    setTimeout(() => {

                        entry.target.classList.add("show");

                    }, index * 10);

                    galleryObserver.unobserve(
                        entry.target
                    );

                }

            });

        },

        {
            threshold: 0.32
        }

    );


galleryItems.forEach(item => {

    galleryObserver.observe(item);

});


const lightbox =
    document.getElementById("lightbox");

const lightboxImage =
    document.getElementById("lightboxImage");

const lightboxTitle =
    document.getElementById("lightboxTitle");

const lightboxClose =
    document.getElementById("lightboxClose");

const lightboxPrev =
    document.getElementById("lightboxPrev");

const lightboxNext =
    document.getElementById("lightboxNext");


let currentImage = 0;


const galleryImages =
    Array.from(galleryItems).map(item => {

        return {

            src:
                item.querySelector("img").src,

            alt:
                item.querySelector("img").alt,

            title:
                item.querySelector(".gallery-caption strong")
                ?.textContent || ""

        };

    });


galleryItems.forEach((item, index) => {

    item.addEventListener("click", () => {

        currentImage = index;

        openLightbox();

    });

});


function openLightbox() {

    const image =
        galleryImages[currentImage];

    lightboxImage.src =
        image.src;

    lightboxImage.alt =
        image.alt;

    lightboxTitle.textContent =
        image.title;

    lightbox.classList.add("active");

    document.body.style.overflow =
        "hidden";

}

function closeLightbox() {

    lightbox.classList.remove("active");

    document.body.style.overflow =
        "";

}


lightboxClose.addEventListener(
    "click",
    closeLightbox
);



function nextImage() {

    currentImage++;

    if (currentImage >= galleryImages.length) {

        currentImage = 0;

    }

    openLightbox();

}


lightboxNext.addEventListener(
    "click",
    nextImage
);


/* Previous */

function previousImage() {

    currentImage--;

    if (currentImage < 0) {

        currentImage =
            galleryImages.length - 1;

    }

    openLightbox();

}


lightboxPrev.addEventListener(
    "click",
    previousImage
);


lightbox.addEventListener("click", event => {

    if (event.target === lightbox) {

        closeLightbox();

    }

});

document.addEventListener(
    "keydown",
    event => {

        if (!lightbox.classList.contains("active")) {
            return;
        }

        if (event.key === "Escape") {
            closeLightbox();
        }

        if (event.key === "ArrowRight") {
            nextImage();
        }

        if (event.key === "ArrowLeft") {
            previousImage();
        }

    }
);

const yearElement =
    document.getElementById("currentYear");

if (yearElement) {

    yearElement.textContent =
        new Date().getFullYear();

}

document.addEventListener("click", event => {

    if (
        !navMenu.contains(event.target) &&
        !menuToggle.contains(event.target)
    ) {

        navMenu.classList.remove("active");

    }

});
