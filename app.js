// Product Data
const products = {
    product1: {
        title: "Oversize Tee Premium",
        price: "Rp 129.000",
        description: "Baju oversize premium berkualitas tinggi, nyaman dipakai sehari-hari. Terbuat dari cotton combed 24s yang adem dan tidak mudah pudar setelah dicuci.",
        image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=800",
        whatsapp: "https://wa.me/6281234567890?text=Halo%20saya%20ingin%20pesan%20Oversize%20Tee%20Premium"
    },
    product2: {
        title: "Basic White Tee",
        price: "Rp 89.000",
        description: "Kaos basic putih crew neck, cocok untuk kombinasi apapun. Bahan cotton combed 20s yang lembut dan nyaman di kulit.",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800",
        whatsapp: "https://wa.me/6281234567890?text=Halo%20saya%20ingin%20pesan%20Basic%20White%20Tee"
    },
    product3: {
        title: "Urban Jacket",
        price: "Rp 299.000",
        description: "Jaket urban dengan desain modern, cocok untuk gaya kasual. Dilengkapi dengan kantong praktis dan resleting berkualitas.",
        image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800",
        whatsapp: "https://wa.me/6281234567890?text=Halo%20saya%20ingin%20pesan%20Urban%20Jacket"
    },
    product4: {
        title: "Classic Hoodie",
        price: "Rp 249.000",
        description: "Hoodie klasik dengan hoodie yang nyaman dan hangat. Perfect untuk cuaca dingin atau gaya kasual sehari-hari.",
        image: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=800",
        whatsapp: "https://wa.me/6281234567890?text=Halo%20saya%20ingin%20pesan%20Classic%20Hoodie"
    },
    product5: {
        title: "Polo Shirt Original",
        price: "Rp 159.000",
        description: "Kemeja polo original, elegan dan fashionable. Cocok untuk acara kasual maupun semi formal.",
        image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=800",
        whatsapp: "https://wa.me/6281234567890?text=Halo%20saya%20ingin%20pesan%20Polo%20Shirt%20Original"
    },
    product6: {
        title: "Black Tee Premium",
        price: "Rp 99.000",
        description: "Kaos hitam premium, wajib punya di lemari setiap orang. Bahan lembut dan tidak panas.",
        image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800",
        whatsapp: "https://wa.me/6281234567890?text=Halo%20saya%20ingin%20pesan%20Black%20Tee%20Premium"
    }
};

// Open Modal
function openModal(productId) {
    const modal = document.getElementById('productModal');
    const product = products[productId];
    
    if (product) {
        document.getElementById('modalImage').src = product.image;
        document.getElementById('modalTitle').textContent = product.title;
        document.getElementById('modalPrice').textContent = product.price;
        document.getElementById('modalDescription').textContent = product.description;
        document.getElementById('modalWhatsapp').href = product.whatsapp;
        
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
}

// Close Modal
function closeModal() {
    const modal = document.getElementById('productModal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('productModal');
    if (event.target === modal) {
        closeModal();
    }
}

// Close modal with Escape key
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeModal();
    }
});

// Smooth scroll for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navbar scroll effect
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = 'none';
    }
});

// Add animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.product-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'all 0.6s ease-out';
    observer.observe(card);
});

// Mobile menu toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
        if (navLinks.style.display === 'flex') {
            navLinks.style.flexDirection = 'column';
            navLinks.style.position = 'absolute';
            navLinks.style.top = '100%';
            navLinks.style.left = '0';
            navLinks.style.width = '100%';
            navLinks.style.background = 'white';
            navLinks.style.padding = '20px';
            navLinks.style.boxShadow = '0 5px 20px rgba(0,0,0,0.1)';
        }
    });
}

console.log('BEBEGE - Local Brand Clothing Website Loaded Successfully!');
