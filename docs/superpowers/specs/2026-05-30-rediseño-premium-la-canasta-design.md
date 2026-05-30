# Especificación de Diseño: Rediseño Premium de La Canasta

Planes de mejora estética y funcional para la plataforma web de distribución de alimentos **La Canasta SpA**, aplicando la metodología Superpowers y enfocado en una experiencia interactiva, vibrante y optimizada para dispositivos móviles.

---

## 1. Contexto y Objetivos

El objetivo principal de este proyecto es transformar la landing page actual de "La Canasta" en una versión premium con alta conversión comercial y excelente aspecto visual, adaptado a los colores de marca (verde y naranja) y orientado a almacenes y negocios de barrio de la Sexta Región.

### Metas de Diseño:
*   **Estilo Vibrante e Interactivo**: Estética alegre, moderna y profesional con micro-animaciones dinámicas y formas redondeadas (`16px`/`50px`).
*   **Cuadrícula de Ofertas Relámpago (Flash Sales)**: Sección de productos interactiva con insignias de ahorro, barras de stock de urgencia y llamadas directas a WhatsApp.
*   **Ajustes de Configuración en Admin**: Nueva sección en el panel administrativo para modificar dinámicamente el número de WhatsApp y la clave de acceso del administrador desde la base de datos local (`localStorage`).

---

## 2. Cambios Propuestos

### 2.1. Hojas de Estilo y Visuales

#### [MODIFY] [styles.css](file:///C:/Users/Cristian/.gemini/antigravity/scratch/la-canasta/styles.css)
*   **Sistema de Variables CSS (HSL)**:
    *   `--color-primary`: `#059669` (Esmeralda Vibrante)
    *   `--color-secondary`: `#ea580c` (Naranja Enérgico)
    *   `--color-bg-light`: `#f8fafc` (Gris Azulado Claro)
    *   `--color-bg-white`: `#ffffff`
    *   `--color-text-main`: `#0f172a` (Slate 900)
    *   `--color-text-muted`: `#475569` (Slate 600)
*   **Tipografía**:
    *   Títulos: `Outfit`, sans-serif (bordes redondeados, aspecto premium).
    *   Cuerpo: `Inter`, sans-serif (alta legibilidad).
*   **Micro-animaciones**:
    *   *Botones*: Efectos `scale(1.04)` al pasar el cursor y `scale(0.97)` al presionar.
    *   *Tarjetas*: Elevación sutil (`translateY(-8px)`) con sombra expandida y brillo en hover.
    *   *Floating WhatsApp*: Animación de rebote flotante continua y un halo verde pulsante (*pulse glow effect*).
    *   *AOS (Animate on Scroll)*: Clases CSS transicionales (`.fade-up`, `.is-visible`) para animar la carga del contenido.

### 2.2. Landing Page del Cliente

#### [MODIFY] [index.html](file:///C:/Users/Cristian/.gemini/antigravity/scratch/la-canasta/index.html)
*   **Navegación**: Navbar translúcida con desenfoque de fondo (*backdrop-filter*).
*   **Hero**: Textos optimizados, insignias y un diseño asimétrico limpio con la imagen del logo destacada con sombras animadas.
*   **Sección Ofertas**: Reestructurar el contenedor de ofertas para soportar la cuadrícula dinámica de "Ofertas Relámpago".
*   **Formulario**: Ajuste en los estados de validación y rediseño de la tarjeta `#formSuccess` incluyendo el botón de reenvío por WhatsApp.

#### [MODIFY] [script.js](file:///C:/Users/Cristian/.gemini/antigravity/scratch/la-canasta/script.js)
*   **Carga de Configuración**: Leer dinámicamente el número de WhatsApp comercial desde `localStorage` (clave `laCanastaSettings`). Si no existe, usar el valor predeterminado actual (`56912345678`).
*   **Renderizado de Ofertas Relámpago**:
    *   Porcentaje de descuento autocalculado y formateado de forma llamativa.
    *   Inclusión de un indicador de stock de urgencia (porcentaje o barra de progreso animada).
    *   Asociación del evento del botón al WhatsApp configurado.
*   **Animación al scroll**: Implementar un observador ligero (`IntersectionObserver`) en vanilla JS para activar las animaciones de scroll.

### 2.3. Panel de Administración

#### [MODIFY] [admin.html](file:///C:/Users/Cristian/.gemini/antigravity/scratch/la-canasta/admin.html)
*   **Login**: Tarjeta con aspecto de cristal esmerilado (*glassmorphic card*).
*   **CRUD Form**: Añadir campo para "Stock disponible" (numérico, opcional) y "Categoría" (selector: Lácteos, Abarrotes, Aceites, Otros).
*   **Sección Ajustes**: Tarjeta de ajustes generales al final con campos para:
    *   Modificar WhatsApp comercial de destino de los pedidos.
    *   Modificar clave de acceso (passcode) con confirmación.
    *   Restablecer valores de fábrica.

#### [MODIFY] [admin.js](file:///C:/Users/Cristian/.gemini/antigravity/scratch/la-canasta/admin.js)
*   **Validación de Login**: Leer clave del administrador de `laCanastaSettings` (por defecto `admin123`).
*   **Gestión de Ofertas**: Guardar y editar el campo `stock` y `category` dentro de cada objeto de oferta en `laCanastaOffers`.
*   **Guardar Ajustes**: Manejar el guardado en `localStorage` (clave `laCanastaSettings`) con validaciones y alertas estéticas.

---

## 3. Plan de Verificación

### Pruebas Manuales
1.  **Estilo y Responsividad**: Cargar la landing page en tamaño móvil (usando herramientas de desarrollador) y verificar que la cuadrícula se adapte correctamente y el botón flotante no tape elementos importantes.
2.  **Verificación de WhatsApp**:
    *   Hacer clic en "Pedir Oferta" y comprobar que redirige a `https://wa.me/<numero_configurado>` con el mensaje correcto.
    *   Cambiar el número de WhatsApp en la configuración de administración, volver a la landing page y verificar que el nuevo enlace apunte al número actualizado.
3.  **Animaciones de Scroll**: Verificar que las secciones de ofertas, nosotros y beneficios aparezcan con transiciones fluidas de desvanecimiento al bajar por la página.
4.  **Panel de Administración**:
    *   Crear una oferta agregando stock y categoría, comprobar que se añade a la tabla y que se muestra correctamente en el catálogo del cliente con su barra de stock correspondiente.
    *   Cambiar la clave del administrador y comprobar que el acceso se bloquea con la antigua clave y se concede con la nueva.
