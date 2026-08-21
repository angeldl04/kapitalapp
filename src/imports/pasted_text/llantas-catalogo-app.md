Crea una aplicación web de catálogo digital interactivo para una tienda de llantas, diseñada principalmente para teléfonos celulares, pero totalmente responsive para tablets y computadores.

OBJETIVO:
Crear un catálogo de llantas moderno, premium y fácil de navegar. El usuario debe poder explorar las diferentes marcas y modelos de llantas, entrar a la ficha de cada producto y contactar a la tienda para solicitar precio o disponibilidad.

IMPORTANTE:
No quiero una landing page estática. Quiero un catálogo interactivo con navegación entre pantallas/secciones, filtros, búsqueda y fichas individuales de producto.

ESTILO VISUAL:
- Diseño premium y automotriz.
- Fondo principalmente negro, gris oscuro y blanco.
- Utilizar un color de acento configurable para la identidad de la tienda.
- Diseño limpio, moderno y tecnológico.
- Tipografía moderna y altamente legible.
- Tarjetas de productos con fotografías grandes.
- Bordes ligeramente redondeados.
- Microanimaciones y transiciones suaves.
- Mucho espacio visual.
- No saturar la interfaz.
- Priorizar la experiencia de usuario en celular.

ESTRUCTURA:

1. PORTADA / HOME

Crear una portada de alto impacto con:

- Espacio para LOGO DE LA TIENDA.
- Espacio para una imagen principal/hero de una llanta o vehículo.
- Título principal editable:
  "ENCUENTRA LAS LLANTAS PERFECTAS PARA TU VEHÍCULO"
- Subtítulo editable.
- Botón principal:
  "VER CATÁLOGO"
- Botón secundario:
  "CONTACTAR"
- Espacio para una promoción destacada.
- Sección de marcas disponibles.
- Sección de productos destacados.
- Footer con información de contacto.

Todos los textos, imágenes y datos deben quedar preparados para ser reemplazados posteriormente.

2. CATÁLOGO

Crear una pantalla de catálogo con:

- Barra de búsqueda.
- Filtro por marca.
- Filtro por medida.
- Filtro por diámetro.
- Filtro por tipo de vehículo.
- Filtro por uso:
  - Ciudad
  - Deportivo
  - SUV
  - 4x4
  - Off-road
  - Touring
- Ordenar por:
  - Precio
  - Popularidad
  - Marca
  - Novedades

Mostrar los productos en tarjetas.

Cada tarjeta debe tener:

- Imagen de la llanta.
- Marca.
- Modelo.
- Medida.
- Tipo de llanta.
- Precio o espacio para precio.
- Disponibilidad.
- Botón "VER PRODUCTO".

Crear suficientes productos de ejemplo para demostrar cómo funciona el catálogo, pero estructurar el código para que posteriormente puedan reemplazarse fácilmente.

3. PÁGINA / FICHA DE PRODUCTO

Al seleccionar una llanta, abrir una ficha individual.

La ficha debe contener:

- Galería de imágenes.
- Imagen principal grande.
- Marca.
- Modelo.
- Descripción.
- Medida.
- Ancho.
- Perfil.
- Diámetro.
- Índice de carga.
- Código de velocidad.
- Tipo de construcción.
- Tipo de vehículo recomendado.
- Uso recomendado.
- Precio.
- Disponibilidad.

Dejar claramente identificadas estas variables para poder reemplazar la información posteriormente.

Agregar botones:

"CONSULTAR DISPONIBILIDAD"

"SOLICITAR COTIZACIÓN"

"COMPRAR / CONTACTAR"

El botón de WhatsApp debe generar un mensaje automáticamente incluyendo el nombre de la llanta y el modelo.

Ejemplo:

"Hola, estoy interesado en la llanta [MARCA] [MODELO] [MEDIDA]. Quisiera conocer precio y disponibilidad."

4. MARCAS

Crear una sección independiente para explorar las marcas.

Cada marca debe tener:

- Logo.
- Nombre.
- Imagen representativa.
- Cantidad de modelos disponibles.

Al seleccionar una marca, mostrar únicamente sus productos.

Dejar espacio para agregar fácilmente nuevas marcas.

5. BUSCADOR POR MEDIDA

Crear una herramienta rápida para encontrar una llanta.

