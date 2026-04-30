# ✈️ AeroLinea - Plataforma de Gestión de Vuelos

[![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)](https://supabase.com/)
[![Bootstrap](https://img.shields.io/badge/Bootstrap-563D7C?style=for-the-badge&logo=bootstrap&logoColor=white)](https://getbootstrap.com/)
[![Express](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)

AeroLinea es una aplicación Full Stack diseñada para la gestión integral de vuelos y ciudades. Ofrece una interfaz administrativa para el control total de los datos (CRUD) y una interfaz de cliente optimizada para la búsqueda y filtrado de vuelos en tiempo real.

---

## 🚀 Cómo Correr el Proyecto

### 1. Clonar el repositorio
```bash
git clone <url-del-repositorio>
cd aerolinea
```

### 2. Configuración de Base de Datos (Supabase)
1. Crea un nuevo proyecto en [Supabase](https://supabase.com/).
2. Ejecuta el script SQL ubicado en `database/schema.sql` en el **SQL Editor** de tu panel de Supabase para crear las tablas y las políticas de seguridad.

### 3. Configurar el Backend
1. Ve a la carpeta del servidor:
   ```bash
   cd backend
   ```
2. Instala las dependencias:
   ```bash
   npm install
   ```
3. Crea un archivo `.env` basado en las credenciales de tu proyecto Supabase:
   ```env
   SUPABASE_URL=tu_supabase_url
   SUPABASE_ANON_KEY=tu_anon_key
   PORT=3000
   ```
4. Inicia el servidor:
   ```bash
   npm start
   ```

### 4. Configurar el Frontend
1. Abre una nueva terminal y ve a la carpeta del cliente:
   ```bash
   cd frontend
   ```
2. Instala las dependencias:
   ```bash
   npm install
   ```
3. Configura el archivo `.env`:
   ```env
   VITE_API_URL=http://localhost:3000/api
   ```
4. Inicia el servidor de desarrollo:
   ```bash
   npm run dev
   ```

---

## 🛠️ Tecnologías Usadas

- **Backend**: [Node.js](https://nodejs.org/) con [Express.js](https://expressjs.com/) para una API RESTful robusta.
- **Base de Datos**: [Supabase](https://supabase.com/) (PostgreSQL) para la gestión de datos en la nube y autenticación.
- **Frontend**: [React](https://reactjs.org/) (Vite) para una interfaz de usuario reactiva y rápida.
- **Estilos**: [Bootstrap 5](https://getbootstrap.com/) para un diseño responsivo y moderno, complementado con [Bootstrap Icons](https://icons.getbootstrap.com/).
- **Peticiones HTTP**: [Axios](https://axios-http.com/) para la comunicación eficiente entre el cliente y el servidor.

---

## 📖 Arquitectura y Desarrollo

El proyecto fue construido siguiendo el patrón **MVC (Modelo-Vista-Controlador)** para garantizar la escalabilidad y el orden del código:

### 1. El Núcleo: Supabase y PostgreSQL
La base de datos fue diseñada con integridad referencial. La tabla `flights` está vinculada a `cities` mediante claves foráneas. Se implementaron políticas de **Row Level Security (RLS)** para controlar el acceso a los datos, permitiendo inicialmente el acceso público para fines de desarrollo y pruebas.

### 2. Backend (El Controlador)
Se desarrolló una API RESTful donde los **Controladores** (`CityController`, `FlightController`) gestionan la lógica de negocio. El backend actúa como un puente seguro entre el frontend y Supabase, permitiendo validaciones adicionales antes de impactar la base de datos.

### 3. Frontend (La Vista)
La interfaz de React se divide en componentes funcionales reutilizables:
- **AdminCityTable / AdminFlightTable**: Componentes complejos que manejan estados locales, modales de edición/creación y confirmaciones de eliminación.
- **FlightSearch**: Una vista de cliente que utiliza parámetros de consulta (`query params`) para filtrar vuelos dinámicamente desde la base de datos.

### 4. UI/UX con Bootstrap
Se priorizó una experiencia de usuario limpia. El uso de **Cards**, **Navbars** y **Modales** de Bootstrap permite que la aplicación se sienta familiar y profesional, funcionando perfectamente tanto en dispositivos móviles como en computadoras de escritorio.

---

## ✨ Funcionalidades Clave
- ✅ **Gestión de Ciudades**: CRUD completo con validación de códigos IATA.
- ✅ **Gestión de Vuelos**: Control de stock, precios y fechas de salida vinculados a ciudades reales.
- ✅ **Buscador de Clientes**: Filtros avanzados por origen, destino y fecha.
- ✅ **Seguridad**: Políticas RLS activas en la base de datos.
- ✅ **Hot Reload**: Gracias a Vite, cualquier cambio en el código se refleja instantáneamente.

---
Desarrollado con ❤️ por AeroLinea Team.
