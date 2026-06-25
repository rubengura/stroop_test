# Test de Stroop - Aplicación Web

Una aplicación web completa para realizar el test de Stroop, con autenticación de usuarios y seguimiento de resultados.

## ¿Qué es el Test de Stroop?

El test de Stroop es una prueba psicológica que mide la capacidad de atención selectiva y el control inhibitorio. Se presenta una palabra que representa un color (por ejemplo, "rojo") escrita en un color de tinta diferente (por ejemplo, azul), y el participante debe identificar el color de la tinta ignorando el significado de la palabra.

## Características

- ✨ **Página de Landing**: Permite realizar el test sin necesidad de registro
- 🔐 **Autenticación**: Sistema de registro y login de usuarios
- 📊 **Seguimiento de Resultados**: Los usuarios autenticados pueden ver su historial completo
- ⏱️ **Métricas Detalladas**: Tiempo de respuesta, precisión y estadísticas por fase
- 🎮 **Controles con Flechas**: Uso de las teclas de dirección para interactuar
- 📱 **Responsive**: Diseño adaptable a diferentes dispositivos

## Stack Tecnológico

### Backend
- **FastAPI**: Framework web moderno y rápido para Python
- **PostgreSQL**: Base de datos relacional
- **SQLAlchemy**: ORM para Python
- **JWT**: Autenticación basada en tokens
- **Pydantic**: Validación de datos

### Frontend
- **React**: Biblioteca de JavaScript para construir interfaces de usuario
- **Vite**: Build tool rápido y moderno
- **React Router**: Navegación entre páginas
- **Axios**: Cliente HTTP para llamadas a la API

## Estructura del Proyecto

```
stroop_test/
├── backend/                 # Código del backend (FastAPI)
│   ├── app/
│   │   ├── models/         # Modelos de SQLAlchemy
│   │   ├── schemas/        # Schemas de Pydantic
│   │   ├── routers/        # Endpoints de la API
│   │   ├── utils/          # Utilidades (auth, security)
│   │   ├── config.py       # Configuración de la aplicación
│   │   ├── database.py     # Configuración de la base de datos
│   │   └── main.py         # Punto de entrada de la aplicación
│   ├── requirements.txt    # Dependencias de Python
│   ├── Dockerfile          # Dockerfile para el backend
│   └── .env.example        # Ejemplo de variables de entorno
├── frontend/               # Código del frontend (React)
│   ├── src/
│   │   ├── components/     # Componentes reutilizables
│   │   ├── pages/          # Páginas de la aplicación
│   │   ├── services/       # Servicios (API calls)
│   │   ├── utils/          # Utilidades (Context, helpers)
│   │   ├── App.jsx         # Componente principal
│   │   └── main.jsx        # Punto de entrada
│   ├── package.json        # Dependencias de Node
│   ├── vite.config.js      # Configuración de Vite
│   ├── Dockerfile          # Dockerfile para el frontend
│   └── .env.example        # Ejemplo de variables de entorno
├── docker-compose.yml      # Configuración de Docker Compose
├── .gitignore             # Archivos ignorados por Git
└── README.md              # Este archivo
```

## Instalación y Configuración

### Opción 1: Usando Docker (Recomendado)

Esta es la forma más sencilla de ejecutar el proyecto completo.

