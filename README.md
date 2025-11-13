# 🍽️ DinnerLock - Landing Page

Landing page moderna y atractiva para DinnerLock, la aplicación móvil que revoluciona las reservas de restaurantes en Tuluá, Valle del Cauca.

## 📋 Descripción

DinnerLock es una solución tecnológica innovadora que optimiza el proceso de reserva de mesas en restaurantes. La aplicación permite:

- **Para Clientes:**
  - Consultar disponibilidad en tiempo real
  - Realizar reservas de manera inmediata
  - Evitar tiempos de espera prolongados
  - Descubrir restaurantes cercanos

- **Para Restaurantes:**
  - Gestionar eficientemente su aforo
  - Mejorar la atención al cliente
  - Aumentar la rotación de mesas
  - Optimizar operaciones

## ✨ Características de la Landing Page

- ✅ Diseño moderno y responsivo
- ✅ Animaciones suaves y atractivas
- ✅ Paleta de colores con tonos verdes sutiles
- ✅ Sección de descarga de APK
- ✅ Sistema de navegación intuitivo
- ✅ Optimizado para dispositivos móviles y desktop
- ✅ Efectos parallax y animaciones al scroll
- ✅ Sistema de tabs interactivo
- ✅ Notificaciones elegantes

## 🎨 Secciones

1. **Hero Section**: Presentación impactante con mockup de la app
2. **Características**: 6 características principales de DinnerLock
3. **Beneficios**: Pestañas para clientes y restaurantes
4. **Cómo Funciona**: Proceso en 3 pasos simples
5. **Descarga**: Sección dedicada para descargar el APK
6. **Footer**: Información de contacto y enlaces útiles

## 🚀 Instalación y Uso

### Requisitos Previos

- Navegador web moderno (Chrome, Firefox, Safari, Edge)
- No requiere instalación de dependencias

### Pasos para Usar

1. **Clonar o descargar el repositorio**
   ```bash
   git clone https://github.com/SofiaToro018/Dinnerlock-page.git
   cd Dinnerlock-page
   ```

2. **Abrir el archivo HTML**
   - Opción 1: Doble clic en `index.html`
   - Opción 2: Usar un servidor local

3. **Usar un servidor local (recomendado)**
   
   Con Python:
   ```bash
   # Python 3
   python -m http.server 8000
   ```
   
   Con Node.js (usando http-server):
   ```bash
   npx http-server -p 8000
   ```
   
   Con VS Code:
   - Instalar extensión "Live Server"
   - Click derecho en `index.html` → "Open with Live Server"

4. **Visitar la página**
   - Abrir navegador en: `http://localhost:8000`

## 📁 Estructura del Proyecto

```
Dinnerlock-page/
│
├── index.html          # Estructura HTML principal
├── styles.css          # Estilos y animaciones
├── script.js           # Interactividad y efectos
└── README.md          # Este archivo
```

## 🎨 Paleta de Colores

La landing page utiliza tonos verdes sutiles y modernos:

- **Verde Principal**: `#4CAF50`
- **Verde Claro**: `#81C784`
- **Verde Oscuro**: `#388E3C`
- **Verde Acento**: `#66BB6A`
- **Fondo Claro**: `#F1F8F4`
- **Texto Oscuro**: `#1B5E20`

## 🔧 Personalización

### Cambiar la URL del APK

En `script.js`, busca la sección del botón de descarga:

```javascript
// Línea aproximada 122
downloadBtn.addEventListener('click', (e) => {
    // ...
    // Reemplaza esta línea con la URL real de tu APK:
    // window.location.href = 'https://tu-servidor.com/DinnerLock.apk';
});
```

### Modificar Colores

En `styles.css`, edita las variables CSS al inicio del archivo:

```css
:root {
    --primary-green: #4CAF50;
    --primary-light: #81C784;
    /* ... más variables ... */
}
```

### Cambiar Contenido

Edita directamente el archivo `index.html` para modificar:
- Textos y descripciones
- Estadísticas del hero
- Características y beneficios
- Información de contacto

## 📱 Responsividad

La landing page está optimizada para:
- 📱 Móviles (320px - 640px)
- 📱 Tablets (641px - 968px)
- 💻 Desktop (969px+)

## 🌟 Características Especiales

### Animaciones
- Fade-in progresivo de elementos
- Parallax suave en el hero
- Animación de contadores numéricos
- Efectos hover en tarjetas y botones
- Transiciones suaves entre secciones

### Interactividad
- Sistema de tabs para beneficios
- Smooth scroll en navegación
- Notificaciones elegantes
- Easter egg de confetti (mantén hover en el logo por 3 segundos)

### Optimizaciones
- Carga optimizada de fuentes
- Intersection Observer para animaciones eficientes
- CSS moderno con variables personalizables
- Código JavaScript limpio y comentado

## 🛠️ Tecnologías Utilizadas

- **HTML5**: Estructura semántica
- **CSS3**: Estilos modernos con Flexbox y Grid
- **JavaScript (Vanilla)**: Interactividad sin frameworks
- **Google Fonts**: Tipografía Poppins

## 📄 Próximos Pasos

Para hacer la landing page completamente funcional:

1. **Agregar el APK real**
   - Sube tu archivo APK a un servidor
   - Actualiza la URL en `script.js`

2. **Conectar formularios** (si agregas uno)
   - Integrar con backend o servicio de email
   - Añadir validación

3. **Optimización SEO**
   - Agregar meta tags apropiados
   - Crear sitemap.xml
   - Optimizar imágenes

4. **Analytics**
   - Integrar Google Analytics
   - Configurar eventos de seguimiento

5. **Imágenes reales**
   - Reemplazar placeholders con capturas de la app
   - Optimizar imágenes para web

## 🤝 Contribución

Si deseas contribuir a este proyecto:

1. Fork el repositorio
2. Crea una rama para tu feature (`git checkout -b feature/NuevaCaracteristica`)
3. Commit tus cambios (`git commit -m 'Agregar nueva característica'`)
4. Push a la rama (`git push origin feature/NuevaCaracteristica`)
5. Abre un Pull Request

## 📞 Contacto

- **Ubicación**: Tuluá, Valle del Cauca, Colombia
- **Email**: info@dinnerlock.com
- **Teléfono**: +57 300 123 4567

## 📝 Licencia

Este proyecto está bajo una licencia privada. Todos los derechos reservados © 2025 DinnerLock.

---

Hecho con 💚 para revolucionar las reservas de restaurantes en Tuluá.