Campos:

- Ancho
- Perfil
- Rin

Ejemplo:

205 / 55 R16

Botón:

"BUSCAR LLANTAS"

Después de realizar la búsqueda, mostrar únicamente las llantas compatibles con esa medida.

6. PRODUCTOS DESTACADOS

Crear una sección para:

- Más vendidos.
- Nuevos.
- Ofertas.
- Recomendados.

Cada producto debe ser clickeable.

7. CONTACTO

Crear una pantalla de contacto con:

- Logo.
- Nombre de la tienda.
- WhatsApp.
- Teléfono.
- Instagram.
- Dirección.
- Horarios.
- Botón de WhatsApp.
- Botón de llamada.
- Botón de Instagram.
- Mapa o espacio reservado para mapa.

8. NAVEGACIÓN MÓVIL

En celular utilizar una barra de navegación inferior fija con:

INICIO
CATÁLOGO
BUSCAR
MARCAS
CONTACTO

La navegación debe ser clara y funcionar correctamente.

En desktop utilizar un menú superior.

9. EXPERIENCIA DE USUARIO

Agregar:

- Animaciones suaves.
- Estados hover.
- Estados de carga.
- Mensajes cuando no existan resultados.
- Botón para volver atrás.
- Breadcrumbs cuando sea necesario.
- Scroll suave.
- Transiciones entre productos.
- Diseño completamente responsive.

10. ESTRUCTURA DE DATOS

Crear los productos utilizando una estructura de datos fácil de modificar.

Cada producto debería tener aproximadamente:

{
  id,
  marca,
  modelo,
  imagen,
  imagenes,
  medida,
  ancho,
  perfil,
  rin,
  indiceCarga,
  codigoVelocidad,
  tipoVehiculo,
  uso,
  descripcion,
  precio,
  disponibilidad,
  destacado
}

NO hardcodear toda la información directamente en cada componente si puede evitarse.

La idea es que posteriormente pueda agregar 50, 100 o más modelos de llantas simplemente agregando nuevos productos a la base de datos/archivo de datos.

11. PREPARACIÓN PARA NETLIFY

El proyecto debe estar preparado para poder desplegarse posteriormente en Netlify.

Utilizar una arquitectura sencilla y adecuada para una web estática.

No utilizar funcionalidades que requieran obligatoriamente un servidor backend para funcionar.

Preparar correctamente:

- Responsive design.
- Rutas.
- Assets.
- Imágenes.
- Componentes reutilizables.
- Datos de productos.
- Variables editables.

12. PANEL DE ADMINISTRACIÓN SIMULADO

No necesito inicialmente un backend real, pero deja preparada la arquitectura para que posteriormente pueda conectarse a una base de datos.

Crear una estructura claramente separada entre:

- Diseño.
- Componentes.
- Productos.
- Marcas.
- Configuración de la tienda.

13. INFORMACIÓN EDITABLE

Crear una sección/configuración donde posteriormente pueda modificar fácilmente:

- Nombre de la tienda.
- Logo.
- WhatsApp.
- Teléfono.
- Instagram.
- Dirección.
- Horarios.
- Colores.
- Texto de portada.
- Imagen de portada.

14. IMPORTANTE SOBRE LAS IMÁGENES

No inventar fotografías realistas de productos específicos.

Utilizar imágenes placeholder claramente identificadas para que posteriormente pueda reemplazarlas por las fotografías reales de cada llanta.

Cada placeholder debe mantener exactamente la proporción que tendrá la imagen real.

15. RESULTADO FINAL

El resultado debe sentirse como una aplicación móvil de catálogo de una tienda de llantas profesional, no como una página web genérica.

Prioridad:

1. Experiencia móvil.
2. Navegación rápida.
3. Catálogo visual.
4. Búsqueda por medida.
5. Fichas detalladas.
6. Contacto por WhatsApp.
7. Facilidad para agregar nuevos productos.
8. Diseño premium.

Genera el código funcional completo y organizado, con componentes reutilizables y datos de ejemplo.

Antes de terminar, verifica que:
- La navegación funcione.
- Los filtros funcionen.
- La búsqueda por medida funcione.
- Las tarjetas abran las fichas de producto.
- Los botones de WhatsApp funcionen.
- El diseño sea responsive.
- No haya enlaces o botones sin función.