#### Requisitos Previos
- [Docker](https://www.docker.com/get-started)
- [Docker Compose](https://docs.docker.com/compose/install/)

#### Pasos

1. **Clonar el repositorio** (si aún no lo has hecho)
   ```bash
   git clone <url-del-repositorio>
   cd stroop_test
   ```

2. **Iniciar los servicios con Docker Compose**
   ```bash
   docker-compose up -d
   ```

   Esto iniciará:
   - PostgreSQL en el puerto 5432
   - Backend (FastAPI) en http://localhost:8000
   - Frontend (React) en http://localhost:5173

3. **Acceder a la aplicación**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:8000
   - Documentación de la API: http://localhost:8000/docs

5. **Detener los servicios**
   ```bash
   docker-compose down
   ```

### Opción 2: Instalación Local

Si prefieres ejecutar el proyecto sin Docker:

#### Backend

1. **Requisitos**
   - Python 3.11+
   - PostgreSQL 15+

2. **Instalar PostgreSQL y crear la base de datos**
   ```bash
   # En macOS con Homebrew
   brew install postgresql@15
   brew services start postgresql@15

   # Crear base de datos
   createdb stroop_db
   createuser stroop_user -P  # Te pedirá una contraseña
   ```

3. **Configurar el backend**
   ```bash
   cd backend

   # Crear entorno virtual
   python -m venv venv
   source venv/bin/activate  # En Windows: venv\Scripts\activate

   # Instalar dependencias
   pip install -r requirements.txt

   # Copiar archivo de configuración
   cp .env.example .env
   ```

4. **Editar el archivo `.env`** con tus credenciales de base de datos
   ```env
   DATABASE_URL=postgresql://stroop_user:tu_password@localhost:5432/stroop_db
   SECRET_KEY=tu-clave-secreta-segura-aqui
   ALGORITHM=HS256
   ACCESS_TOKEN_EXPIRE_MINUTES=30
   ALLOWED_ORIGINS=http://localhost:5173
   DEBUG=True
   ```

5. **Iniciar el servidor**
   ```bash
   uvicorn app.main:app --reload
   ```

   El backend estará disponible en http://localhost:8000

#### Frontend

1. **Requisitos**
   - Node.js 18+
   - npm o yarn

2. **Configurar el frontend**
   ```bash
   cd frontend

   # Instalar dependencias
   npm install

   # Copiar archivo de configuración
   cp .env.example .env
   ```

3. **Editar el archivo `.env`** si es necesario
   ```env
   VITE_API_URL=http://localhost:8000
   ```

4. **Iniciar el servidor de desarrollo**
   ```bash
   npm run dev
   ```

   El frontend estará disponible en http://localhost:5173

## Uso de la Aplicación

### Como Usuario Anónimo

1. Accede a http://localhost:5173
2. Haz clic en "Comenzar Test"
3. Lee las instrucciones
4. Usa las flechas del teclado para responder:
   - ← (Izquierda) = Rojo
   - ↑ (Arriba) = Azul
   - → (Derecha) = Verde
   - ↓ (Abajo) = Amarillo
5. Completa las 3 fases del test
6. Revisa tus resultados

### Como Usuario Registrado

1. Haz clic en "Registrarse"
2. Completa el formulario con:
   - Nombre de usuario
   - Email
   - Contraseña
3. Una vez registrado, serás redirigido a tu Dashboard
4. Desde el Dashboard puedes:
   - Hacer nuevos tests
   - Ver tu historial completo
   - Revisar estadísticas generales
   - Analizar métricas por fase

## API Endpoints

### Autenticación

- `POST /api/auth/register` - Registrar nuevo usuario
- `POST /api/auth/login` - Iniciar sesión (devuelve JWT token)

### Tests

- `POST /api/test/submit-anonymous` - Enviar resultado de test anónimo
- `POST /api/test/submit` - Enviar resultado de test (requiere autenticación)

### Usuario

- `GET /api/user/me` - Obtener información del usuario actual
- `GET /api/user/me/results` - Obtener historial de tests
- `GET /api/user/me/stats` - Obtener estadísticas generales

### Documentación Interactiva

FastAPI proporciona documentación interactiva automática:
- Swagger UI: http://localhost:8000/docs
- ReDoc: http://localhost:8000/redoc

## Base de Datos

### Modelos

#### User
- `id`: Integer (PK)
- `email`: String (único)
- `username`: String (único)
- `hashed_password`: String
- `is_active`: Boolean
- `created_at`: DateTime
- `updated_at`: DateTime

#### TestResult
- `id`: Integer (PK)
- `user_id`: Integer (FK, nullable)
- `total_time`: Float
- `correct_answers`: Integer
- `total_questions`: Integer
- `accuracy`: Float
- `phase_metrics`: JSON
- `avg_response_time`: Float
- `created_at`: DateTime

## Desarrollo

### Backend

#### Ejecutar tests
```bash
# Agrega pytest a requirements.txt primero
pip install pytest pytest-cov

# Ejecutar tests
pytest

# Con coverage
pytest --cov=app tests/
```

#### Agregar nuevas dependencias
```bash
pip install nueva-libreria
pip freeze > requirements.txt
```

### Frontend

#### Comandos útiles
```bash
# Desarrollo
npm run dev

# Build para producción
npm run build

# Preview de build
npm run preview
```

#### Agregar nuevas dependencias
```bash
npm install nombre-del-paquete
```

## Consideraciones de Seguridad

### Para Producción

1. **Cambiar SECRET_KEY**: Genera una clave segura para JWT
   ```bash
   python -c "import secrets; print(secrets.token_urlsafe(32))"
   ```

2. **Configurar HTTPS**: Usa certificados SSL/TLS

3. **Variables de entorno**: Nunca commitees archivos `.env` con credenciales reales

4. **CORS**: Configura `ALLOWED_ORIGINS` solo con dominios de confianza

5. **Base de datos**: Usa contraseñas fuertes y limita accesos

6. **Rate Limiting**: Implementa límites de peticiones para prevenir abuso

## Troubleshooting

### El backend no se conecta a la base de datos
- Verifica que PostgreSQL esté corriendo
- Revisa las credenciales en el archivo `.env`
- Asegúrate de que la base de datos existe

### El frontend no puede conectar con el backend
- Verifica que el backend esté corriendo en el puerto 8000
- Revisa la configuración de CORS en `backend/app/main.py`
- Comprueba la variable `VITE_API_URL` en el frontend

### Docker Compose falla
- Asegúrate de tener Docker y Docker Compose instalados
- Verifica que los puertos 5432, 8000 y 5173 no estén en uso
- Ejecuta `docker-compose down` y vuelve a intentar

## Recursos Adicionales

### Tutoriales Recomendados

#### Para aprender React
- [Documentación oficial de React](https://react.dev)
- [React Tutorial for Beginners](https://www.youtube.com/watch?v=SqcY0GlETPk)
- [Curso gratuito de React en freeCodeCamp](https://www.freecodecamp.org/learn/front-end-development-libraries/)

#### Para aprender FastAPI
- [Documentación oficial de FastAPI](https://fastapi.tiangolo.com)
- [Tutorial oficial de FastAPI](https://fastapi.tiangolo.com/tutorial/)

#### Para aprender JavaScript moderno
- [JavaScript.info](https://javascript.info)
- [MDN Web Docs](https://developer.mozilla.org/es/docs/Web/JavaScript)

## Contribuciones

Este es un proyecto personal, pero si deseas contribuir:

1. Haz fork del repositorio
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## Licencia

Este proyecto está bajo la licencia MIT.

## Contacto

Si tienes preguntas o sugerencias, no dudes en abrir un issue en el repositorio.

---

¡Disfruta midiendo tu atención selectiva con el Test de Stroop! 🧠✨
