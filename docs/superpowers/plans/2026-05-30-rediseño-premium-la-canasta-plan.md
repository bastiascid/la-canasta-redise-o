# Rediseño Premium de La Canasta Plan de Implementación

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rediseñar visual y funcionalmente la landing page de La Canasta SpA para darle un aspecto premium, vibrante e interactivo, agregando rejilla de ventas relámpago y un panel de configuración en el administrador.

**Architecture:** Mantenimiento de la arquitectura de sitio estático actual (HTML, CSS y JS de forma local en el navegador), utilizando variables CSS modernas para el sistema de diseño, IntersectionObserver para animaciones de scroll y localStorage para persistir productos, clave de administrador y número de WhatsApp de pedidos.

**Tech Stack:** HTML5, CSS3 (con CSS Grid, HSL y transiciones), Vanilla JavaScript (ES6).

---

### Task 1: Sistema de Diseño CSS (styles.css)

**Files:**
- Modify: `styles.css`

- [ ] **Step 1: Definir las variables HSL de color y espaciados**
  
  Modificar el bloque `:root` en `styles.css` para establecer los nuevos colores de marca, tipografías y sombras premium:
  ```css
  :root {
      --color-primary: #059669;       /* Emerald Green */
      --color-primary-light: #10b981;
      --color-primary-glow: rgba(5, 150, 105, 0.15);
      --color-secondary: #ea580c;     /* Vibrant Orange */
      --color-secondary-light: #f97316;
      --color-secondary-glow: rgba(234, 88, 12, 0.2);
      --color-bg-light: #f8fafc;      /* Slate 50 */
      --color-bg-white: #ffffff;
      --color-text-main: #0f172a;     /* Slate 900 */
      --color-text-muted: #475569;    /* Slate 600 */
      --color-border: #e2e8f0;        /* Slate 200 */
      
      --font-heading: 'Outfit', sans-serif;
      --font-body: 'Inter', sans-serif;
      
      --shadow-sm: 0 1px 3px 0 rgba(0, 0, 0, 0.05);
      --shadow-md: 0 4px 6px -1px rgba(15, 23, 42, 0.08), 0 2px 4px -2px rgba(15, 23, 42, 0.08);
      --shadow-lg: 0 10px 25px -5px rgba(15, 23, 42, 0.1), 0 8px 10px -6px rgba(15, 23, 42, 0.1);
      --shadow-float: 0 20px 35px -5px rgba(5, 150, 105, 0.15);
      
      --transition-fast: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
      --transition-smooth: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
      --border-radius: 16px;
      --border-radius-pill: 50px;
  }
  ```

- [ ] **Step 2: Crear clases auxiliares para animaciones de entrada (AOS)**
  
  Agregar clases al final de `styles.css` para soportar las animaciones de aparición fluida:
  ```css
  .animate-fade-up {
      opacity: 0;
      transform: translateY(24px);
      transition: opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1), transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
  }
  .animate-fade-up.is-visible {
      opacity: 1;
      transform: translateY(0);
  }
  ```

- [ ] **Step 3: Agregar las micro-interacciones de botones y hover**
  
  Definir estilos interactivos de botones en `styles.css`:
  ```css
  .btn {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.85rem 1.75rem;
      border-radius: var(--border-radius-pill);
      font-weight: 600;
      font-family: var(--font-heading);
      cursor: pointer;
      border: none;
      transition: var(--transition-fast);
  }
  .btn:hover {
      transform: scale(1.04);
  }
  .btn:active {
      transform: scale(0.97);
  }
  .btn-primary {
      background-color: var(--color-primary);
      color: white;
      box-shadow: 0 4px 14px 0 rgba(5, 150, 105, 0.3);
  }
  .btn-primary:hover {
      background-color: var(--color-primary-light);
      box-shadow: 0 6px 20px 0 rgba(5, 150, 105, 0.4);
  }
  ```

- [ ] **Step 4: Commit**
  ```bash
  git add styles.css
  git commit -m "style: implement premium css design system and micro-interactions"
  ```

---

### Task 2: Rediseño del Encabezado, Hero y Botón de WhatsApp Flotante (index.html)

**Files:**
- Modify: `index.html`

