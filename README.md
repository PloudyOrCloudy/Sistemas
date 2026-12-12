# Minijuego de Sistemas

La idea y los contenidos de repaso fueron propuestos por el usuario PloudyOrCloudy (Serrano Aiko). El minijuego fue desarrollado con Copilot a partir de sus indicaciones y apuntes.

## Uso

- Abre `index.html` en un navegador para jugar.
- El proyecto funciona localmente y no necesita conexión a Internet.
- `assets/` contiene las imágenes usadas en el glosario.

## Exportación

La versión `dist\Sistemas.exe` es un paquete autoextraíble para Windows. Copia el juego en `%LOCALAPPDATA%\SistemasQuiz` y lo abre en el navegador predeterminado. El paquete dificulta editar los archivos por accidente, pero no protege el código fuente: se puede extraer y modificar.

Windows puede impedir su ejecución si una política de control de aplicaciones bloquea ejecutables locales sin firmar. En ese caso, abre `index.html` directamente en el navegador.
