# Auditoría Profunda de Implementación: HE e HU (v2) vs. Flujos Reales de Turinauta

**Fecha de análisis:** 30 de noviembre de 2026  
**Fuentes contrastadas:**
1. **Documento normativo:** `HE e HU - Turinauta v2.xlsm` (10 hojas: 6 Épicas `EP-01`–`EP-06`, 25 Historias de Usuario `HU-01`–`HU-25`, 69 Criterios de Aceptación `CA`, 4 Historias de Colaboración Editorial `EC-01`–`EC-04` con 8 `CA`, Reglas `R1`–`R6` y Decisiones `D1`–`D6`).
2. **Repositorio real de la app Android:** `Julianlo3/turinauta` (`com.unicauca.turinauta` — Kotlin, Jetpack Compose, Material 3, Supabase Auth/PostgREST/Storage, OSMDroid + OSRM, 27 pruebas unitarias).
3. **Landing web estática (workspace actual):** `Julianlo3/turinautaWEB` (`index.html`, `app.js`, `styles.css`).

**Decisiones de producto confirmadas para la evaluación realista:**
- **Regla R2 evolucionada:** Se adoptó **Inicio de sesión con Google (Google OAuth vía Supabase Auth + deep link `turinauta://auth-callback`)** en lugar de formulario de correo y contraseña.
- **Regla R3 evolucionada:** Se adoptó **Validación de visita con fotografía (JPG/PNG/WebP ≤ 5 MB) + cercanía por ubicación (objetivo ≤ 200 m)** en lugar de confirmación básica sin foto ni GPS.

---

## 1. Resumen Ejecutivo de Cumplimiento

| Dimensión evaluada | Alcance | % Realista (decisiones confirmadas) | % Estricto (literal Excel v2) | Lectura ejecutiva |
| --- | --- | ---: | ---: | --- |
| **Software App — Ponderado por CA** | 25 HU / 69 CA | **83.48%** | 77.61% | **Métrica principal más realista.** Refleja el cumplimiento granular de cada criterio de aceptación en código real. |
| **Software App — Promedio simple por HU** | 25 HU | **84.32%** | 78.68% | Promedio no ponderado de las 25 historias de usuario. |
| **Colaboración Editorial (`EC-01`–`EC-04`)** | 4 EC / 8 CA | **23.75%** | 23.75% | Procesos editoriales/expedientes fuera de la app (evaluados aparte para no distorsionar el % de software). |
| **Ecosistema combinado (HU + EC)** | 29 historias / 77 CA | **77.27%** | 72.01% | Visión global sumando app móvil + soporte técnico a procesos editoriales. |

### Distribución realista de los 69 Criterios de Aceptación (HU-01 a HU-25)

| Nivel de cumplimiento del CA | Cantidad de CA | % sobre 69 CA | Significado |
| --- | ---: | ---: | --- |
| **Cumplido al 100%** | 40 | 58.0% | Flujo completo verificado en UI, ViewModel, repositorio real y/o test unitario. |
| **Alto / casi completo (70%–99%)** | 17 | 24.6% | Funciona, pero presenta deuda técnica, dependencia no verificable de RLS/vistas backend o un matiz de UX. |
| **Parcial bajo (1%–69%)** | 8 | 11.6% | Falla algún requisito clave (ej. pre-explicación de permisos, sellos pendientes bloqueados, vista admin de avisos, `HU-04`). |
| **No implementado (0%)** | 4 | 5.8% | `HU-09 CA-03` (orden no opcional), `HU-15 CA-01/02` (edición de perfil) y `HU-23 CA-04` (bloqueo R5 al publicar). |

### Distribución realista de las 25 Historias de Usuario

- **Implementadas o casi completas (≥ 90%):** **16 HU** (`HU-01`, `HU-02`, `HU-03`, `HU-05`, `HU-06`, `HU-07`, `HU-08`, `HU-10`, `HU-11`, `HU-12`, `HU-13`, `HU-18`, `HU-19`, `HU-20`, `HU-22`, `HU-25`).
- **Implementadas parcialmente o con deuda temporal (20%–89%):** **7 HU** (`HU-04` 70.0%, `HU-09` 73.8%, `HU-14` 67.5%, `HU-16` 87.5%, `HU-17` 85.0%, `HU-21` 83.3%, `HU-24` 83.3%).
- **No implementadas en la app (< 20%):** **2 HU** (`HU-15` 0.0%, `HU-23` 15.0% solo lado consumidor).

---

## 2. Resumen por Historia Épica (`EP-01` a `EP-06`)

