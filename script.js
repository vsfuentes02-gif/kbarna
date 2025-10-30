let slideIndex = 1;
showSlides(slideIndex);

function plusSlides(n) {
    showSlides(slideIndex += n);
}

function currentSlide(n) {
    showSlides(slideIndex = n);
}

function showSlides(n) {
    let i;
    let slides = document.getElementsByClassName("mySlides");
    let dots = document.getElementsByClassName("dot");
    if (n > slides.length) { slideIndex = 1 }
    if (n < 1) { slideIndex = slides.length }
    for (i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }
    for (i = 0; i < dots.length; i++) {
        dots[i].className = dots[i].className.replace(" active", "");
    }
    if (slides[slideIndex - 1]) {
        slides[slideIndex - 1].style.display = "block";
    }
    if (dots[slideIndex - 1]) {
        dots[slideIndex - 1].className += " active";
    }
}

// Navbar functionality
document.addEventListener('DOMContentLoaded', function () {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    // Verificar si los elementos existen
    if (hamburger && navMenu) {
        // Toggle mobile menu
        hamburger.addEventListener('click', function () {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close mobile menu when clicking on a link
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', function () {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }
});

/* GALERIA */

function scrollGallery(galleryId, distance) {
    const gallery = document.getElementById(galleryId);
    if (gallery) {
        gallery.scrollBy({
            left: distance,
            behavior: 'smooth'
        });
    }
}

// Scroll automático
let autoScroll;

function startAutoScroll(galleryId) {
    autoScroll = setInterval(() => {
        scrollGallery(galleryId, 280);
    }, 4000);
}

function stopAutoScroll() {
    clearInterval(autoScroll);
}

document.addEventListener('DOMContentLoaded', function () {
    const galleries = ['galleryPreOrders', 'galleryAlbums', 'galleryMerch', 'galleryOffers'];

    galleries.forEach(galleryId => {
        const gallery = document.getElementById(galleryId);
        if (gallery) {
            gallery.addEventListener('mouseenter', stopAutoScroll);
            gallery.addEventListener('mouseleave', () => startAutoScroll(galleryId));
            gallery.addEventListener('touchstart', stopAutoScroll);
        }
    });

    // Solo iniciar auto-scroll si la galería existe
    if (document.getElementById('galleryPreOrders')) {
        startAutoScroll('galleryPreOrders');
    }
});

// Funciones para los modales
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden'; // Evita scroll en el fondo
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto'; // Restaura el scroll
    }
}

// Cerrar modal al hacer clic fuera del contenido
window.onclick = function (event) {
    if (event.target.classList.contains('modal')) {
        event.target.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

// Cerrar con tecla ESC
document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
        const modals = document.getElementsByClassName('modal');
        for (let modal of modals) {
            modal.style.display = 'none';
        }
        document.body.style.overflow = 'auto';
    }
});

// Función para hacer pre-order
function handlePreOrder(albumName) {
    alert(`¡Gracias por tu pre-order de ${albumName}! Te contactaremos cuando esté disponible.`);
    // Cerrar el modal después del pre-order
    const modals = document.getElementsByClassName('modal');
    for (let modal of modals) {
        if (modal.style.display === 'block') {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    }
}

// Auto avanzar el carrusel
setInterval(() => {
    plusSlides(1);
}, 5000);

// Función para comprar álbumes
function handleAlbumOrder(albumName) {
    alert(`¡Gracias por tu compra de ${albumName}! Tu pedido será procesado inmediatamente.`);
    // Cerrar el modal después de la compra
    const modals = document.getElementsByClassName('modal');
    for (let modal of modals) {
        if (modal.style.display === 'block') {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    }
}

// Función para comprar merchandising
function handleMerchOrder(merchName) {
    alert(`¡Gracias por tu compra de ${merchName}! Tu pedido será procesado inmediatamente.`);
    // Cerrar el modal después de la compra
    const modals = document.getElementsByClassName('modal');
    for (let modal of modals) {
        if (modal.style.display === 'block') {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    }
}

// Función para comprar ofertas
function handleOfferOrder(offerName) {
    alert(`¡Gracias por aprovechar la oferta de ${offerName}! Tu pedido será procesado inmediatamente.`);
    // Cerrar el modal después de la compra
    const modals = document.getElementsByClassName('modal');
    for (let modal of modals) {
        if (modal.style.display === 'block') {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    }
}

/*SCROLL EVENTOS*/
function scrollToEvents() {
    const eventosSection = document.getElementById('eventos');
    if (eventosSection) {
        eventosSection.scrollIntoView({
            behavior: 'smooth'
        });
    }
}

/*SCROLL ABOUT*/
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        // Ajuste para navbar fija
        const navbar = document.querySelector('.topnav');
        const navbarHeight = navbar ? navbar.offsetHeight : 0;
        const sectionPosition = section.offsetTop - navbarHeight - 20;

        window.scrollTo({
            top: sectionPosition,
            behavior: 'smooth'
        });
    }
}

/* FORM*/
document.addEventListener('DOMContentLoaded', function () {
    const artistInput = document.getElementById('artist');
    const albumInput = document.getElementById('album-name');
    const versionInput = document.getElementById('album-version');
    const yearInput = document.getElementById('release-year');
    const previewSection = document.getElementById('album-preview');

    // Verificar si todos los elementos existen
    if (artistInput && albumInput && versionInput && yearInput && previewSection) {
        const updatePreview = () => {
            const artist = artistInput.value;
            const album = albumInput.value;
            const version = versionInput.value;
            const year = yearInput.value;

            if (artist || album || version || year) {
                document.getElementById('preview-artist').textContent = artist || '-';
                document.getElementById('preview-album').textContent = album || '-';
                document.getElementById('preview-version').textContent = version || '-';
                document.getElementById('preview-year').textContent = year || '-';
                previewSection.classList.add('show');
            } else {
                previewSection.classList.remove('show');
            }
        };

        artistInput.addEventListener('input', updatePreview);
        albumInput.addEventListener('input', updatePreview);
        versionInput.addEventListener('input', updatePreview);
        yearInput.addEventListener('input', updatePreview);
    }
});

// Función específica para desplazar las galerías de ubicaciones
function scrollLocationGallery(galleryId, scrollAmount) {
    const gallery = document.getElementById(galleryId);
    if (gallery) {
        gallery.scrollBy({
            left: scrollAmount,
            behavior: 'smooth'
        });
    }
}