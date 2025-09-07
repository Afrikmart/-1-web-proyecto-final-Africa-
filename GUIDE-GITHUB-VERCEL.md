# GUÍA: Descomprimir, subir a GitHub y desplegar en Vercel

## 1) Descomprimir el ZIP
- **Windows:** clic derecho > Extraer todo...
- **macOS:** doble clic
- **Linux:** `unzip catalogo-africa-8-partes.zip`

Al terminar tendrás una carpeta: `catalogo-africa-8-partes/`
Dentro verás:
- `catalogo-africa/`  → proyecto final listo
- `ENTREGAS/Parte 01 ... Parte 08/` → docs por entrega
- `ACUERDOS.md`, `BITACORA.md`, `REFERENCES.md`

---

## 2) Crear repositorio en GitHub
1. Entra a https://github.com y crea un repo vacío (sin README), por ejemplo: **1-web-proyecto-final-Africa**
2. Copia la URL SSH o HTTPS del repo (ejemplo: `https://github.com/tu-usuario/1-web-proyecto-final-Africa.git`).

---

## 3) Inicializar Git en tu carpeta local
Abre una terminal dentro de `catalogo-africa-8-partes/` y ejecuta:

```bash
git init
git add .
git commit -m "Init: Estructura con entregas 1-8 y proyecto final (África Centéotl Vázquez Martínez)"
git branch -M main
git remote add origin <URL-de-tu-repo>
git push -u origin main
```

> Reemplaza `<URL-de-tu-repo>` por la URL que te dio GitHub.

---

## 4) (Opcional) Commits por cada parte
Si deseas que el historial muestre cada parte, puedes hacer commits incrementales.

**Opción A — Commits vacíos (rápidos):**
```bash
git commit --allow-empty -m "Parte 1: Definición y README"
git commit --allow-empty -m "Parte 2: Estructura base con Vite"
git commit --allow-empty -m "Parte 3: Conexión a API"
git commit --allow-empty -m "Parte 4: Rutas protegidas"
git commit --allow-empty -m "Parte 5: Validaciones con Zod"
git commit --allow-empty -m "Parte 6: Optimización"
git commit --allow-empty -m "Parte 7: Estilos y revisión"
git commit --allow-empty -m "Parte 8: Despliegue a Vercel"
git push
```

**Opción B — Commits con contenido por parte:**
```bash
# Restablece repo a un solo commit base
git reset --soft HEAD~1

# 1) Solo ENTREGAS Parte 01
git add ENTREGAS/"Parte 01 - Definición y README"
git commit -m "Parte 1: Definición y README"

# 2) Parte 02
git add ENTREGAS/"Parte 02 - Estructura base con Vite"
git commit -m "Parte 2: Estructura base con Vite"

# 3) Parte 03
git add ENTREGAS/"Parte 03 - Conexión a API pública"
git commit -m "Parte 3: Conexión a API"

# 4) Parte 04
git add ENTREGAS/"Parte 04 - Rutas protegidas"
git commit -m "Parte 4: Rutas protegidas"

# 5) Parte 05
git add ENTREGAS/"Parte 05 - Validaciones con Zod"
git commit -m "Parte 5: Validaciones con Zod"

# 6) Parte 06
git add ENTREGAS/"Parte 06 - Optimización con hooks"
git commit -m "Parte 6: Optimización"

# 7) Parte 07
git add ENTREGAS/"Parte 07 - Estilos y revisión final"
git commit -m "Parte 7: Estilos y QA"

# 8) Parte 08 + Proyecto final
git add ENTREGAS/"Parte 08 - Despliegue en Vercel" ACUERDOS.md BITACORA.md REFERENCES.md catalogo-africa
git commit -m "Parte 8: Despliegue y proyecto final listo"
git push
```

---

## 5) Probar el proyecto en local
```bash
cd catalogo-africa
npm install
npm run dev
```
Abre el URL que te indique Vite (por defecto: http://localhost:5173).

---

## 6) Despliegue en Vercel
1. Ve a https://vercel.com y crea una cuenta (o inicia sesión).
2. Clic en **New Project** → **Import Git Repository**.
3. Selecciona tu repo.
4. Ajustes de build:
   - **Framework Preset:** Vite
   - **Build Command:** `vite build`
   - **Output Directory:** `dist`
5. Clic en **Deploy**.
6. Copia la URL pública y agrégala al `catalogo-africa/README.md` (sección “🌍 Despliegue”).

---

## 7) Sugerencia de ramas (opcional)
Puedes crear una rama por parte:
```bash
git checkout -b parte-1
# ... cambia o agrega docs de la parte 1 y haz commit/push
git checkout -b parte-2
# ... y así sucesivamente
```

¡Listo! Tu profesor podrá revisar tanto las carpetas por parte en `ENTREGAS/` como el proyecto final en `catalogo-africa/`.
