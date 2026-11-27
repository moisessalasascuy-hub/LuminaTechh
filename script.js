// --- SISTEMA DE NAVEGACIÓN SPA ---
function navigateTo(viewId) {
    const targetView = document.getElementById(viewId);
    if (!targetView || !targetView.classList.contains('view')) return;
    document.querySelectorAll('.view').forEach(view => {
        const isActive = view === targetView;
        view.classList.toggle('active', isActive);
        view.hidden = !isActive;
    });
    document.querySelectorAll('.nav-links a[aria-current]').forEach(link => link.removeAttribute('aria-current'));
    const activeLink = document.querySelector(`.nav-links a[href="#${viewId}"]`);
    if (activeLink) activeLink.setAttribute('aria-current', 'page');
    closeNavigation();
    registerEvent('navigation', { view: viewId });
    const heading = targetView.querySelector('h1, h2');
    if (heading) heading.focus();
    window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
}

const navigation = document.getElementById('primary-navigation');
const navigationToggle = document.querySelector('.nav-toggle');
const dropdownToggle = document.querySelector('.dropbtn');
const dropdownMenu = document.getElementById('service-menu');

let textScale = 100;
function setTextScale(change) {
    textScale = Math.max(80, Math.min(150, textScale + change));
    document.documentElement.style.fontSize = `${textScale}%`;
    const message = textScale === 100 ? 'Tamaño del texto restablecido.' : 'Tamaño del texto actualizado.';
    document.getElementById('page-status').textContent =
        window.LuminaI18n.translateText(message, document.documentElement.lang);
}

document.getElementById('text-smaller').addEventListener('click', () => setTextScale(-10));
document.getElementById('text-reset').addEventListener('click', () => {
    setTextScale(100 - textScale);
});
document.getElementById('text-larger').addEventListener('click', () => setTextScale(10));
document.getElementById('contrast-toggle').addEventListener('click', event => {
    const enabled = document.documentElement.classList.toggle('high-contrast');
    event.currentTarget.setAttribute('aria-pressed', String(enabled));
    const message = enabled ? 'Modo de alto contraste activado.' : 'Modo de alto contraste desactivado.';
    document.getElementById('page-status').textContent =
        window.LuminaI18n.translateText(message, document.documentElement.lang);
});

const speechToggle = document.getElementById('speech-toggle');
const speechStop = document.getElementById('speech-stop');
const pageStatus = document.getElementById('page-status');
let speechTimer;
const speechSupported = 'speechSynthesis' in window;
let speechEnabled = false;
let lastSpeechElement = null;
let speechSequence = 0;

if (!speechSupported) {
    speechToggle.disabled = true;
    pageStatus.textContent = window.LuminaI18n.translateText(
        'La lectura por voz no está disponible en este navegador.', document.documentElement.lang
    );
}

function getReadableText(element) {
    if (element.matches('input, select, textarea')) {
        return element.getAttribute('aria-label') ||
            [...(element.labels || [])].map(label => label.innerText).join(' ');
    }
    return element.getAttribute('aria-label') || element.innerText;
}

function queueSpeech(element) {
    if (!speechEnabled || !speechSupported) return;
    const text = getReadableText(element).trim().replace(/\s+/g, ' ');
    if (!text || element === lastSpeechElement) return;

    window.clearTimeout(speechTimer);
    speechTimer = window.setTimeout(() => {
        const sequence = ++speechSequence;
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = document.documentElement.lang;
        utterance.onstart = () => {
            if (sequence === speechSequence) speechStop.disabled = false;
        };
        utterance.onend = () => {
            if (sequence === speechSequence) speechStop.disabled = !speechEnabled;
        };
        utterance.onerror = () => {
            if (sequence === speechSequence) speechStop.disabled = !speechEnabled;
        };
        lastSpeechElement = element;
        speechStop.disabled = false;
        window.speechSynthesis.speak(utterance);
    }, 350);
}

function findReadableElement(target) {
    if (!(target instanceof Element)) return null;
    const element = target.closest('h1, h2, h3, p, li, a, button, label, input, select, textarea, strong, [role="img"]');
    if (!element || element.closest('.accessibility-tools, .skip-link, [aria-hidden="true"], [hidden]')) return null;
    return element.getClientRects().length ? element : null;
}

function stopCurrentSpeech() {
    window.clearTimeout(speechTimer);
    speechSequence++;
    if (speechSupported) window.speechSynthesis.cancel();
    lastSpeechElement = null;
    speechStop.disabled = !speechEnabled;
}

