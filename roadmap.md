# Roadmap
- [x] Apertura adelantada ES/EN al 15 de noviembre, 17:15 Madrid; 6 pruebas/23 aserciones, ambos botones pulsados con destinos reales correctos y build OK; disponible en vista previa, sin publicar cambios pendientes.
- [x] Home: sección Especial ASU26 ES/EN con ambas portadas completas; servidor valida estreno 2026-11-15T17:00:00Z y enlaces por edición; 6 pruebas/19 aserciones y vistas 1280/390/320, actualización sin recarga simulada, build OK; sin publicar.
- [x] Especial ASU26: enlaces privados ES/EN configurados, host Aflip autorizado; 6 pruebas/22 aserciones, bloqueo real de ambos botones y rutas antes de 2026-11-15T17:00:00Z y destinos HTTP 200; build OK. Publicación pendiente de autorización.
- [x] Revisar exclusivamente límites ES/EN: hoy 0 traducciones/0 intentos; ventana móvil 24 h en UTC, incluye intentos fallidos; llamada al RPC reservado al servidor corregida tras autorización editorial y errores separados del cupo; 17 pruebas pasan y build OK, sin IA, escrituras de datos ni publicación. Generación real no ejecutada para preservar traducciones.
- [x] Internacionalización premium ES/EN: auditoría y plan aprobados
- [~] Bloques ES/EN disponibles completados y verificados; ampliación editorial fuera de noticias pendiente de decisión y autorización, sin publicar ni aprobar los tres borradores
- [x] Finalización incremental disponible: reutilización secuencial por versión, subtítulos/entradillas, buscador y relacionadas, textos TV/consentimiento/territorios, fichas de eventos EN y QA dirigido (17 pruebas + navegador); informe en .lovable/es-en-finalization-verification.md; sin migraciones, IA masiva ni publicación
- [ ] Expansión editorial fuera de noticias (bloqueado: no existe flujo de aprobación para entrevistas independientes, piezas especiales, revista/PDF ni descripciones administrables; necesita decisión de arquitectura y autorización)
- [x] Retirar «Condiciones de uso» de la sección Páginas legales y navegación pública, preservando documento y consentimiento existente
- [x] ES/EN bloque 1: seguridad y versiones corregidas; 25 comprobaciones de reglas y reversión aisladas superadas; la migración compartida se aplicó antes de verificar la reversión (incidencia de secuencia documentada)
- [x] ES/EN bloque 2: páginas principales, selector accesible a 1280/390, preferencia de entrada, noticia y filtros conservados; solo vista previa
- [~] ES/EN bloques 3–4: noticias de portada/listados/hubs/relacionadas usan versiones aprobadas; textos secundarios TV, pie y fichas de eventos completados; piezas editoriales fuera de noticias necesitan flujo propio autorizado, sin publicar
- [x] Header: logo un 25 % más grande, más margen lateral y vertical, responsive comprobado a 1280/390, sin publicar
- [x] Corrección responsive móvil: logotipo ya no se corta a 320/375/390/430 (margen 12 px, tamaño proporcional, lemas ocultos solo bajo 375 px); auditoría de 8 páginas a 320/390/768 sin desbordamiento horizontal; build OK, sin publicar
- [x] ES/EN bloque 5: SEO de 24 páginas principales comprobado, 27 pruebas dirigidas y revisión 1280/390 superadas; informe entregado con límites de cobertura
- [x] Transición posterior a ASU26: analizar TV, administración, archivo histórico y sincronización; preparar plan detallado
- [x] Implementar transición posterior a ASU26: TV compartida, gestor, archivo, conservación; 52 pruebas de permisos y 13 unitarias, flujo temporal autenticado y móvil/ordenador verificados
- [ ] Publicar transición TV/ASU26 (bloqueado: autorización expresa; estados globales ya aplicados al backend compartido)
- [ ] Cierre definitivo de sincronización ASU26 (bloqueado: resultados definitivos sin certificar y autorización separada; no desactivada)
- [x] Seguridad: permisos editoriales, archivos y suspensión corregidos; 52 comprobaciones autenticadas y borrador→revisión en pantalla verificados, sin acceder al Admin ni publicar
- [x] Francia: página, navegación, gestión existente y sitemap; publicado en rollerzone.es y comprobado en ordenador y móvil
- [ ] Francia: creación y edición verificadas en Admin (bloqueado: no acceder a la cuenta del usuario)
- [x] Evento tv_play en Rollerzone TV (solo con consentimiento Analíticas)
- [x] Secretos GA4 guardados; clave válida
- [x] GA4 conectado y leyendo datos reales; tv_play llega a GA4
- [x] Panel Admin → Estadísticas
- [ ] Revisión en pantalla del panel de Estadísticas (bloqueado: MFA)
- [ ] Registrar dimensión personalizada stream_title en GA4 (usuario)
- [ ] Revisión visual del editor de noticias (bloqueado: MFA)
- [ ] Lista de noticias antiguas candidatas a General (tras revisión visual)
- [x] Especial ASU26 como hub dinámico (calendario, TV, resultados, medallero, noticias, tarjetas)
- [ ] Vincular las 5 noticias ASU26 existentes al especial (espera visto bueno)
- [ ] Publicar las 4 fichas ocultas de la Selección (decisión del usuario)
- [x] PDF resultados: códigos de sanción sin interpretaciones; «Clasificación final» en una línea; prueba y categoría discretas en páginas 2+ (preview, sin publicar)
- [ ] Descarga pública PDF en resultados ASU26 y archivo histórico (pendiente de autorización)