| Épica | Propósito | HUs | CAs | % Realista (CA) | % Realista (Prom. HU) | % Estricto Excel (CA) | Estado general |
| --- | --- | ---: | ---: | ---: | ---: | ---: | --- |
| **EP-01** | Explorar propuestas locales de Popayán | 4 | 11 | **90.0%** | 90.8% | 90.0% | Muy sólida; única brecha relevante en cercanía (`HU-04`). |
| **EP-02** | Consultar fichas y rutas con información fiable | 6 | 17 | **89.1%** | 91.0% | 89.1% | Muy sólida (supera en mapa/ruta a pie); brecha clara en `HU-09 CA-03`. |
| **EP-03** | Cuenta privada, permisos e historial | 6 | 16 | **79.7%** | 74.6% | 60.9% | Auth Google e historial excelentes; falta `HU-15` (0%) y pre-aviso `HU-14`. |
| **EP-04** | Dejar constancia de visitas realizadas | 4 | 10 | **92.0%** | 92.3% | 81.5% | Flujo robusto (foto + GPS + RPC + idempotencia); penalizada por radio temporal de **10 km** activo en código. |
| **EP-05** | Recompensas digitales y colecciones | 3 | 8 | **93.8%** | 94.4% | 93.8% | Épica mejor implementada; único ajuste menor: sellos pendientes no abren detalle/ficha (`HU-21 CA-02`). |
| **EP-06** | Gobierno del catálogo piloto y avisos | 2 | 7 | **44.3%** | 49.2% | 44.3% | Reporte ciudadano (`HU-24`) casi completo, pero no existe panel/CMS editorial (`HU-23`) en el repositorio. |
| **TOTAL** | **6 Épicas de Software** | **25** | **69** | **83.48%** | **84.32%** | **77.61%** | **MVP Android funcional y conectado a Supabase real.** |

---

## 3. Proceso de Calibración en 10 Iteraciones

Cada iteración bajó un nivel de abstracción sobre el código real de `Julianlo3/turinauta`, eliminando sesgos optimistas hasta converger en un porcentaje defendible línea por línea:

| Iteración | Enfoque de auditoría | % Global (69 CA) | Delta | Hallazgos concretos que ajustaron el puntaje |
| --- | --- | ---: | ---: | --- |
| **Iteración 1** | Mapeo superficial por existencia de pantallas y módulos (`Explore`, `Routes`, `Auth`, `Visits`, `Collection`, `Profile`, `Reports`) | **92.75%** | — | Lectura ingenua inicial: existen casi todas las vistas del recorrido, salvo edición de perfil (`HU-15`) y panel editorial (`HU-23`). |
| **Iteración 2** | Desglose granular CA por CA (69 CA) sobre alcance administrativo (`EP-06`) | **91.45%** | -1.30 pp | Se confirma que `HU-23` no tiene CMS ni puerta de validación R5 (`CA-04 = 0%`) y `HU-24 CA-02` carece de vista de consulta para responsables en el repo (`50%`). |
| **Iteración 3** | Ajuste por decisiones confirmadas de producto: **Google OAuth** (`R2`) y **Foto + Cercanía** (`R3`) | **90.80%** | -0.65 pp | Se valida `HU-11`/`HU-12` vía `SupabaseAuthRepository` + `turinauta://auth-callback`; se aplica ajuste menor por dependencia externa de validaciones y falta de mensaje explícito si el usuario cancela el flujo en el navegador OAuth. |
| **Iteración 4** | Auditoría de reglas de negocio y hacks temporales en `feature/visits/` | **89.78%** | -1.02 pp | **Hallazgo crítico:** `PRUEBAS_RADIO_VISITAS.md` y `VisitRegistrationViewModel.kt:19` mantienen activo `TEMP_VISIT_TEST_RADIUS_METERS = 10_000` (10 km) mientras la UI dice `máx. 200 m`. Se penalizan `HU-16 CA-01`, `HU-17 CA-01` y `HU-17 CA-02`. |
| **Iteración 5** | Auditoría profunda de `EP-01` (`ExploreScreen`, `ExploreViewModel`, `SupabaseCatalogRepository`) | **88.19%** | -1.59 pp | En `HU-04`, `ExploreScreen.kt:752` usa solo `getLastKnownLocation()` (no `getDeviceLocation()`) y `PlaceListCard` nunca muestra la distancia calculada. En `HU-01 CA-03`, `PlaceDto` no trae columna `status` (filtrado R6 delegado 100% a RLS/vista Supabase). |
| **Iteración 6** | Auditoría profunda de `EP-02` (`PlaceDetailScreen`, `RoutesScreen`, `RouteDetailScreen`) | **85.51%** | -2.68 pp | **Brecha real en `HU-09 CA-03` (0%):** `RouteStopDto.suggestedOrder` es `Int = 0` no nullable y `RouteDetailScreen` siempre numera `1..N` y titula *"Itinerario sugerido"*. Además: `HU-05 CA-04` sin deep links externos a fichas, `HU-08 CA-02` sin filtro defensivo cliente para rutas con 0 paradas, y `HU-10 CA-01` sin campo separado de contexto/aval comunitario. |
| **Iteración 7** | Auditoría de privacidad, permisos y aislamiento (`EP-03`, `AndroidManifest.xml`, `PlaceLocationMap.kt`) | **84.35%** | -1.16 pp | **Brecha real en `HU-14 CA-01` (35%):** `ExploreScreen.kt:149` y `FullScreenPlaceMap` (`PlaceLocationMap.kt:173`) disparan el diálogo nativo de permisos Android sin mostrar antes explicación de finalidad. Además se detecta que `visit-photos` es bucket público (tensión con privacidad de `EP-03`). |
| **Iteración 8** | Auditoría de transaccionalidad, idempotencia y fallos de red (`EP-04`, `SupabaseVisitRepository`) | **84.20%** | -0.15 pp | Excelente idempotencia (`getVisitForPlace` previo + `record_visit` RPC + bloqueo doble toque + diálogo con «Reintentar»). Único detalle técnico en `HU-18 CA-03`: si `uploadVisitPhoto` triunfa y la RPC `record_visit` falla, el reintento sube una foto nueva dejando la anterior huérfana en Storage. |
| **Iteración 9** | Auditoría de gamificación, colecciones y accesibilidad (`EP-05`, `CollectionScreen`, `StampDetailScreen`) | **83.48%** | -0.72 pp | **Hallazgo real en `HU-21 CA-02` (60%):** en `CollectionScreen.kt:495-507`, solo los sellos ya obtenidos abren `StampDetailScreen` y enlazan a la ficha del lugar; tocar un sello pendiente solo reproduce una animación de sacudida (*shake*) sin abrir detalle ni llevar al lugar pendiente. |
| **Iteración 10** | Reconciliación matemática CA→HU→Épica, verificación de 27 tests unitarios, evaluación aparte de `EC-01..04` y contraste con `GPI WEB` | **83.48%** | 0.00 pp | Estabilidad confirmada: todas las cifras cuadran exactamente desde los 69 CA; se fija la doble métrica (**83.48%** realista vs. **77.61%** estricto Excel v2) y el análisis de desalineación de la landing `GPI WEB`. |