speechToggle.addEventListener('click', () => {
    speechEnabled = speechToggle.getAttribute('aria-pressed') !== 'true';
    speechToggle.setAttribute('aria-pressed', String(speechEnabled));
    stopCurrentSpeech();
    speechStop.disabled = !speechEnabled;
    const message = speechEnabled
        ? 'Lectura activada. Pasa el cursor, pulsa o enfoca un texto para oírlo.'
        : 'Lectura por voz desactivada.';
    pageStatus.textContent = window.LuminaI18n.translateText(message, document.documentElement.lang);
});

speechStop.addEventListener('click', stopCurrentSpeech);

document.addEventListener('pointerover', event => {
    const element = findReadableElement(event.target);
    if (element) queueSpeech(element);
});
document.addEventListener('pointerout', event => {
    const from = findReadableElement(event.target);
    const to = findReadableElement(event.relatedTarget);
    if (from && from !== to) stopCurrentSpeech();
});
document.addEventListener('click', event => {
    const element = findReadableElement(event.target);
    if (element && element.matches('h1, h2, h3, p, li, strong, [role="img"]')) queueSpeech(element);
});
document.addEventListener('change', event => {
    if (event.target.id === 'language-selector') stopCurrentSpeech();
});
document.addEventListener('focusin', event => {
    const element = findReadableElement(event.target);
    if (element) queueSpeech(element);
});
document.addEventListener('focusout', event => {
    const from = findReadableElement(event.target);
    const to = findReadableElement(event.relatedTarget);
    if (from && from !== to) stopCurrentSpeech();
});

function closeNavigation() {
    if (navigation) navigation.classList.remove('is-open');
    if (navigationToggle) {
        navigationToggle.setAttribute('aria-expanded', 'false');
        navigationToggle.textContent = 'Abrir menú';
    }
    if (dropdownMenu) dropdownMenu.hidden = true;
    if (dropdownToggle) dropdownToggle.setAttribute('aria-expanded', 'false');
}

navigationToggle.addEventListener('click', () => {
    const expanded = navigationToggle.getAttribute('aria-expanded') === 'true';
    navigationToggle.setAttribute('aria-expanded', String(!expanded));
    navigationToggle.textContent = expanded ? 'Abrir menú' : 'Cerrar menú';
    navigation.classList.toggle('is-open', !expanded);
});
dropdownToggle.addEventListener('click', () => {
    dropdownMenu.hidden = !dropdownMenu.hidden;
    dropdownToggle.setAttribute('aria-expanded', String(!dropdownMenu.hidden));
});
document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    if (modal.style.display === 'block') {
        closeModal();
        return;
    }
    if (dropdownMenu && !dropdownMenu.hidden && dropdownMenu.contains(document.activeElement)) {
        dropdownMenu.hidden = true;
        dropdownToggle.setAttribute('aria-expanded', 'false');
        dropdownToggle.focus();
        return;
    }
    if (navigationToggle.getAttribute('aria-expanded') === 'true') {
        closeNavigation();
        navigationToggle.focus();
    }
});

const apiBase = window.location.protocol === 'file:' ? 'http://localhost:3000' : '';

async function registerEvent(type, details = {}) {
    try {
        await fetch(`${apiBase}/api/events`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ type, details })
        });
    } catch (error) {
        console.warn('No se pudo registrar el evento:', error);
    }
}

