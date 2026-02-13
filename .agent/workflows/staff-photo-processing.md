# 📸 GUÍA DE POST-PROCESADO: Fotos del Staff DI MATTEO

## OBJETIVO
Convertir fotos reales del equipo en retratos profesionales que mantengan la cohesión visual industrial-técnica del sitio web.

---

## 1. REQUISITOS DE LA FOTO ORIGINAL

### Formato y Composición
- **Orientación:** Vertical (retrato)
- **Aspect Ratio:** 3:4 (ancho:alto)
- **Resolución mínima:** 1200x1600px
- **Encuadre:** Desde el pecho hacia arriba
- **Espacio superior:** Dejar 10-15% de aire sobre la cabeza

### Iluminación Recomendada
- Luz lateral dramática (de ventana grande o softbox lateral)
- Evitar flash frontal directo
- Permitir sombras suaves en un lado del rostro
- Fondo con contraste (idealmente oscuro o neutro)

### Vestuario Sugerido
- **Carlo:** Camisa oscura (azul marino, negro, gris carbón), sin corbata
- **Carla:** Blazer o blusa ejecutiva (colores neutros: negro, gris, blanco)
- **Andrea:** Look minimalista (negro preferible, cuello alto opcional)

---

## 2. POST-PRODUCCIÓN PASO A PASO

### SOFTWARE RECOMENDADO
- **Opción A:** Adobe Lightroom (más fácil para batch processing)
- **Opción B:** Photoshop (más control fino)
- **Opción C:** GIMP (gratuito)
- **Opción D:** Photoscape X / Polarr (apps móviles potentes)

---

### PASO 1: Crop & Composición
```
1. Recortar a exactamente 3:4 vertical (ej: 1200x1600, 1500x2000, 2400x3200)
2. Centrar el rostro en el tercio superior
3. Dejar espacio de respiración arriba
4. Corte a la altura del pecho/cintura
```

---

### PASO 2: Exposición Base
```
Ajustes básicos:
- Exposición: Ajustar para que el rostro esté bien iluminado (sin quemar highlights)
- Contraste: +10 a +15 (para look más definido)
- Highlights: -10 (recuperar detalles en luces)
- Sombras: +10 a +15 (levantar detalles sin perder dramatismo)
- Blancos: -5
- Negros: -5
```

---

### PASO 3: Color Grading (CLAVE PARA LA ESTÉTICA)

#### A. Desaturación Parcial
```
- Reducir saturación global: -30%
- Método alternativo: Convertir a blanco y negro al 30%, luego superponer con color original
```

#### B. Temperatura y Tinte
```
- Temperatura: -100K a -200K (hacia el frío/azul)
- Tinte: +2 hacia magenta (elimina verdosos no deseados)
```

#### C. Curva de Color (HSL)
```
SI HAY AZULES EN LA FOTO:
- Matiz Azul: Mover hacia #0047FF (azul ingeniería)
- Saturación Azul: +20
- Luminancia Azul: +5

PARA PIELES:
- Saturación Naranja: -15 (evita pieles muy saturadas)
- Luminancia Naranja: +5 (brightens skin tones)
```

---

### PASO 4: Aplicar Overlay Blue Técnico (Opcional pero recomendado)

#### En Photoshop:
```
1. Crear nueva capa de ajuste "Color sólido"
2. Elegir color: #0047FF
3. Modo de fusión: "Color"
4. Opacidad: 3-5%
5. Aplicar máscara si es necesario (solo en highlights técnicos del fondo)
```

#### En Lightroom:
```
1. Usa el "Pincel de ajuste"
2. Temperatura: -50
3. Tinte: -20
4. Aplicar solo en áreas de fondo o elementos técnicos (no en la piel)
```

---

### PASO 5: Sharpening (Nitidez)
```
- Sharpening global: +30 a +40
- Radio: 0.8 - 1.0
- Detalle: 30
- Enmascarar: 50-60 (para que solo afecte bordes, no piel)

EN LOS OJOS específicamente:
- Usar "Clarity" local: +20 solo en ojos (pincel de ajuste)
```

---

### PASO 6: Reducción de Ruido (si es necesario)
```
- Luminance Noise Reduction: 20-30
- Color Noise Reduction: 15-20
```