- [ ] **Step 1: Navbar Translúcida**
  
  Actualizar la navegación en `index.html` para reflejar un efecto de cristal esmerilado:
  ```html
  <nav class="navbar glass">
      <div class="container nav-content">
          <div class="logo">
              <span class="logo-icon">🛒</span>
              <span class="logo-text">La Canasta</span>
          </div>
          ...
      </div>
  </nav>
  ```

- [ ] **Step 2: Estructura del Hero**
  
  Modificar el Hero para aplicar las variables del diseño del sistema, agregando la insignia de la Sexta Región y transiciones de animación:
  ```html
  <header id="inicio" class="hero animate-fade-up">
      <div class="container hero-content">
          <div class="hero-text">
              <span class="badge">Sexta Región • Despacho Diario</span>
              <h1>Alimentos por Mayor <span class="highlight">Directo a tu Local</span></h1>
              ...
          </div>
          ...
      </div>
  </header>
  ```

- [ ] **Step 3: Agregar Botón Flotante de WhatsApp Animado**
  
  Asegurarse de que el botón flotante tenga la clase para la animación de pulso y flotación:
  ```html
  <div class="whatsapp-float-container">
      <button class="whatsapp-float-btn pulse-glow" onclick="openWhatsApp('Hola La Canasta, me gustaría cotizar.')" aria-label="Chat en WhatsApp">
          <!-- SVG Icon -->
      </button>
  </div>
  ```

- [ ] **Step 4: CSS para Hero y WhatsApp Flotante**
  
  Agregar las reglas de animación en `styles.css` para el bounce flotante y el brillo pulsante del botón de WhatsApp:
  ```css
  @keyframes float-pulse {
      0% { transform: scale(1); box-shadow: 0 0 0 0 rgba(37, 211, 102, 0.6); }
      70% { transform: scale(1.05); box-shadow: 0 0 0 15px rgba(37, 211, 102, 0); }
      100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(37, 211, 102, 0); }
  }
  .pulse-glow {
      animation: float-pulse 2s infinite cubic-bezier(0.4, 0, 0.6, 1);
  }
  ```

- [ ] **Step 5: Commit**
  ```bash
  git add index.html styles.css
  git commit -m "feat: design premium navbar, hero and animated floating whatsapp button"
  ```

---

### Task 3: Lógica Dinámica de WhatsApp y Rejilla de Ofertas Relámpago (script.js)

**Files:**
- Modify: `script.js`

- [ ] **Step 1: Leer dinámicamente WhatsApp y Ajustes desde localStorage**
  
  Reemplazar el número fijo en `script.js` por una inicialización dinámica:
  ```javascript
  let whatsappNumber = '56912345678'; // Default
  const storedSettings = localStorage.getItem('laCanastaSettings');
  if (storedSettings) {
      const settings = JSON.parse(storedSettings);
      if (settings.whatsapp) {
          whatsappNumber = settings.whatsapp.replace(/\D/g, ''); // Limpiar no dígitos
      }
  }
  ```

- [ ] **Step 2: Renderizar Ofertas Relámpago con Barra de Stock de Urgencia**
  
  Modificar el bucle de renderizado en `script.js` para generar el nuevo layout de ofertas con porcentajes e indicador de urgencia de stock:
  ```javascript
  offers.forEach(offer => {
      const discount = Math.round(((offer.normalPrice - offer.promoPrice) / offer.normalPrice) * 100);
      const stock = offer.stock ? parseInt(offer.stock, 10) : 5; // Por defecto 5 si no se especifica
      const stockPercentage = Math.min(100, Math.max(0, (stock / 15) * 100)); // Limitar a max 15 como total
      
      const card = document.createElement('div');
      card.className = 'offer-card animate-fade-up';
      card.innerHTML = `
          <div class="offer-badge">${discount}% DCTO.</div>
          <div class="offer-img-wrapper">
              <img src="${offer.image}" alt="${offer.name}" onerror="this.src='https://placehold.co/400x300/f8fafc/059669?text=Oferta'" loading="lazy">
          </div>
          <div class="offer-details">
              <span class="offer-category-badge">${offer.category || 'Abarrotes'}</span>
              <h3 class="offer-name">${offer.name}</h3>
              <p class="offer-desc">${offer.description}</p>
              <div class="offer-stock-urgency">
                  <div class="offer-stock-text">¡Solo quedan ${stock} unidades!</div>
                  <div class="offer-stock-bar">
                      <div class="offer-stock-progress" style="width: ${stockPercentage}%;"></div>
                  </div>
              </div>
              <div class="offer-pricing">
                  <span class="offer-price-normal">${formatCurrency(offer.normalPrice)}</span>
                  <span class="offer-price-promo">${formatCurrency(offer.promoPrice)}</span>
              </div>
              <button class="btn-order-offer" onclick="orderOffer('${offer.name.replace(/'/g, "\\'")}', ${offer.promoPrice})">
                  Pedir Oferta por WhatsApp
              </button>
          </div>
      `;
      offersGrid.appendChild(card);
  });
  ```