async function sendApiRequest(endpoint, payload) {
    const response = await fetch(`${apiBase}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || 'No se pudo completar la operación');
    return data;
}

const products = {
    crm: { name: 'Lumina CRM', price: 29 },
    shield: { name: 'DataShield Pro', price: 49 },
    analytics: { name: 'Analytics Hub', price: 39 },
    web: { name: 'Desarrollo Web a Medida', price: 899 },
    ia: { name: 'Automatización con IA', price: 599 },
    seo: { name: 'Posicionamiento SEO', price: 249 },
    design: { name: 'Diseño UX/UI', price: 449 },
    cloud: { name: 'Migración a la nube', price: 699 },
    support: { name: 'Soporte Premium', price: 99 }
};

document.addEventListener('click', event => {
    if (!(event.target instanceof Element)) return;
    const addButton = event.target.closest('[data-add-to-cart]');
    if (addButton) {
        addToCart(addButton.dataset.addToCart);
        return;
    }
    const detailsButton = event.target.closest('[data-product-details]');
    if (detailsButton) openModal('productos', detailsButton.dataset.productDetails);
});

let cart = [];

function addToCart(productId) {
    if (!Object.prototype.hasOwnProperty.call(products, productId)) {
        console.error(`No se puede añadir un producto desconocido al carrito: ${productId}`);
        return;
    }
    cart.push(productId);
    registerEvent('cart_add', { productId });
    updateCartCount();
    document.getElementById('page-status').textContent =
        window.LuminaI18n.translateText('Producto añadido al carrito.', document.documentElement.lang);
    openCart();
}

function updateCartCount() {
    document.getElementById('cart-count').textContent = cart.length;
}

function getCartTotal() {
    return cart.reduce((total, productId) => total + products[productId].price, 0);
}

function openCart() {
    const items = cart.length
        ? `<ul class="cart-list">${cart.map((productId, index) => `<li class="cart-item"><span>${products[productId].name}</span><strong>${products[productId].price.toFixed(2).replace('.', ',')} €</strong><button type="button" onclick="removeFromCart(${index})"><span aria-hidden="true">×</span><span class="visually-hidden">Eliminar producto:</span> <span class="visually-hidden">${products[productId].name}</span></button></li>`).join('')}</ul>`
        : '<p class="empty-cart">Tu carrito está vacío. Añade un producto para continuar.</p>';
    const checkoutButton = cart.length ? '<button type="button" class="btn-primary checkout-button" onclick="showCheckout()">Pagar con tarjeta</button>' : '';

    modalBody.innerHTML = `<h2 id="modal-title">Tu carrito</h2>${items}<div class="cart-total"><span>Total mensual</span><strong>${getCartTotal().toFixed(2).replace('.', ',')} €</strong></div>${checkoutButton}`;
    openModalDialog();
}

function removeFromCart(index) {
    const productId = cart[index];
    cart.splice(index, 1);
    registerEvent('cart_remove', { productId });
    updateCartCount();
    openCart();
}

function showCheckout() {
    modalBody.innerHTML = `
        <h2 id="modal-title">Pago con tarjeta</h2>
        <p class="secure-note">Modo demostración. No se realizará ningún cargo real.</p>
        <div class="checkout-total">Total del pedido: <strong>${getCartTotal().toFixed(2).replace('.', ',')} € / mes</strong></div>
        <form class="payment-form" autocomplete="off" onsubmit="completePayment(event)">
            <label>Nombre del comprador<input name="buyerName" required type="text" autocomplete="off" maxlength="100" placeholder="Nombre y apellidos"></label>
            <label>Número de tarjeta<input name="cardNumber" required type="text" inputmode="numeric" autocomplete="off" maxlength="19" placeholder="1234 5678 9012 3456" oninput="formatCardNumber(this)"></label>
            <div class="payment-row"><label>Vencimiento<input name="cardExpiry" required type="text" inputmode="numeric" autocomplete="off" maxlength="5" placeholder="MM/AA"></label><label>CVV<input name="cardCvv" required type="password" inputmode="numeric" autocomplete="off" maxlength="3" placeholder="123"></label></div>
            <button class="btn-primary checkout-button" type="submit">Pagar</button>
        </form>`;
    modalBody.querySelector('input[name="buyerName"]').focus();
}

function formatCardNumber(input) {
    input.value = input.value.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim();
}

async function completePayment(event) {
    event.preventDefault();
    const paymentForm = new FormData(event.target);
    const items = cart.map(productId => ({
        productId,
        name: products[productId].name,
        unitPrice: products[productId].price
    }));
    const submitButton = event.target.querySelector('button[type="submit"]');
    submitButton.disabled = true;
    submitButton.textContent = 'Procesando pago...';
    try {
        const result = await sendApiRequest('/api/orders', {
            items,
            buyerName: paymentForm.get('buyerName')
        });
        cart = [];
        updateCartCount();
        modalBody.innerHTML = `<div class="payment-success"><div class="success-icon" aria-hidden="true">✓</div><h2 id="modal-title" tabindex="-1">Pago realizado</h2><p><span>Compra</span> #<span>${result.orderId}</span> <span>registrada.</span></p><p>Es una demostración; no se hizo ningún cargo.</p><button type="button" class="btn-primary" onclick="closeModal()">Continuar comprando</button></div>`;
        modalBody.querySelector('#modal-title').focus();
    } catch (error) {
        submitButton.disabled = false;
        submitButton.textContent = 'Pagar';
        const serverAddress = window.location.protocol === 'file:' ? 'http://localhost:3000' : window.location.origin;
        const language = document.documentElement.lang;
        const translate = phrase => window.LuminaI18n.translateText(phrase, language);
        alert(`${translate('No se pudo registrar el pedido.')} ${translate('Comprueba que LuminaTech esté abierto en')} ${serverAddress}. ${translate('Detalle:')} ${translate(error.message)}`);
    }
}

