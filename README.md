# 🔧 Sistema de Control de Stock - Repuestos

Sistema completo de gestión de inventario para un local de ventas de repuestos automotrices.

## ✨ Características

- ✅ **Gestión completa de repuestos**: Agregar, editar y eliminar repuestos
- 📊 **Control de stock**: Visualización del stock actual con indicadores de color
- ➕➖ **Actualización de stock**: Botones para sumar o restar unidades fácilmente
- 🔍 **Búsqueda avanzada**: Buscar por nombre, ID, marca, modelo o código
- 💰 **Gestión de precios**: Registro y visualización de precios
- 🏷️ **Información detallada**: Marca, modelo y código de cada repuesto
- 💾 **Persistencia local**: Los datos se guardan automáticamente en el navegador
- 📱 **Diseño responsive**: Funciona perfectamente en móviles y tablets

## 🚀 Instalación

1. Instala las dependencias:
```bash
npm install
```

2. Inicia el servidor de desarrollo:
```bash
npm run dev
```

3. Abre tu navegador en la URL que aparece en la terminal (generalmente `http://localhost:5173`)

## 📦 Construcción para producción

```bash
npm run build
```

Los archivos optimizados se generarán en la carpeta `dist`.

## 🚀 Despliegue en Vercel

### Opción 1: Desde la interfaz de Vercel

1. Ve a [vercel.com](https://vercel.com) e inicia sesión
2. Haz clic en "Add New Project"
3. Conecta tu repositorio de GitHub/GitLab/Bitbucket
4. Vercel detectará automáticamente que es un proyecto Vite
5. Haz clic en "Deploy"
6. ¡Listo! Tu aplicación estará en línea

### Opción 2: Desde la línea de comandos

1. Instala Vercel CLI:
```bash
npm i -g vercel
```

2. En la raíz del proyecto, ejecuta:
```bash
vercel
```

3. Sigue las instrucciones en pantalla

### Configuración automática

El proyecto ya incluye `vercel.json` con la configuración necesaria para que funcione correctamente con React Router y Vite.

## 🎨 Características de la Interfaz

- **Indicadores de stock**:
  - 🔴 Rojo: Stock en 0
  - 🟡 Amarillo: Stock bajo (< 10 unidades)
  - 🟢 Verde: Stock normal (≥ 10 unidades)

- **Búsqueda inteligente**: Busca simultáneamente en nombre, ID, marca, modelo y código

- **Interfaz moderna**: Diseño limpio y profesional con gradientes y animaciones suaves

## 💡 Uso

1. **Agregar repuesto**: Haz clic en el botón "+ Agregar Repuesto" y completa el formulario
2. **Editar repuesto**: Haz clic en el ícono de lápiz (✏️) en la fila del repuesto
3. **Eliminar repuesto**: Haz clic en el ícono de basura (🗑️) y confirma
4. **Actualizar stock**: Usa los botones + y - para modificar el stock
5. **Buscar**: Escribe en la barra de búsqueda para filtrar repuestos

## 🛠️ Tecnologías

- React 18
- Vite
- CSS3 (sin frameworks adicionales)
- LocalStorage para persistencia

## 📝 Notas

- Los datos se guardan automáticamente en el navegador (LocalStorage)
- El stock no puede ser negativo (se ajusta automáticamente a 0)
- Los campos obligatorios son: Nombre, Marca y Modelo

# sistema-control-stock