- [ ] **Step 3: Agregar IntersectionObserver para Animaciones Scroll (AOS)**
  
  Implementar el observador al final de `script.js`:
  ```javascript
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
  ```

- [ ] **Step 4: Commit**
  ```bash
  git add script.js
  git commit -m "feat: implement dynamic whatsapp settings, flash sales grid layout, and scroll animations"
  ```

---

### Task 4: CSS de Tarjetas de Ofertas Relámpago y Estilos de Formulario (styles.css)

**Files:**
- Modify: `styles.css`

- [ ] **Step 1: Estilizar la Rejilla de Ofertas y Tarjetas**
  
  Agregar los estilos CSS en `styles.css` para las tarjetas de venta relámpago y el indicador de stock:
  ```css
  .offers-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(290px, 1fr));
      gap: 2.5rem;
  }
  .offer-card {
      background: var(--color-bg-white);
      border-radius: var(--border-radius);
      box-shadow: var(--shadow-md);
      overflow: hidden;
      position: relative;
      border: 1px solid var(--color-border);
      transition: var(--transition-smooth);
  }
  .offer-card:hover {
      transform: translateY(-8px);
      box-shadow: var(--shadow-lg);
      border-color: var(--color-primary-light);
  }
  .offer-stock-urgency {
      margin: 1rem 0;
  }
  .offer-stock-text {
      font-size: 0.85rem;
      font-weight: 700;
      color: #ef4444; /* Alert Red */
      margin-bottom: 4px;
  }
  .offer-stock-bar {
      height: 6px;
      background-color: #fee2e2;
      border-radius: 10px;
      overflow: hidden;
  }
  .offer-stock-progress {
      height: 100%;
      background: linear-gradient(90deg, #ef4444, #f97316);
      border-radius: 10px;
  }
  ```

- [ ] **Step 2: Estilizar el Formulario y Éxito de Contacto**
  
  Asegurarse de que el formulario tenga campos redondeados de `8px` y bordes interactivos:
  ```css
  .form-group input:focus, .form-group textarea:focus {
      border-color: var(--color-primary);
      box-shadow: 0 0 0 4px var(--color-primary-glow);
  }
  ```

- [ ] **Step 3: Commit**
  ```bash
  git add styles.css
  git commit -m "style: design css for flash sales cards, stock progress bar, and active forms"
  ```

---

### Task 5: Rediseño y Sección de Ajustes Generales en Admin (admin.html)

**Files:**
- Modify: `admin.html`

- [ ] **Step 1: Rediseñar la Tarjeta de Login**
  
  Modificar el contenedor `#adminAuth` para aplicar el diseño de cristal esmerilado:
  ```html
  <div id="adminAuth" class="admin-auth-container">
      <div class="auth-card glass animate-fade-up is-visible">
          <!-- Content -->
      </div>
  </div>
  ```

- [ ] **Step 2: Agregar Selector de Categorías y Campo de Stock en el Formulario**
  
  Modificar el formulario `#offerForm` en `admin.html` para incluir los inputs adicionales:
  ```html
  <div class="form-group" style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
      <div>
          <label for="offerCategory">Categoría</label>
          <select id="offerCategory">
              <option value="Lácteos">Lácteos</option>
              <option value="Abarrotes">Abarrotes</option>
              <option value="Aceites">Aceites</option>
              <option value="Otros">Otros</option>
          </select>
      </div>
      <div>
          <label for="offerStock">Stock Disponible (Urgencia)</label>
          <input type="number" id="offerStock" value="5" min="1" max="15">
      </div>
  </div>
  ```

