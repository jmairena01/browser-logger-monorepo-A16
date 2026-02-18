# browser-logger – Monorepo Angular 16

## 🎯 Propósito del proyecto
Este es un proyecto didáctico cuyo objetivo es facilitar la comprensión de cómo generar, empaquetar y consumir librerías Angular personalizadas dentro de aplicaciones cliente.

El flujo mostrado (build → npm pack → instalación desde archivo .tgz) replica buenas prácticas que luego pueden aplicarse a repositorios de artefactos como Nexus, manteniendo el ejemplo claro y práctico para ejecución local con Node 18 y Angular 16.

---

## 🧰 Versiones del entorno
- Angular CLI: 16.0.0
- Node: 18.19.0 (gestionado con nvm)
- npm: 10.2.3
- OS: Ubuntu x64 (Depende de tu OS)

---

## 📁 Estructura del proyecto

![alt text](image-1.png)

---

## 🏗️ Generar el paquete de la librería

Construir la librería:
```bash
ng build browser-logger
cd dist/browser-logger
npm pack
```
---

## 📋 Copiar el paquete al repositorio local:
El archivo `.tgz` generado representa el paquete distribuible de la librería.
Debe copiarse a una ubicación accesible para las aplicaciones cliente, por ejemplo:

- un repositorio de artefactos (Nexus)
- un recurso de red compartido
- una carpeta local que simule dicho repositorio

Para mi ejemplo utilizo una carpeta local llamada tgz-central:

```bash
cp browser-logger-0.0.1.tgz ~/proyectos/tgz-central/
```

## 📦 Instalar la librería en la app cliente (local)
Ubicarse en la ruta de tu .tgz por ejemplo:
```bash
npm install ~/proyectos/tgz-central/browser-logger-0.0.1.tgz
```
---

Verificar en el package.json del cliente algo parecido a:

![alt text](image-2.png)

## 🧠 API de la librería
BrowserLoggerService

Servicio de logging con comportamiento dependiente del entorno.

Métodos disponibles

- info(...args)
- log(...args)
- warn(...args)
- error(...args)

## ▶️ Ejecutar la aplicación cliente
```
npm install
ng serve
```
![alt text](image.png)
