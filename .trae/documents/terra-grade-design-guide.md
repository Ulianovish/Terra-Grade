# Guía de Diseño Visual - Sitio Web Terra Grade LLC

## 1. Identidad Visual

### 1.1 Paleta de Colores

#### Colores Primarios

* **Verde Tierra**: `#3A5A40` - Representa la conexión con la naturaleza y el paisajismo

* **Marrón Tierra**: `#6B4C35` - Evoca la tierra y el trabajo de nivelación

* **Gris Piedra**: `#5E6472` - Representa solidez y profesionalismo

#### Colores Secundarios

* **Azul Confianza**: `#1D3557` - Transmite confiabilidad y profesionalismo

* **Verde Claro**: `#588157` - Para acentos y elementos interactivos

* **Beige Arena**: `#E6CCB2` - Para fondos y elementos sutiles

#### Colores Neutros

* **Blanco**: `#FFFFFF` - Para fondos y texto sobre colores oscuros

* **Negro Suave**: `#333333` - Para texto principal

* **Gris Claro**: `#F5F5F5` - Para fondos alternos

### 1.2 Tipografía

#### Fuente Principal

* **Familia**: Inter (Sans-serif)

* **Uso**: Textos principales, párrafos, navegación

* **Pesos**: Regular (400), Medium (500), Semi-Bold (600)

```css
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
```

#### Fuente de Títulos

* **Familia**: Montserrat (Sans-serif)

* **Uso**: Títulos, encabezados, elementos destacados

* **Pesos**: Semi-Bold (600), Bold (700)

```css
@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@600;700&display=swap');
```

#### Tamaños de Fuente

* **Texto base**: 16px (1rem)

* **Texto pequeño**: 14px (0.875rem)

* **Títulos H1**: 40px en desktop, 32px en móvil

* **Títulos H2**: 32px en desktop, 24px en móvil

* **Títulos H3**: 24px en desktop, 20px en móvil

* **Títulos H4**: 20px en desktop, 18px en móvil

### 1.3 Iconografía

* **Estilo**: Outline moderno con relleno opcional

* **Tamaño base**: 24px

* **Biblioteca recomendada**: Phosphor Icons o Heroicons

* **Categorías principales**: Construcción, paisajismo, herramientas, comunicación

### 1.4 Imágenes y Fotografía

* **Estilo fotográfico**: Imágenes de alta calidad de proyectos terminados

* **Tratamiento**: Consistencia en saturación y contraste

* **Categorías**: Antes/después, proyectos en proceso, resultados finales

* **Relación de aspecto**: 16:9 para banners, 4:3 o 1:1 para galerías

## 2. Componentes de UI

### 2.1 Botones

#### Botón Primario

```css
.btn-primary {
  background-color: #3A5A40;
  color: white;
  padding: 12px 24px;
  border-radius: 6px;
  font-weight: 600;
  transition: background-color 0.3s ease;
}

.btn-primary:hover {
  background-color: #2D4A30;
}
```

#### Botón Secundario

```css
.btn-secondary {
  background-color: transparent;
  color: #3A5A40;
  padding: 12px 24px;
  border: 2px solid #3A5A40;
  border-radius: 6px;
  font-weight: 600;
  transition: all 0.3s ease;
}

.btn-secondary:hover {
  background-color: #3A5A40;
  color: white;
}
```

#### Botón CTA (Call to Action)

```css
.btn-cta {
  background-color: #1D3557;
  color: white;
  padding: 14px 28px;
  border-radius: 6px;
  font-weight: 700;
  transition: transform 0.3s ease, background-color 0.3s ease;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.btn-cta:hover {
  background-color: #152A45;
  transform: translateY(-2px);
  box-shadow: 0 6px 8px rgba(0, 0, 0, 0.15);
}
```

### 2.2 Tarjetas

#### Tarjeta de Servicio

```css
.service-card {
  background-color: white;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.service-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 15px rgba(0, 0, 0, 0.1);
}

.service-card__image {
  height: 200px;
  object-fit: cover;
  width: 100%;
}

.service-card__content {
  padding: 20px;
}

.service-card__title {
  color: #333333;
  font-family: 'Montserrat', sans-serif;
  font-weight: 600;
  font-size: 20px;
  margin-bottom: 10px;
}

.service-card__description {
  color: #666666;
  margin-bottom: 15px;
}
```

#### Tarjeta de Proyecto

```css
.project-card {
  position: relative;
  border-radius: 8px;
  overflow: hidden;
  height: 300px;
}

.project-card__image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.project-card:hover .project-card__image {
  transform: scale(1.05);
}

.project-card__overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background: linear-gradient(to top, rgba(0,0,0,0.8), transparent);
  padding: 20px;
  color: white;
  transition: opacity 0.3s ease;
}

.project-card__title {
  font-family: 'Montserrat', sans-serif;
  font-weight: 600;
  font-size: 18px;
  margin-bottom: 5px;
}

.project-card__category {
  font-size: 14px;
  opacity: 0.8;
}
```

