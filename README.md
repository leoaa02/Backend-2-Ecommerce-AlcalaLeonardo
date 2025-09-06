# E-commerce: Sistema de Usuarios y Autenticación

Este proyecto de e-commerce cuenta con un sistema de gestión de usuarios seguro y moderno, integrando **encriptación de contraseñas**, **autenticación con JWT** y **estrategias de Passport**.

## Modelo de Usuario

Se creó un modelo `User` con los siguientes campos:

- `first_name` (String): Nombre del usuario.
- `last_name` (String): Apellido del usuario.
- `email` (String, único): Correo electrónico del usuario.
- `age` (Number): Edad del usuario.
- `password` (String, en formato hash): Contraseña encriptada.
- `cart` (ID con referencia a `Carts`): Carrito de compras asociado al usuario.
- `role` (String, valor por defecto `'user'`): Rol del usuario en el sistema.

## Encriptación de Contraseña

Para garantizar la seguridad de los datos, las contraseñas se encriptan utilizando el paquete `bcrypt` mediante el método `hashSync`.

## Estrategias de Passport

Se desarrollaron estrategias de Passport adaptadas al modelo de usuarios, permitiendo la autenticación eficiente y segura dentro del e-commerce.

## Sistema de Login

El sistema de login está implementado con **JWT (JSON Web Tokens)**, asegurando que las sesiones de usuario sean seguras y persistentes.