---

### PASO 7: Viñeta Sutil (Opcional)
```
- Amount: -10 a -15 (viñeta oscura)
- Midpoint: 50
- Roundness: -20
- Feather: 60
- Objetivo: Dirigir la atención al centro (rostro)
```

---

## 3. VALORES DE REFERENCIA RÁPIDA (PRESETS)

### LIGHTROOM PRESET "DI MATTEO STAFF"
```
Exposure: 0 to +0.3 (según foto original)
Contrast: +12
Highlights: -10
Shadows: +12
Whites: -5
Blacks: -5

Temperature: -150
Tint: +2

Saturation: -30
Vibrance: -10

Clarity: +8
Dehaze: +5

Sharpening: 35
Noise Reduction Luminance: 25

HSL Adjustments:
  Orange Saturation: -15
  Orange Luminance: +5
  Blue Hue: +5
  Blue Saturation: +15
  Blue Luminance: +5
```

---

## 4. EXPORTACIÓN FINAL

### Configuración de Exportación
```
Formato: JPEG
Espacio de color: sRGB
Calidad: 90%
Resolución: 
  - Mínima: 1200x1600px
  - Recomendada: 2400x3200px (para retina displays)
Metadatos: Eliminar (por privacidad)
```

### Nombres de Archivo
```
staff-carlo.jpg
staff-carla.jpg
staff-andrea.jpg
```

### Ubicación Final
Guardar en:
```
c:\Users\matal\Desktop\ANTIGRAVITY\Dimaquinas\public\
```

**IMPORTANTE:** Reemplazar los archivos `.svg` existentes o actualizar las extensiones en `Staff.jsx` de `.svg` a `.jpg`

---

## 5. CHECKLIST DE CALIDAD

Antes de publicar, verifica:
- [ ] Aspect ratio exacto 3:4
- [ ] Rostros bien iluminados y enfocados
- [ ] Desaturación aplicada (no deben verse colores muy vivos)
- [ ] Temperatura fría aplicada (tono azulado sutil)
- [ ] Sin ruido excesivo
- [ ] Nitidez adecuada (especialmente en ojos)
- [ ] Tamaño de archivo < 500KB por imagen (para web rápida)
- [ ] Las 3 fotos tienen cohesión visual (mismo tratamiento)

---

## 6. ALTERNATIVA: FILTRO BATCH (AUTOMATIZADO)

Si tienes las 3 fotos con iluminación similar, puedes:

1. Procesar la primera foto según esta guía
2. Guardar como PRESET en Lightroom
3. Aplicar el mismo preset a las otras 2 fotos
4. Hacer ajustes menores individuales

---

## 7. APPS MÓVILES (Si no tienes PC)

### Snapseed (Gratis, iOS/Android)
```
1. Tools > Tune Image:
   - Brightness: +5 a +10
   - Contrast: +10
   - Saturation: -30
   - Ambiance: +5
   
2. Tools > White Balance:
   - Temperature: -20
   - Tint: +2
   
3. Tools > Details:
   - Structure: +10
   - Sharpening: +20
   
4. Tools > Vignette:
   - Outer Brightness: -10
```

### VSCO (iOS/Android)
```
Usar filtro base: HB2 o A6 (son fríos y desaturados)
Luego ajustar:
- Temperature: -1.5
- Tint: +0.5
- Grain: +2 (opcional, da textura cinematográfica)
```

---

## 8. EJEMPLO DE RESULTADO ESPERADO

**ANTES:**
- Foto con colores naturales/saturados
- Iluminación plana
- Temperatura cálida

**DESPUÉS:**
- 30% menos saturación
- Tonos fríos (azulados)
- Contraste definido
- Sombras con detalle
- Fondo con leve desenfoque/oscurecimiento
- Acento azul técnico en elementos del fondo

---

## 9. CONTACTO PARA DUDAS

Si tienes problemas con el procesado o necesitas que revise las fotos antes de subirlas, puedes:
- Enviarme una muestra de la foto procesada
- Ajustaré los valores según el resultado

---

**Fin de la Guía**

✅ Una vez procesadas, simplemente reemplaza los archivos SVG en `/public/` y la web se actualizará automáticamente.
