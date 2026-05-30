/**
 * La Canasta - JavaScript Logic
 */

let whatsappNumber = '56912345678'; // Default
try {
    const storedSettings = localStorage.getItem('laCanastaSettings');
    if (storedSettings) {
        const settings = JSON.parse(storedSettings);
        if (settings && settings.whatsapp) {
            const cleaned = settings.whatsapp.replace(/\D/g, '');
            if (cleaned.length > 0) {
                whatsappNumber = cleaned;
            }
        }
    }
} catch (e) {
    console.error("Error reading or parsing settings from localStorage:", e);
}

// Default mock offers for testing
const DEFAULT_OFFERS = [
    {
        id: '1',
        name: 'Queso Mantecoso Colun (Pieza ~3kg)',
        description: 'Venta al por mayor. Calidad premium, ideal para rebanar o fundir.',
        normalPrice: 28990,
        promoPrice: 22490,
        image: 'https://images.unsplash.com/photo-1486299267070-83823f5448dd?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
        category: 'Lácteos',
        stock: 12
    },
    {
        id: '2',
        name: 'Aceite de Cocina Maravilla 1L (Caja 12 un)',
        description: 'Formato mayorista cerrado. Precio por botella sale a $1.290.',
        normalPrice: 21990,
        promoPrice: 15480,
        image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
        category: 'Aceites',
        stock: 8
    },
    {
        id: '3',
        name: 'Harina de Trigo Selecta (Saco 25kg)',
        description: 'Harina sin polvos de hornear. Ideal para panaderías y amasanderías.',
        normalPrice: 19990,
        promoPrice: 14500,
        image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
        category: 'Abarrotes',
        stock: 4
    },
    {
        id: '4',
        name: 'Azúcar Blanca Granulada Iansa (Saco 25kg)',
        description: 'Saco cerrado. Azúcar de primera calidad, indispensable en tu almacén.',
        normalPrice: 27990,
        promoPrice: 20990,
        image: 'https://images.unsplash.com/photo-1581798459219-318e76ae1db8?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
        category: 'Abarrotes',
        stock: 6
    }
];

function openWhatsApp(text) {
    const encodedText = encodeURIComponent(text);
    const url = `https://wa.me/${whatsappNumber}?text=${encodedText}`;
    window.open(url, '_blank', 'noopener,noreferrer');
}