### 2.3 Formularios

#### Campos de Entrada

```css
.form-input {
  width: 100%;
  padding: 12px 16px;
  border: 1px solid #E0E0E0;
  border-radius: 6px;
  font-family: 'Inter', sans-serif;
  font-size: 16px;
  transition: border-color 0.3s ease, box-shadow 0.3s ease;
}

.form-input:focus {
  border-color: #3A5A40;
  box-shadow: 0 0 0 3px rgba(58, 90, 64, 0.2);
  outline: none;
}

.form-label {
  display: block;
  margin-bottom: 8px;
  font-weight: 500;
  color: #333333;
}

.form-group {
  margin-bottom: 20px;
}
```

#### Selector

```css
.form-select {
  width: 100%;
  padding: 12px 16px;
  border: 1px solid #E0E0E0;
  border-radius: 6px;
  font-family: 'Inter', sans-serif;
  font-size: 16px;
  appearance: none;
  background-image: url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%23333' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 16px center;
  background-size: 16px;
}

.form-select:focus {
  border-color: #3A5A40;
  box-shadow: 0 0 0 3px rgba(58, 90, 64, 0.2);
  outline: none;
}
```

## 3. Layouts

### 3.1 Header/Navegación

```html
<header class="site-header">
  <div class="container">
    <div class="site-header__inner">
      <a href="/" class="site-logo">
        <img src="/images/terra-grade-logo.svg" alt="Terra Grade LLC" width="180" height="60">
      </a>
      <nav class="site-nav">
        <ul class="site-nav__list">
          <li class="site-nav__item"><a href="/" class="site-nav__link">Inicio</a></li>
          <li class="site-nav__item"><a href="/about" class="site-nav__link">Acerca de</a></li>
          <li class="site-nav__item"><a href="/services" class="site-nav__link">Servicios</a></li>
          <li class="site-nav__item"><a href="/portfolio" class="site-nav__link">Portafolio</a></li>
          <li class="site-nav__item"><a href="/contact" class="site-nav__link site-nav__link--cta">Contacto</a></li>
        </ul>
      </nav>
      <button class="mobile-menu-toggle" aria-label="Menú">
        <span></span>
        <span></span>
        <span></span>
      </button>
    </div>
  </div>
</header>
```

### 3.2 Hero Section

```html
<section class="hero">
  <div class="hero__image-container">
    <img src="/images/hero-image.jpg" alt="Terra Grade LLC - Servicios de Nivelación y Paisajismo" class="hero__image">
    <div class="hero__overlay"></div>
  </div>
  <div class="container">
    <div class="hero__content">
      <h1 class="hero__title">Transformamos Terrenos en Espacios Extraordinarios</h1>
      <p class="hero__subtitle">Especialistas en nivelación, preparación de sitios y servicios de paisajismo hardscape en Florida</p>
      <div class="hero__buttons">
        <a href="/services" class="btn-primary">Nuestros Servicios</a>
        <a href="/contact" class="btn-cta">Solicitar Cotización</a>
      </div>
    </div>
  </div>
</section>
```

### 3.3 Sección de Servicios

```html
<section class="services-section">
  <div class="container">
    <div class="section-header">
      <h2 class="section-title">Nuestros Servicios</h2>
      <p class="section-subtitle">Soluciones completas para transformar su propiedad</p>
    </div>
    <div class="services-grid">
      <div class="service-card">
        <img src="/images/grading-service.jpg" alt="Nivelación de Terrenos" class="service-card__image">
        <div class="service-card__content">
          <h3 class="service-card__title">Nivelación de Terrenos</h3>
          <p class="service-card__description">Preparamos su terreno con precisión para cualquier proyecto de construcción.</p>
          <a href="/services#grading" class="btn-secondary btn-sm">Más Información</a>
        </div>
      </div>
      <!-- Repetir para otros servicios -->
    </div>
  </div>
</section>
```

### 3.4 Galería de Proyectos

```html
<section class="projects-section">
  <div class="container">
    <div class="section-header">
      <h2 class="section-title">Proyectos Destacados</h2>
      <p class="section-subtitle">Explore nuestro trabajo y descubra la calidad que nos distingue</p>
    </div>
    <div class="projects-filter">
      <button class="filter-btn active" data-filter="all">Todos</button>
      <button class="filter-btn" data-filter="grading">Nivelación</button>
      <button class="filter-btn" data-filter="hardscape">Hardscape</button>
      <button class="filter-btn" data-filter="pavers">Pavimentación</button>
    </div>
    <div class="projects-grid">
      <div class="project-card" data-category="hardscape">
        <img src="/images/project1.jpg" alt="Proyecto de Patio" class="project-card__image">
        <div class="project-card__overlay">
          <h3 class="project-card__title">Patio Residencial</h3>
          <p class="project-card__category">Hardscape / Pavers</p>
        </div>
      </div>
      <!-- Repetir para otros proyectos -->
    </div>
    <div class="text-center mt-5">
      <a href="/portfolio" class="btn-primary">Ver Todos los Proyectos</a>
    </div>
  </div>
</section>
```