---

## 4. Detalle Completo: Qué SÍ se Implementa, Dónde y en Qué Porcentaje

### EP-01 · Explorar propuestas locales de Popayán — **90.0%** (11 CA)

| HU | Prioridad | % Realista | Estado | Evidencia real en `Julianlo3/turinauta` | Desglose por CA y brechas exactas |
| --- | :---: | ---: | --- | --- | --- |
| **HU-01** Explorar lugares locales de Popayán | Alta | **95.0%** | Implementada (casi total) | `ExploreScreen.kt`, `ExploreViewModel.kt`, `SupabaseCatalogRepository.kt` | **CA-01 (100%):** muestra nombre, categoría, resumen, miniatura y abre ficha.<br>**CA-02 (100%):** estado vacío *"Aún no hay lugares publicados"*.<br>**CA-03 (85%):** el ViewModel filtra `EditorialStatus.PUBLISHED`, pero `PlaceDto` no lee columna `status` desde Supabase (depende 100% del RLS/vista de BD). |
| **HU-02** Explorar lugares por categoría | Alta | **98.3%** | Implementada | `CategoryChipsRow` en `ExploreScreen.kt`, `ExploreViewModel.onCategorySelected` + test unitario | **CA-01 (100%):** filtra exactamente por `categoryId`.<br>**CA-02 (100%):** chip *"Todos"* y botón *"Limpiar búsqueda"* restauran catálogo.<br>**CA-03 (95%):** muestra estado vacío sin mezclar otras categorías (detalle menor: el título dice *"Sin resultados para tu búsqueda"* aunque solo haya filtro de categoría). |
| **HU-03** Buscar lugar por nombre | Media | **100.0%** | Implementada | `ExploreSearchBar` en `ExploreScreen.kt`, `ExploreViewModel.onSearchQueryChange` + test unitario | **CA-01 (100%):** busca en `name` y `summary` (insensible a mayúsculas en `es-CO`) y abre ficha.<br>**CA-02 (100%):** estado vacío explicativo + botón `X` y *"Limpiar búsqueda"*. |
| **HU-04** Ver lugares más cercanos | Baja | **70.0%** | Parcial | `PlaceSortOrder.NEAREST`, `haversineDistanceMeters` (`SupabaseMappers.kt`), `ExploreScreen.kt:138-155,752` | **CA-01 (60%):** ordena por Haversine en memoria, pero usa `readLastKnownLocation()` (solo caché vieja del sistema en vez de `getDeviceLocation()`) y **no muestra la distancia** en `PlaceListCard`.<br>**CA-02 (100%):** al negar permiso, mantiene catálogo con aviso y orden Destacados/A–Z.<br>**CA-03 (50%):** muestra aviso si no obtiene ubicación, pero la tasa de fallo es artificialmente alta al no pedir un fix fresco. |

---

### EP-02 · Consultar lugares y rutas con información fiable — **89.1%** (17 CA)