// --- BASE DE DATOS DE CONTENIDO PARA LOS MODALES ---
const modalData = {
    // Info de Productos
    'crm': {
        title: 'Lumina CRM',
        content: `
            <p>El CRM diseñado para empresas que odian los sistemas complejos.</p>
            <p><strong>Licencias desde:</strong> 29 € / usuario al mes.</p>
            <ul class="custom-list mt-2">
                <li>Gestión de embudos de ventas visuales.</li>
                <li>Automatización de emails comerciales.</li>
                <li>Integración directa con WhatsApp Business.</li>
            </ul>
        `
    },
    'shield': {
        title: 'DataShield Pro',
        content: `
            <p>La seguridad de tu empresa no es opcional. DataShield Pro cifra tus bases de datos y realiza respaldos automáticos cada hora.</p>
            <p>Recuperación ante desastres garantizada en menos de 15 minutos.</p>
        `
    },
    'analytics': {
        title: 'Analytics Hub',
        content: `
            <p>Toma decisiones basadas en datos reales, no en intuiciones. Conectamos todas tus fuentes de datos en un solo panel interactivo.</p>
        `
    },
    
    // Formulario de Contacto
    'general': {
        title: 'Hablemos de tu proyecto',
        content: `
            <p>Déjanos tus datos y un consultor técnico se pondrá en contacto contigo en menos de 24 horas.</p>
            <form onsubmit="submitContact(event)" style="display:flex; flex-direction:column; gap: 15px; margin-top:20px;">
                <label>Nombre de la empresa<input name="company" required type="text" placeholder="Nombre de la empresa" style="padding:10px; border-radius:5px; border:none;"></label>
                <label>Correo electrónico<input name="email" required type="email" autocomplete="email" placeholder="Correo electrónico" style="padding:10px; border-radius:5px; border:none;"></label>
                <label>¿En qué podemos ayudarte?<textarea name="message" required rows="4" placeholder="¿En qué podemos ayudarte?" style="padding:10px; border-radius:5px; border:none;"></textarea></label>
                <button type="submit" class="btn-primary">Enviar Mensaje</button>
            </form>
        `
    }
};

async function submitContact(event) {
    event.preventDefault();
    const form = event.target;
    const button = form.querySelector('button[type="submit"]');
    const formData = new FormData(form);
    button.disabled = true;
    button.textContent = 'Enviando...';
    try {
        await sendApiRequest('/api/contacts', {
            company: formData.get('company'),
            email: formData.get('email'),
            message: formData.get('message')
        });
        modalBody.innerHTML = '<div class="payment-success"><div class="success-icon" aria-hidden="true">✓</div><h2 id="modal-title" tabindex="-1">Mensaje registrado</h2><p>Un consultor técnico se pondrá en contacto contigo en menos de 24 horas.</p><button type="button" class="btn-primary" onclick="closeModal()">Cerrar</button></div>';
        modalBody.querySelector('#modal-title').focus();
    } catch (error) {
        button.disabled = false;
        button.textContent = 'Enviar Mensaje';
        alert(window.LuminaI18n.translateText(error.message, document.documentElement.lang));
    }
}

// --- GESTIÓN DE VENTANAS MODALES DINÁMICAS ---
const modal = document.getElementById('dynamicModal');
const modalBody = document.getElementById('modal-body');

function openModal(category, id) {
    const data = modalData[id];
    
    if (data) {
        const addButton = products[id]
            ? `<button type="button" class="btn-primary checkout-button" data-add-to-cart="${id}" aria-label="Añadir ${products[id].name} al carrito">Añadir al carrito</button>`
            : '';
        modalBody.innerHTML = `
            <h2 id="modal-title">${data.title}</h2>
            ${data.content}
            ${addButton}
        `;
        openModalDialog();
    }
}

let modalReturnFocus = null;
function openModalDialog() {
    if (modal.style.display !== 'block') modalReturnFocus = document.activeElement;
    modal.style.display = 'block';
    modal.setAttribute('aria-hidden', 'false');
    modal.querySelector('.modal-content').focus();
}

function closeModal() {
    modal.style.display = 'none';
    modal.setAttribute('aria-hidden', 'true');
    if (modalReturnFocus && typeof modalReturnFocus.focus === 'function') modalReturnFocus.focus();
}

// Cierra el modal al hacer clic en el fondo oscuro
window.onclick = function(event) {
    if (event.target == modal) {
        closeModal();
    }
}

modal.addEventListener('keydown', event => {
    if (event.key !== 'Tab') return;
    const focusable = [...modal.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])')]
        .filter(element => element.getClientRects().length > 0);
    if (!focusable.length) {
        event.preventDefault();
        modal.querySelector('.modal-content').focus();
        return;
    }
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (document.activeElement === modal.querySelector('.modal-content')) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
    } else if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
    }
});