document.addEventListener('DOMContentLoaded', () => {

    // --- Animations and Scroll ---
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (navbar) {
            if (window.scrollY > 20) {
                navbar.style.boxShadow = '0 4px 6px -1px rgb(0 0 0 / 0.1)';
            } else {
                navbar.style.boxShadow = 'none';
            }
        }
    });

    const scrollObserverOptions = { root: null, rootMargin: '0px', threshold: 0.15 };
    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, scrollObserverOptions);

    document.querySelectorAll('.animate-on-scroll').forEach(el => scrollObserver.observe(el));

    const observerOptions = { root: null, rootMargin: '0px', threshold: 0.1 };
    const animationObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    document.querySelectorAll('.animate-fade-up').forEach(el => animationObserver.observe(el));

    // --- Offers Render Logic ---
    const offersGrid = document.getElementById('offersGrid');
    
    function formatCurrency(value) {
        return new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP' }).format(value);
    }
    
    function loadOffers() {
        if (!offersGrid) return;
        
        let stored = localStorage.getItem('laCanastaOffers');
        let offers = [];
        
        try {
            if (stored === null) {
                // Initial load of defaults if empty/first visit
                offers = DEFAULT_OFFERS;
                localStorage.setItem('laCanastaOffers', JSON.stringify(offers));
            } else {
                offers = JSON.parse(stored);
            }
        } catch (e) {
            console.error("Error reading or parsing laCanastaOffers from localStorage:", e);
            offers = DEFAULT_OFFERS;
        }
        
        if (offers.length === 0) {
            offersGrid.innerHTML = `
                <div class="text-center" style="grid-column: 1 / -1; padding: 3.5rem; background: var(--color-bg-white); border-radius: 12px; border: 1px dashed var(--color-border); width: 100%;">
                    <p style="font-size: 1.1rem; color: var(--color-text-muted); font-weight: 600;">No hay ofertas especiales vigentes en este momento.</p>
                    <p style="font-size: 0.95rem; margin-top: 5px;">Por favor, vuelve más tarde o contáctanos por WhatsApp para consultar precios.</p>
                </div>`;
            return;
        }
        
        offersGrid.innerHTML = '';
        offers.forEach(offer => {
            const normalPrice = Number(offer.normalPrice) || 0;
            const promoPrice = Number(offer.promoPrice) || 0;
            let discount = 0;
            if (normalPrice > 0) {
                discount = Math.round(((normalPrice - promoPrice) / normalPrice) * 100);
            }
            
            const stock = (offer.stock !== undefined && offer.stock !== null && offer.stock !== '') ? parseInt(offer.stock, 10) : 5;
            const stockPercentage = Math.min(100, Math.max(0, (stock / 15) * 100)); // Limitar a max 15 como total
            
            const card = document.createElement('div');
            card.className = 'offer-card animate-fade-up';
            
            if (discount > 0) {
                const badge = document.createElement('div');
                badge.className = 'offer-badge';
                badge.textContent = `${discount}% DCTO.`;
                card.appendChild(badge);
            }
            
            const imgWrapper = document.createElement('div');
            imgWrapper.className = 'offer-img-wrapper';
            const img = document.createElement('img');
            img.src = offer.image || 'https://placehold.co/400x300/f8fafc/059669?text=Oferta';
            img.alt = offer.name || 'Oferta';
            img.onerror = function() {
                this.src = 'https://placehold.co/400x300/f8fafc/059669?text=Oferta';
            };
            img.loading = 'lazy';
            imgWrapper.appendChild(img);
            card.appendChild(imgWrapper);
            
            const details = document.createElement('div');
            details.className = 'offer-details';
            
            const catBadge = document.createElement('span');
            catBadge.className = 'offer-category-badge';
            catBadge.textContent = offer.category || 'Abarrotes';
            details.appendChild(catBadge);
            
            const nameEl = document.createElement('h3');
            nameEl.className = 'offer-name';
            nameEl.textContent = offer.name || '';
            details.appendChild(nameEl);
            
            const descEl = document.createElement('p');
            descEl.className = 'offer-desc';
            descEl.textContent = offer.description || '';
            details.appendChild(descEl);
            
            const stockUrgency = document.createElement('div');
            stockUrgency.className = 'offer-stock-urgency';
            const stockText = document.createElement('div');
            stockText.className = 'offer-stock-text';
            stockText.textContent = `¡Solo quedan ${stock} unidades!`;
            stockUrgency.appendChild(stockText);
            
            const stockBar = document.createElement('div');
            stockBar.className = 'offer-stock-bar';
            const stockProgress = document.createElement('div');
            stockProgress.className = 'offer-stock-progress';
            stockProgress.style.width = `${stockPercentage}%`;
            stockBar.appendChild(stockProgress);
            stockUrgency.appendChild(stockBar);
            details.appendChild(stockUrgency);
            
            const pricing = document.createElement('div');
            pricing.className = 'offer-pricing';
            const priceNormal = document.createElement('span');
            priceNormal.className = 'offer-price-normal';
            priceNormal.textContent = formatCurrency(normalPrice);
            pricing.appendChild(priceNormal);
            
            const pricePromo = document.createElement('span');
            pricePromo.className = 'offer-price-promo';
            pricePromo.textContent = formatCurrency(promoPrice);
            pricing.appendChild(pricePromo);
            details.appendChild(pricing);
            
            const btn = document.createElement('button');
            btn.className = 'btn-order-offer';
            btn.textContent = 'Pedir Oferta por WhatsApp';
            btn.addEventListener('click', () => {
                orderOffer(offer.name, promoPrice);
            });
            details.appendChild(btn);
            
            card.appendChild(details);
            offersGrid.appendChild(card);
            
            if (typeof animationObserver !== 'undefined') {
                animationObserver.observe(card);
            }
        });
    }
    
    window.orderOffer = function(name, price) {
        const waMessage = `Hola La Canasta, me interesa pedir la oferta especial de "${name}" por valor de ${formatCurrency(price)}.`;
        openWhatsApp(waMessage);
    };
    
    loadOffers();

    // --- Contact Form Logic ---
    const contactForm = document.getElementById('contactForm');
    const formSuccess = document.getElementById('formSuccess');
    const sendToWhatsAppBtn = document.getElementById('sendToWhatsAppBtn');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Get form values
            const name = document.getElementById('form-name').value.trim();
            const phone = document.getElementById('form-phone').value.trim();
            const business = document.getElementById('form-business').value;
            const message = document.getElementById('form-message').value.trim();

            // Simple validation
            if (!name || !phone || !business || !message) {
                alert('Por favor, completa todos los campos requeridos.');
                return;
            }

            // Hide form and show success message
            contactForm.style.display = 'none';
            if (formSuccess) {
                formSuccess.style.display = 'flex';
                formSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }

            // Configure WhatsApp secondary button action
            if (sendToWhatsAppBtn) {
                sendToWhatsAppBtn.onclick = () => {
                    const waMessage = `Hola La Canasta, me llamo ${name}. Tengo un negocio del tipo "${business}" y mi teléfono de contacto es ${phone}.\n\nConsulta:\n${message}`;
                    openWhatsApp(waMessage);
                };
            }
        });
    }

});