## 4. Responsive Design

### 4.1 Breakpoints

```css
/* Mobile First Approach */

/* Small devices (landscape phones) */
@media (min-width: 576px) { ... }

/* Medium devices (tablets) */
@media (min-width: 768px) { ... }

/* Large devices (desktops) */
@media (min-width: 992px) { ... }

/* Extra large devices */
@media (min-width: 1200px) { ... }
```

### 4.2 Navegación Móvil

```css
@media (max-width: 991px) {
  .site-nav {
    position: fixed;
    top: 0;
    right: -300px;
    width: 300px;
    height: 100vh;
    background-color: white;
    z-index: 1000;
    transition: right 0.3s ease;
    box-shadow: -5px 0 15px rgba(0, 0, 0, 0.1);
    padding: 80px 30px 30px;
  }
  
  .site-nav.active {
    right: 0;
  }
  
  .site-nav__list {
    flex-direction: column;
  }
  
  .site-nav__item {
    margin: 0 0 20px 0;
  }
  
  .mobile-menu-toggle {
    display: block;
  }
}
```

### 4.3 Grid Responsivo

```css
.services-grid,
.projects-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 30px;
}

@media (min-width: 576px) {
  .services-grid,
  .projects-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 992px) {
  .services-grid,
  .projects-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}
```

## 5. Animaciones y Transiciones

### 5.1 Animaciones de Entrada

```css
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes slideUp {
  from { transform: translateY(30px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
}

.animate-fade-in {
  animation: fadeIn 0.8s ease forwards;
}

.animate-slide-up {
  animation: slideUp 0.8s ease forwards;
}
```

### 5.2 Transiciones de Hover

```css
.transition-standard {
  transition: all 0.3s ease;
}

.hover-lift {
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.hover-lift:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
}
```

## 6. Accesibilidad

### 6.1 Contraste de Colores

* Asegurar que todos los textos tengan un contraste mínimo de 4.5:1 con su fondo

* Texto principal: Negro suave (#333333) sobre fondo blanco o claro

* Texto en elementos oscuros: Blanco (#FFFFFF) sobre fondos de color

### 6.2 Tamaños de Fuente

* Texto base mínimo: 16px

* Evitar texto más pequeño que 14px

* Asegurar que todos los textos sean escalables

### 6.3 Enfoque y Navegación

```css
:focus {
  outline: 3px solid #3A5A40;
  outline-offset: 2px;
}

.skip-link {
  position: absolute;
  top: -40px;
  left: 0;
  background: #3A5A40;
  color: white;
  padding: 8px;
  z-index: 100;
  transition: top 0.3s ease;
}

.skip-link:focus {
  top: 0;
}
```

## 7. Ejemplos de Implementación

### 7.1 Página de Inicio

!\[Ejemplo de Página de Inicio]\(https\://via.placeholder.com/800x600/f5f5f5/333333?text=Ejemplo+Página+de+Inicio null)

### 7.2 Página de Servicios

!\[Ejemplo de Página de Servicios]\(https\://via.placeholder.com/800x600/f5f5f5/333333?text=Ejemplo+Página+de+Servicios null)

### 7.3 Página de Portafolio

!\[Ejemplo de Página de Portafolio]\(https\://via.placeholder.com/800x600/f5f5f5/333333?text=Ejemplo+Página+de+Portafolio null)

### 7.4 Página de Contacto

!\[Ejemplo de Página de Contacto]\(https\://via.placeholder.com/800x600/f5f5f5/333333?text=Ejemplo+Página+de+Contacto null)

## 8. Recursos y Assets

### 8.1 Iconos Recomendados

* [Phosphor Icons](https://phosphoricons.com/)

* [Heroicons](https://heroicons.com/)

* [Font Awesome](https://fontawesome.com/)

### 8.2 Bibliotecas de Imágenes

* [Unsplash](https://unsplash.com/) - Para imágenes complementarias

* Fotos de proyectos reales de Terra Grade LLC

### 8.3 Plugins y Herramientas

* [Lightbox.js](https://lokeshdhakar.com/projects/lightbox2/) - Para galería de imágenes

* [AOS - Animate On Scroll](https://michalsnik.github.io/aos/) - Para animaciones de scroll

* [Swiper](https://swiperjs.com/) - Para carruseles y sliders

