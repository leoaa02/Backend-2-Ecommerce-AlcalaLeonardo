# 🌟 E-commerce: Gestión de Usuarios y Autenticación Segura

En nuestro e-commerce, la **seguridad y la experiencia del usuario** son prioridad. Hemos diseñado un sistema completo de usuarios que combina facilidad de uso, protección de datos y autenticación moderna.

## 👤 Modelo de Usuario

Cada usuario cuenta con un perfil completo y seguro, con los siguientes datos:

- **Nombre:** `first_name`
- **Apellido:** `last_name`
- **Email único:** `email` (garantizando que cada usuario sea exclusivo)
- **Edad:** `age`
- **Contraseña segura:** `password` (encriptada con el más alto estándar de seguridad)
- **Carrito de compras:** `cart` (referencia a sus productos seleccionados)
- **Rol en la plataforma:** `role` (por defecto `'user'`, pero escalable según permisos)

## 🔒 Seguridad de Contraseñas

La protección de los datos de nuestros usuarios es fundamental. Todas las contraseñas se **encriptan usando bcrypt** mediante `hashSync`, asegurando que la información sensible nunca esté expuesta.

## 🛡️ Estrategias de Autenticación con Passport

Integramos **Passport.js**, una herramienta profesional de autenticación, para manejar inicios de sesión de manera eficiente y segura, totalmente adaptada a nuestro modelo de usuarios.

## 🔑 Sistema de Login con JWT

Nuestros usuarios pueden iniciar sesión con confianza gracias a **JSON Web Tokens (JWT)**, que mantienen las sesiones seguras y permiten acceder a sus datos de manera rápida y confiable.