| HU | Prioridad | % Realista | Estado | Evidencia real en `Julianlo3/turinauta` | Desglose por CA y brechas exactas |
| --- | :---: | ---: | --- | --- | --- |
| **HU-05** Consultar ficha de un lugar | Alta | **92.5%** | Implementada (casi total) | `PlaceDetailScreen.kt`, `PlaceDetailViewModel.kt`, `PlaceHeroMedia` | **CA-01 (100%):** muestra nombre, descripción, categoría y ubicación.<br>**CA-02 (100%):** carga imagen desde `catalog-images` con Coil.<br>**CA-03 (100%):** sin `imagePath`, usa ilustración vectorial propia `PlaceIllustration` (sin imágenes no autorizadas).<br>**CA-04 (70%):** internamente si un `placeId` fue retirado muestra *"Este lugar ya no se encuentra disponible"*, pero **no hay deep links externos** a fichas en `AndroidManifest.xml`. |
| **HU-06** Conocer condiciones de visita | Alta | **100.0%** | Implementada | `Place.displayOpeningHours` (`Place.kt:31`), `PlaceDetailScreen.kt:378-402` + test `placeWithoutOpeningHoursShowsRuleR5Fallback` | **CA-01 (100%):** muestra horario y `visitConditions` en tarjeta práctica.<br>**CA-02 (100%):** muestra exactamente **«Horario por confirmar»** cuando `openingHours` es nulo/vacío. |
| **HU-07** Ver ubicación de un lugar | Alta | **100.0%** | Implementada *(supera alcance)* | `PlaceLocationMap.kt`, `FullScreenPlaceMap`, `PlaceMapViewModel.kt`, `OsrmWalkingRouteRepository.kt` + 3 tests OSRM | **CA-01 (100%):** muestra referencia textual + mapa OSM con marcador fotográfico + pantalla completa con ruta a pie OSRM y brújula.<br>**CA-02 (100%):** sin permiso GPS, la dirección y la vista previa del mapa siguen visibles. |
| **HU-08** Explorar rutas temáticas | Alta | **90.0%** | Implementada (casi total) | `RoutesScreen.kt`, `RoutesViewModel.kt`, `SupabaseRouteRepository.kt` + test unitario | **CA-01 (100%):** lista rutas con nombre, descripción, collage visual, categorías y conteo de paradas.<br>**CA-02 (70%):** confía 100% en la vista `available_routes` de Supabase; `RoutesViewModel` no filtra `stops.isNotEmpty()` defensivamente.<br>**CA-03 (100%):** estado vacío *"Aún no hay rutas publicadas"* con botón *"Volver al catálogo"*. |
| **HU-09** Consultar lugares de una ruta | Alta | **73.8%** | Parcial | `RouteDetailScreen.kt`, `RouteDetailViewModel.kt`, `RouteStopDto` | **CA-01 (100%):** lista paradas y abre cada ficha.<br>**CA-02 (100%):** ordena por `suggestedOrder`.<br>**CA-03 (0% — brecha real):** `suggestedOrder` es `Int = 0` no nullable y la UI **siempre** rotula *"Itinerario sugerido"* y numera `1, 2, 3...`. No contempla rutas sin orden recomendado.<br>**CA-04 (95%):** `RouteDetailViewModel.kt:99` omite lugares retirados (`placesById[stop.placeId] ?: return@mapIndexedNotNull null`); detalle menor en `RoutesViewModel.kt:30` donde `maxOf(route.stops.size, stopPlaces.size)` puede sobrecontar en la tarjeta. |
| **HU-10** Comprender contexto de ruta cultural/comunitaria | Media | **90.0%** | Implementada (casi total) | `RoutesScreen.kt:328-365`, `RouteDetailScreen.kt:246-306`, `PlaceDetailScreen.kt:392-402` | **CA-01 (80%):** muestra `description` y `visitConditions` de la ruta, pero no tiene bloque editorial diferenciado de contexto cultural/comunitario ni metadato de aval.<br>**CA-02 (100%):** al abrir cualquier parada desde la ruta se muestran sus condiciones de acceso en la ficha. |

---

### EP-03 · Conservar visitas y recompensas en cuenta propia — **79.7%** (16 CA)