- [ ] **Step 3: Agregar Tarjeta de Ajustes Generales**
  
  Agregar la sección de configuración debajo del formulario en `admin.html`:
  ```html
  <div class="admin-card animate-fade-up" style="margin-top: 2rem;">
      <h2 style="color: var(--color-primary); font-size: 1.5rem; margin-bottom: 1rem;">Configuración General</h2>
      <form id="settingsForm" class="contact-form">
          <div class="form-group">
              <label for="settingsWhatsApp">Número de WhatsApp Comercial</label>
              <input type="text" id="settingsWhatsApp" placeholder="Ej: +56 9 1234 5678" required>
          </div>
          <div class="form-group">
              <label for="settingsNewPass">Nueva Clave de Administrador</label>
              <input type="password" id="settingsNewPass" placeholder="Dejar vacío para no cambiar">
          </div>
          <button type="submit" class="btn btn-primary" style="width: 100%; justify-content: center; background-color: var(--color-secondary);">
              Guardar Configuración
          </button>
      </form>
  </div>
  ```

- [ ] **Step 4: Commit**
  ```bash
  git add admin.html
  git commit -m "feat: design settings section and add category and stock inputs to admin layout"
  ```

---

### Task 6: Lógica CRUD y Panel de Ajustes (admin.js)

**Files:**
- Modify: `admin.js`

- [ ] **Step 1: Leer y Guardar Ajustes en localStorage (Configuración)**
  
  Modificar la lógica de login y carga en `admin.js` para usar la configuración de `laCanastaSettings`:
  ```javascript
  const DEFAULT_SETTINGS = { whatsapp: '+56 9 1234 5678', passcode: 'admin123' };
  
  function getSettings() {
      const stored = localStorage.getItem('laCanastaSettings');
      return stored ? JSON.parse(stored) : DEFAULT_SETTINGS;
  }
  
  function saveSettings(settings) {
      localStorage.setItem('laCanastaSettings', JSON.stringify(settings));
  }
  ```

- [ ] **Step 2: Modificar Login para usar clave de los Ajustes**
  
  Cambiar la verificación en el login de `admin.js`:
  ```javascript
  loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const settings = getSettings();
      if (passcodeVal.value === settings.passcode) {
          sessionStorage.setItem('laCanastaAdminLoggedIn', 'true');
          loginError.style.display = 'none';
          passcodeVal.value = '';
          checkLogin();
      } else {
          loginError.style.display = 'block';
          passcodeVal.focus();
      }
  });
  ```

- [ ] **Step 3: Agregar Lógica del Formulario de Ajustes**
  
  Agregar la validación y guardado de ajustes en `admin.js`:
  ```javascript
  const settingsForm = document.getElementById('settingsForm');
  const settingsWhatsApp = document.getElementById('settingsWhatsApp');
  const settingsNewPass = document.getElementById('settingsNewPass');
  
  function loadSettingsForm() {
      const settings = getSettings();
      if (settingsWhatsApp) settingsWhatsApp.value = settings.whatsapp;
      if (settingsNewPass) settingsNewPass.value = '';
  }
  
  if (settingsForm) {
      settingsForm.addEventListener('submit', (e) => {
          e.preventDefault();
          const settings = getSettings();
          settings.whatsapp = settingsWhatsApp.value.trim();
          
          if (settingsNewPass.value.trim() !== '') {
              settings.passcode = settingsNewPass.value.trim();
          }
          
          saveSettings(settings);
          alert('Configuración guardada correctamente.');
          loadSettingsForm();
      });
  }
  ```

- [ ] **Step 4: Modificar el CRUD de Ofertas para almacenar Stock y Categoría**
  
  Actualizar las funciones de guardado y edición de ofertas en `admin.js` para manejar `stock` y `category`:
  ```javascript
  // Al guardar o insertar:
  const category = document.getElementById('offerCategory').value;
  const stock = parseInt(document.getElementById('offerStock').value, 10) || 5;
  
  // Incluirlos en el objeto de oferta:
  const newOffer = {
      id: Date.now().toString(),
      name,
      description: desc,
      normalPrice: normal,
      promoPrice: promo,
      image,
      category,
      stock
  };
  ```

- [ ] **Step 5: Commit**
  ```bash
  git add admin.js
  git commit -m "feat: complete settings logic, passcode configuration, and custom stock/category crud in admin"
  ```
