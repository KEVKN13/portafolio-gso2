# Portafolio Virtual — Gestión de Sistemas Operativos II

Sitio estático listo para publicar en **GitHub Pages**.
Solo se edita `data.js`. No hace falta tocar `index.html`.

---

## Archivos

```
portafolio-gso2/
├── index.html   ← estructura y diseño (NO editar)
├── data.js      ← TODO tu contenido (EDITAR ESTE)
├── README.md
└── img/         ← aquí van las capturas
```

---

## Paso 1 — Rellenar el contenido

Abre `data.js` con el Bloc de notas o VS Code y edita:

| Constante | Qué contiene |
|---|---|
| `PERFIL` | portada: universidad, nombre, cédula, docente, fecha |
| `INTRODUCCION` | 2–3 párrafos de introducción |
| `MODULOS` | las actividades de cada módulo (A–G) |
| `REFLEXION` | mínimo una página |
| `CONCLUSIONES` | mínimo 3 |

Para agregar una actividad, copia la plantilla que está comentada arriba de `MODULOS` y pégala dentro del arreglo `actividades` del módulo que corresponda.

⚠️ Los 12 espacios ya están creados con sus nombres y fechas. Solo faltan los textos (objetivo, descripción, aprendido, dificultades) y las capturas. Los campos vacíos se ven en la página como "Pendiente de redactar".

## Paso 2 — Agregar las capturas

1. Guarda las imágenes en la carpeta `img/`
2. Nombres sin tildes, sin espacios, en minúsculas: `m3-usuarios-01.png`
3. Declara cada una en la actividad:

```js
capturas: [
  { archivo: "img/m3-usuarios-01.png", pie: "Salida de id y groups del usuario creado." }
]
```

⚡ Si el nombre no coincide **exactamente**, la página muestra un recuadro "Imagen no encontrada" con el nombre que falta.

### Lista exacta de capturas (33)

```
m1-glosario-01  m1-glosario-02
m1-lab1-01  m1-lab1-02  m1-lab1-03  m1-lab1-04  m1-lab1-05
m2-inv1-01  m2-inv1-02
m2-lab2-01  m2-lab2-02  m2-lab2-03  m2-lab2-04
m3-lab3-01  m3-lab3-02  m3-lab3-03  m3-lab3-04
m3-inv2-01  m3-inv2-02
m4-dhcp-01  m4-dhcp-02
m4-ssh-01  m4-ssh-02
m4-samba-01  m4-samba-02
m5-systemctl-01  m5-systemctl-02
m5-resumen-01  m5-resumen-02
pf-01  pf-02  pf-03  pf-04
```

Todas en `img/` y con extensión `.png`.

## Paso 3 — Ver el resultado en tu PC

Doble clic en `index.html`. Se abre en el navegador y funciona sin internet.
Revisa: capturas visibles, textos sin "Pendiente", navegación por módulos.

## Paso 4 — Publicar en GitHub Pages

1. Crea cuenta en `github.com`
2. **New repository** → nombre `portafolio-gso2` → visibilidad **Public** → Create
3. Botón **Add file → Upload files**
4. Arrastra **el contenido** de la carpeta (no la carpeta): `index.html`, `data.js` y la carpeta `img`
5. Abajo: **Commit changes**
6. Menú **Settings → Pages**
7. Source: `Deploy from a branch` · Branch: `main` · Folder: `/ (root)` · **Save**
8. Espera 1–2 minutos y entra a:

```
https://TU-USUARIO.github.io/portafolio-gso2/
```

## Paso 5 — Verificar antes de entregar

- [ ] Abrir el enlace en una ventana de **incógnito** (sin sesión iniciada)
- [ ] Abrir también desde el **celular**
- [ ] Verificar que las 3 capturas de ejemplo ya fueron reemplazadas
- [ ] Buscar en la página la palabra "Pendiente" y "EJEMPLO": no debe quedar ninguna
- [ ] Todas las actividades tienen captura + resumen de 8 a 10 líneas
- [ ] Reflexión y conclusiones con contenido propio
- [ ] Copiar el enlace en el aula virtual **antes del 4 de diciembre, 23:59**

## Extras

- **PDF de respaldo:** `Ctrl + P` → Guardar como PDF (el diseño ya oculta el menú al imprimir)
- **Capturas livianas:** recorta y guarda en PNG de 200–400 KB para que el sitio cargue rápido
- **Cambios posteriores:** GitHub → repo → Add file → Upload files → sobrescribe y hace commit; el sitio se actualiza en 1–2 min
- **Si una imagen no aparece:** revisa mayúsculas/minúsculas en el nombre; GitHub distingue entre `Foto.PNG` y `foto.png`