| HU | Prioridad | % Realista | % Estricto Excel | Estado | Evidencia real en `Julianlo3/turinauta` | Desglose por CA y brechas exactas |
| --- | :---: | ---: | ---: | --- | --- | --- |
| **HU-11** Crear una cuenta | Alta | **90.0%** | 35.0% | Implementada *(Google OAuth)* | `AuthScreen.kt`, `AuthViewModel.kt`, `SupabaseAuthRepository.kt`, `MainActivity.kt` (`turinauta://auth-callback`) + test | **CA-01/02/03 (90% realista):** al confirmar con Google OAuth, Supabase Auth crea/vincula la cuenta única por correo Google y aprovisiona `profiles`, abriendo acceso inmediato al perfil privado sin formulario manual. Se reserva 10% por falta de feedback si el usuario cancela el navegador OAuth y actualización pendiente de `R2` en el Excel. |
| **HU-12** Iniciar y cerrar sesión | Alta | **95.0%** | 50.0% | Implementada *(Google OAuth)* | `AuthViewModel.kt`, `ProfileScreen.kt:112-154`, `ProfileViewModel.signOut()`, `SupabaseAuthRepository.signOut()` + test | **CA-01 (95%):** acceso real con Google OAuth y escucha reactiva de `sessionStatus`.<br>**CA-02 (90%):** maneja errores de red/configuración con reintento; la validación de credenciales ocurre en Google.<br>**CA-03 (100%):** diálogo de confirmación + limpieza inmediata de `_currentUser`, perfil, historial y detalle de sellos al cerrar sesión. |
| **HU-13** Consultar mi perfil | Alta | **95.0%** | 95.0% | Implementada (casi total) | `ProfileScreen.kt`, `ProfileViewModel.kt`, `TurinautaNavHost.kt` + test | **CA-01 (100%):** tarjeta de identidad + contadores + accesos directos a *Historial de visitas* y *Colecciones y sellos*.<br>**CA-02 (100%):** sin sesión oculta todo dato privado y pide iniciar sesión con Google.<br>**CA-03 (85%):** la app no expone rutas parametrizadas por `userId` (consulta siempre al usuario autenticado); la garantía dura en servidor depende de RLS de Supabase. |
| **HU-14** Saber para qué se solicita un permiso opcional | Alta | **67.5%** | 67.5% | Parcial | `ExploreScreen.kt:149`, `PlaceLocationMap.kt:173`, `ConfirmVisitSheet.kt:262,477` | **CA-01 (35% — brecha real):** `ConfirmVisitSheet` sí explica antes de pedir ubicación y usa cámara/galería sin permiso `CAMERA` (via `FileProvider`/`GetContent`), pero **`ExploreScreen` ("Más cercanos") y `FullScreenPlaceMap` lanzan el popup del sistema Android directamente sin explicar antes su finalidad**.<br>**CA-02 (100%):** negar ubicación no impide explorar lugares, fichas ni rutas. |
| **HU-15** Corregir datos básicos del perfil | Baja | **0.0%** | 0.0% | **No implementada** | `ProfileScreen.kt:235` (*"solo lectura"*), `AuthRepository.kt`, `PROGRESO.md:21` | **CA-01 (0%) / CA-02 (0%):** descartada en el MVP actual; el perfil muestra `displayName`, correo y avatar de Google en modo estrictamente solo lectura. No existe formulario de edición ni método `updateProfile()`. |
| **HU-25** Consultar historial de lugares visitados | Media | **100.0%** | 100.0% | Implementada *(supera alcance)* | `VisitHistoryScreen.kt`, `VisitHistoryViewModel.kt`, `SupabaseVisitRepository.getMyVisitHistory()` + test | **CA-01 (100%):** muestra nombre, fecha formateada (`es-CO`), foto de visita, sello obtenido y enlace a ficha (y maneja fichas retiradas como *"Lugar no disponible · sello conservado"*).<br>**CA-02 (100%):** estado vacío *"Aún no tienes visitas registradas"* + CTA *"Explorar lugares"*.<br>**CA-03 (100%):** al cerrar sesión limpia de inmediato la lista y solicita volver a iniciar sesión. |

---

### EP-04 · Dejar constancia de los lugares visitados — **92.0%** (10 CA)

| HU | Prioridad | % Realista | % Estricto Excel | Estado | Evidencia real en `Julianlo3/turinauta` | Desglose por CA y brechas exactas |
| --- | :---: | ---: | ---: | --- | --- | --- |
| **HU-16** Registrar visita a un lugar | Alta | **87.5%** | 70.0% | Implementada con deuda temporal | `PlaceDetailScreen.kt`, `ConfirmVisitSheet.kt`, `VisitRegistrationViewModel.kt`, `SupabaseVisitRepository.kt` | **CA-01 (75%):** flujo completo real (foto ≤ 5 MB + GPS fresco + upload Storage + RPC `record_visit` + actualización del historial con fecha). **Penalizado 25%** porque sigue activo `TEMP_VISIT_TEST_RADIUS_METERS = 10_000` (10 km) en lugar de 200 m (`PRUEBAS_RADIO_VISITAS.md`).<br>**CA-02 (100%):** sin sesión no guarda nada y lleva a `AuthRoute`. |
| **HU-17** Conocer pasos para registrar una visita | Media | **85.0%** | 61.7% | Implementada con deuda temporal | `ConfirmVisitSheet.kt:255-571`, `VisitRegistrationViewModel.kt:19,46` | **CA-01 (85%):** hoja paso a paso muy clara (`1. Fotografía del lugar`, `2. Ubicación actual (máx. 200 m)`, `Confirmar visita`). Penalizada porque entre 200 m y 10 km la cabecera dice `máx. 200 m` mientras habilita el envío.<br>**CA-02 (70% realista / 0% estricto):** bajo la regla confirmada (foto + cercanía), valida foto (auto-compresión JPEG) y precisión GPS ≤ 150 m, pero el límite efectivo temporal es 10 km en vez de 200 m.<br>**CA-03 (100%):** botón *"Cancelar"* o cierre del modal ejecutan `reset()` sin guardar nada. |
| **HU-18** Recibir confirmación del registro | Alta | **96.7%** | 96.7% | Implementada (casi total) | `VisitResultDialog.kt`, `RecordVisitResultMapper`, `VisitRegistrationViewModel.kt` + tests unitarios | **CA-01 (100%):** diálogo `¡Visita registrada!` con sello desbloqueado y refresco automático de la ficha.<br>**CA-02 (100%):** nunca simula éxito ante error; muestra mensajes diferenciados (`VisitNetworkError`, `VisitOutOfRange`, `VisitInvalidPhoto`, `VisitUnauthenticated`) y botón *"Reintentar"*.<br>**CA-03 (90%):** idempotencia garantizada por `getVisitForPlace` + RPC + bloqueo `if (isSubmitting) return`; detalle menor: si falla la RPC tras subir foto, el reintento sube una segunda foto huérfana en `visit-photos`. |
| **HU-19** Saber si ya registré un lugar | Alta | **100.0%** | 100.0% | Implementada | `PlaceDetailScreen.kt:417-451`, `RouteDetailScreen.kt:614-637`, `SupabaseVisitRepository.kt:158-166`, `VisitResultDialog.VisitDuplicate` | **CA-01 (100%):** reemplaza botón por tarjeta *"Visita ya registrada"* (con sello obtenido) en ficha, marca parada en rutas, verifica en BD antes de subir foto y responde `VisitDuplicate` sin crear entrada nueva.<br>**CA-02 (100%):** no genera segunda recompensa. |