- [x] Piloto EN: Marine, Chevi y Ecuador guardados como borradores sin aprobación; fidelidad revisada, español conservado, selector/SEO y presentación probados con límites explícitos; textos completos e informe entregados
- [ ] Publicación bilingüe (bloqueado: revisión y autorización del usuario; tres borradores sin aprobar; revisión completa Admin no ejecutada sin usar su cuenta)
- [ ] Certificar afirmaciones deportivas del piloto (bloqueado: fuente federativa para homologación del récord, 4:25.880 del relevo Ecuador y antecedentes 2024/2025; no cambiar el original ni inventar datos)

## Fase 0 — Protección del calendario (aprobada con condiciones)
- [x] Respaldo previo completo (40 eventos + relaciones) y script de reversión
- [x] Migración: archived_at/archived_by, event_change_log, trigger historial, bloqueo de borrado
- [x] Admin Eventos: archivar/restaurar, filtro archivadas, panel historial
- [x] Filtrar archivadas en las 11 consultas públicas
- [x] Verificaciones: 40 intactas, restaurar conserva publicación/destacado, historial solo cambios reales, borrado bloqueado, VeloPro/Vensport intactos
- [x] Informe final (sin publicar)
- [ ] Pendiente: revisión visual del usuario en Admin (MFA) y autorización para publicar
- [ ] Fase 1 (bandeja de propuestas): NO iniciar sin autorización
- [x] Desactivar crons ASU26/VeloPro, informe ahorro
- [x] Bloque Heyzine (iframe) en editor de noticias

## Documentos PDF de noticias
- [x] Almacenamiento privado existente verificado: 50 MB, solo PDF, lectura ligada a noticias y operaciones protegidas; sin cambiar permisos
- [x] Conectar el editor general y territorial y las noticias ES/EN a los adjuntos existentes; opción «Documentos adjuntos (PDF)» bajo el artículo
- [x] 4 pruebas de validación y 6 comprobaciones de pantalla con PDF simulados: selección múltiple/títulos/eliminación pendiente, visor/páginas/zoom/descarga/cierre ES/EN a 1280/390; build OK, entrega anónima inexistente 404; sin publicación
- [ ] Subida, sustitución y eliminación reales de PDF guardados en Admin (espera prueba del usuario: no acceder a su cuenta); publicación solo tras autorización
