# Contexto del Proyecto: Reconstrucción de Interfaz de Airbnb

## Visión General
El objetivo de este proyecto es construir un prototipo funcional del frontend de Airbnb. Como desarrollador frontend junior, esta iniciativa servirá para entender y validar la arquitectura de componentes necesaria antes de desarrollar un sistema de diseño propio para el estudio.

## El Usuario
El usuario final es un viajero que busca alquilar un espacio para sus vacaciones o viajes de trabajo. Su objetivo principal es navegar fácilmente por el catálogo de propiedades, identificar opciones a través de filtros visuales y visualizar de manera clara todos los detalles, precio y disponibilidad de una propiedad específica para tomar la decisión de reservar.

## Páginas y Componentes Principales

### 1. Página de Inicio (Home - `/`)
Punto de entrada de la aplicación.
- **Navbar**: Barra superior con el logo, barra de búsqueda interactiva (estado en tiempo real) y menú de perfil.
- **CategoryFilters**: Fila horizontal de iconos con etiquetas (Playa, Mansiones, etc.) que permite cambiar la categoría activa.
- **ListingGrid**: Cuadrícula responsiva que alberga las tarjetas de los alojamientos.
- **ListingCard**: Tarjeta de cada propiedad mostrando foto, título, precio por noche y valoración.
- **Loader**: Estado de carga inicial simulado para representar la obtención de datos.

### 2. Página de Catálogo (Resultados - `/catalog`)
Vista que muestra el listado de resultados tras una búsqueda o selección de categoría.
- **ResultsHeader**: Encabezado que indica la cantidad de propiedades y un selector para ordenar por precio (Ascendente/Descendente).
- **ListingGrid & ListingCard**: Reutilizados de la página de inicio.
- **MapArea**: Área reservada para mostrar la ubicación de las propiedades en un mapa interactivo (o placeholder inicialmente).

### 3. Página de Detalle de Habitación (`/rooms/[id]`)
Vista dedicada a una propiedad individual.
- **ImageGallery**: Carrusel de imágenes de la propiedad con navegación (Anterior/Siguiente).
- **ListingHeader**: Título de la propiedad, calificación y ubicación resumida.
- **HostInfo**: Sección con los detalles del anfitrión (avatar, nombre, experiencia).
- **AmenitiesGrid**: Listado visual (icono + texto) de los servicios ofrecidos.
- **BookingCard**: Tarjeta flotante con el resumen de precio, selector de huéspedes y botón de reserva.
- **BackButton**: Botón para regresar de manera fluida al catálogo sin recargar la página.