---

### EP-05 · Reunir recompensas y seguir colecciones — **93.8%** (8 CA)

| HU | Prioridad | % Realista | Estado | Evidencia real en `Julianlo3/turinauta` | Desglose por CA y brechas exactas |
| --- | :---: | ---: | --- | --- | --- |
| **HU-20** Recibir recompensa digital vinculada al lugar | Alta | **100.0%** | Implementada | `SupabaseVisitRepository.kt:124-128`, `VisitResultDialog.kt:83-113`, `StampDetailScreen.kt:200-210` | **CA-01 (100%):** la RPC devuelve `stamp_id`, aparece en colección y desde `StampDetailScreen` enlaza a *"Ver ficha del lugar"*.<br>**CA-02 (100%):** si falla la visita, el cliente nunca marca el sello como obtenido.<br>**CA-03 (100%):** relación única por usuario/lugar. |
| **HU-21** Distinguir recompensas obtenidas de pendientes | Alta | **83.3%** | Parcial-Alta | `CollectionScreen.kt:483-562`, `StampDetailScreen.kt`, `StampDetailViewModel.kt` + test | **CA-01 (100%):** diferencia explícita con **texto + icono** (*"Obtenida"* + `CheckCircle` vs. *"Pendiente"* + `Lock`) y `contentDescription` para TalkBack.<br>**CA-02 (60% — hallazgo real):** solo los sellos **obtenidos** abren `StampDetailScreen` y enlazan al lugar; los **pendientes** solo vibran/sacuden (`shake`) al tocarlos, impidiendo navegar al lugar pendiente desde la colección.<br>**CA-03 (90%):** con 0 recompensas muestra `0 de N sellos obtenidos (0%)` y todo como *"Pendiente"* (sin mensaje textual dedicado de 0 sellos, aunque sí tiene estado vacío si no hay colecciones). |
| **HU-22** Conocer avance en colección temática | Alta | **100.0%** | Implementada *(supera alcance)* | `CollectionScreen.kt:237-476`, `CollectionViewModel.kt`, `CollectionRoute` (`ON_RESUME` + `isActive`) + test | **CA-01 (100%):** muestra `X/Y sellos`, `%`, barra lineal por colección, progreso global y medalla gráfica `100%` al completarla.<br>**CA-02 (100%):** `CollectionRoute` recarga automáticamente al volver a la pestaña tras registrar una visita. |

---

### EP-06 · Controlar contenido piloto y avisos — **44.3%** (7 CA)

| HU | Prioridad | % Realista | Estado | Evidencia real en `Julianlo3/turinauta` | Desglose por CA y brechas exactas |
| --- | :---: | ---: | --- | --- | --- |
| **HU-23** Publicar, corregir o retirar contenido aprobado | Alta | **15.0%** | **No implementada en app** *(solo consumo)* | `SupabaseCatalogRepository`, `SupabaseRouteRepository`, `VisitHistoryScreen` (sin pantallas admin ni SQL en repo) | **CA-01 (30%):** la app consume y muestra contenido publicado en Supabase, pero no incluye flujo de publicación.<br>**CA-02 (15%) / CA-03 (15%):** refleja correcciones y retiros dinámicamente (incl. *"Lugar no disponible"*), pero sin herramienta editorial/CMS en el código auditado.<br>**CA-04 (0%):** no existe interfaz ni validación verificable en este repo que bloquee publicación por falta de campos mínimos R5. *(Nota: si el equipo gestiona esto directo en Supabase Studio/otro repo backend, no está versionado aquí).* |
| **HU-24** Avisar desde una ficha que un dato parece incorrecto | Baja | **83.3%** | Parcial-Alta | `DataReportSheet.kt`, `ReportViewModel.kt`, `SupabaseReportRepository.kt` (`submit_content_report`) + tests | **CA-01 (100%):** botón discreto en ficha, funciona **sin cuenta**, vincula `placeId` + campo (`schedule`, `location`, `description`, `other`) y confirma recepción.<br>**CA-02 (50%):** garantiza 100% que NO se publica como comentario/reseña pública, pero la **consulta de avisos por el responsable** no tiene vista en este repo (depende de consulta directa en Supabase).<br>**CA-03 (100%):** `ContentReportValidator` bloquea envío vacío/espacios y limita a 1500 caracteres con feedback claro. |

---

## 5. Funcionalidades Reales que Superan el Alcance del Excel v2

El código real en `Julianlo3/turinauta` incluye varias capacidades valiosas que **no estaban exigidas** en `HE e HU - Turinauta v2.xlsm`:

1. **Mapa interactivo OpenStreetMap + Ruta peatonal OSRM + Brújula en tiempo real:** `PlaceLocationMap.kt`, `FullScreenPlaceMap`, `PlaceMapHeading.kt`, `MapRotationGesture.kt` y `OsrmWalkingRouteRepository.kt` (distancia y tiempo caminando sin APIs de pago).
2. **Conservación explícita de sellos e historial ante fichas retiradas (resuelve Decisión D4):** `VisitRecord.placeAvailable = false` → muestra *"Lugar no disponible · Ficha retirada · sello conservado"*.
3. **Compresión automática segura de fotografías:** `ConfirmVisitSheet.kt:587-646` reescala imágenes > 1600 px y comprime iterativamente a JPEG ≤ 5 MB.
4. **Identidad visual y accesibilidad WCAG 2.2 / TalkBack:** `LaunchIntro.kt`, ilustraciones vectoriales nativas `Illustrations.kt`, medalla vectorial `100%` en colecciones completadas, objetivos táctiles ≥ 48 dp, `semantics(mergeDescendants = true)` y pantalla `AboutScreen.kt`.
5. **Suite de 27 pruebas unitarias automatizadas** cubriendo políticas de ubicación, OSRM, mappers/validadores Supabase, gestos de mapa y todos los ViewModels principales.

---

## 6. Evaluación Aparte: Colaboración Editorial (`EC-01` a `EC-04`) — **23.75%**

Estas 4 historias del Excel son principalmente **procesos editoriales, documentales y de relacionamiento con actores locales**, no pantallas de usuario final. Se evalúa únicamente el soporte técnico presente en el software:

| ID | Actor | % Soporte en Software | Situación real en los repositorios |
| --- | --- | ---: | --- |
| **EC-01** | Negocio / emprendimiento | **10.0%** | Solo existe el canal genérico `HU-24` (sin expediente de observaciones ni registro de decisiones editoriales). |
| **EC-02** | Artesano / artista / gestor | **10.0%** | El modelo `Place` carece de campos de autoría, fuente o estado de autorización de imagen; solo evita mostrar imágenes inexistentes usando ilustraciones vectoriales. |
| **EC-03** | Administrador de espacio cultural/patrimonial | **50.0%** | La app **sí soporta y muestra** `visitConditions` en `PlaceDetailScreen` y `RouteDetailScreen`, habilitando comunicar restricciones vigentes; falta el expediente/aprobación previa. |
| **EC-04** | Representante de comunidad en ruta | **25.0%** | La app muestra `route.description` y `route.visitConditions` sin afirmar avales falsos hardcodeados, pero sin campo ni expediente de aval comunitario. |

---

## 7. Contraste de Reglas (`R1`–`R6`) y Decisiones (`D1`–`D6`) del Excel

| ID | Texto en Excel v2 (*Pendiente de aprobación*) | Estado real en `Julianlo3/turinauta` | Acción recomendada sobre el Excel |
| :---: | --- | --- | --- |
| **R1** | Catálogo y rutas sin cuenta; visitas y progreso con cuenta | **Cumplida 100%** (incluso el catálogo de colecciones es visible sin cuenta). | Marcar como **Aprobada**. |
| **R2** | Acceso mediante correo y contraseña | **Sustituida por decisión de producto:** Google OAuth (`Supabase Auth`). | **Actualizar R2, HU-11 y HU-12** a Google OAuth y retirar CA de contraseña/campos vacíos. |
| **R3** | Visita básica sin exigir foto ni ubicación | **Sustituida por decisión de producto:** Foto (≤ 5 MB) + ubicación (≤ 200 m; actualmente en 10 km temporal). | **Actualizar R3, HU-16 y HU-17** a foto + cercanía ≤ 200 m, y **revertir el 10 km temporal en código**. |
| **R4** | Una visita válida y una recompensa por cuenta y lugar | **Cumplida 100%** (cliente + RPC `record_visit`). | Marcar como **Aprobada**. |
| **R5** | Ficha con nombre, descripción, categoría y ubicación; *"Horario por confirmar"* | **Cumplida 100% en lectura**; falta compuerta de validación al publicar (`HU-23 CA-04`). | Marcar como **Aprobada en app** y documentar validación en backend/editorial. |
| **R6** | Solo contenido con estado `publicado` es visible | **Delegada a backend Supabase** (RLS/vistas `places`, `available_routes`, `available_collections`); cliente no recibe columna `status`. | Marcar como **Aprobada** y verificar políticas RLS en backend. |
| **D1–D6** | Decisiones pendientes de alcance y gobierno | **D1** resuelta parcialmente (R2/R3 confirmadas); **D2** definida en BD Supabase; **D3** resuelta para cuenta Google y sellos digitales (falta formalizar política de privacidad para fotos públicas); **D4** ya resuelta en código (`placeAvailable = false` conserva sello); **D5–D6** pendientes de documentar. | Formalizar cierre de D1–D6 en la versión v3 del Excel. |

---

## 8. Contraste Complementario con la Landing Web (`GPI WEB`)

El workspace actual (`d:/Cosas/Uni/2026-2/GPI WEB`) es una **landing de distribución APK** (`Julianlo3/turinautaWEB`) con un mockup interactivo en memoria ([app.js](file:///d:/Cosas/Uni/2026-2/GPI%20WEB/app.js)), no el producto funcional. Al contrastarla con la app real se detectaron 3 desalineaciones menores:
1. **Datos del mockup:** la landing usa los 6 lugares ilustrativos originales de `SeedData.kt` (*Cocina del Barrio*, *Taller de tejido*, etc.), mientras la app real ya consume el catálogo dinámico de Supabase.
2. **Radio de visita anunciado:** [index.html](file:///d:/Cosas/Uni/2026-2/GPI%20WEB/index.html#L182) promete validación a `≤ 200 m`, lo que hoy no coincide con el cambio temporal de `10 km` activo en `VisitRegistrationViewModel.kt`.
3. **Valor agregado sin destacar:** la landing no menciona el **mapa OpenStreetMap con ruta peatonal OSRM** ni la pantalla de **detalle de sello**, que sí existen en la app real.

---

## 9. Hallazgos Críticos y Plan de Cierre Priorizado (para pasar de 83.5% a >95%)

| Prioridad | Brecha detectada en código real | Impacto en % | Acción concreta |
| :---: | --- | :---: | --- |
| **P0 (Crítico)** | `TEMP_VISIT_TEST_RADIUS_METERS = 10_000` activo en `VisitRegistrationViewModel.kt` + backend relajado (`PRUEBAS_RADIO_VISITAS.md`) | +1.7 pp (`HU-16`, `HU-17`) | Restablecer validación a `VisitRecord.MAX_VISIT_DISTANCE_METERS` (200 m) en frontend y backend, y eliminar `PRUEBAS_RADIO_VISITAS.md`. |
| **P1 (Alto)** | `HU-14 CA-01`: `ExploreScreen` y `FullScreenPlaceMap` solicitan permiso de ubicación sin diálogo explicativo previo | +1.0 pp (`HU-14`) | Mostrar un `AlertDialog` breve antes de `locationPermissionLauncher.launch(...)` explicando para qué se usa la ubicación. |
| **P1 (Alto)** | `HU-09 CA-03`: `RouteDetailScreen` siempre fuerza orden sugerido (`1..N`) incluso si la ruta no tuviera orden aprobado | +1.4 pp (`HU-09`) | Hacer `suggestedOrder: Int?` en `RouteStopDto`/`RouteStop`; cuando sea `null`, mostrar *"Paradas de la ruta"* sin numeración recomendada. |
| **P1 (Alto)** | Privacidad en `visit-photos` (bucket público `/storage/v1/object/public/visit-photos/...`) vs. propósito de `EP-03` | Riesgo privacidad | Confirmar si las fotos deben seguir siendo públicas o migrar a bucket privado con URLs firmadas (`createSignedUrl`). |
| **P2 (Medio)** | `HU-04`: `ExploreScreen` usa `getLastKnownLocation()` en vez de `getDeviceLocation()` y no muestra distancia en `PlaceListCard` | +1.3 pp (`HU-04`) | Reutilizar `getDeviceLocation(context, LocationPurpose.MAP)` y renderizar badge de distancia (`350 m` / `1.2 km`) cuando el orden sea *Más cercanos*. |
| **P2 (Medio)** | `HU-21 CA-02`: sellos pendientes en `CollectionScreen` solo vibran y no permiten abrir la ficha del lugar para planear visita | +0.6 pp (`HU-21`) | Al tocar un sello pendiente, abrir diálogo o navegar directamente a `PlaceDetailRoute(badge.placeId)` indicando cómo desbloquearlo. |
| **P2 (Medio)** | `HU-23` y `HU-24 CA-02`: falta documentar o implementar herramienta/flujo interno para gestionar catálogo y revisar reportes | +5.5 pp (`EP-06`) | Documentar el flujo oficial sobre Supabase/panel web interno o incluir un mini panel editorial con validación de campos mínimos `R5` y bandeja de `content_reports`. |
| **P3 (Bajo)** | `HU-15` (editar datos básicos del perfil — 0%) | +2.9 pp (`EP-03`) | Decidir formalmente si se elimina del alcance MVP (dado Google OAuth) o si se agrega edición de `display_name` en `profiles`. |
