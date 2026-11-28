# Finanzas en la landing — revisión local, 28/11/2026

Rama: `codex/landing-finance-story`. Vista de revisión: http://127.0.0.1:3392/descubrir.html#finanzas.

## Composición y decisión editorial

La landing ya tenía galería, beneficios, confirmación de reserva, WhatsApp, Clientes/Equipo, identidad, IAtry, demos, planes y preguntas frecuentes. Clientes y Equipo repetían información del bloque de beneficios; Comunicación aparecía tanto en la galería como en su propio laboratorio.

Se reemplazó el bloque repetido de Clientes/Equipo por una historia financiera: **Atendé tu día. Terminá con claridad.** La galería conserva cuatro pantallas: Finanzas ocupa el lugar de la captura duplicada de Comunicación, cuyo laboratorio permanece intacto. El historial y la coordinación de equipo siguen presentes en los beneficios. Se mantiene la cantidad de grandes secciones, las fuentes y la composición editorial de ATRY.

La historia muestra el trabajo durante el día y una revisión final acompañada por IAtry. Explica cobros, gastos, pagos parciales, descuentos, pendientes, apertura y cierre. Distingue un servicio completado de dinero efectivamente recibido. Las tres preguntas nuevas quedan colapsadas en las FAQ, sin añadir otro bloque de tarjetas.

## Veracidad comercial

- `supabase/migrations/202611270001_finance_core.sql`: Finanzas y Caja habilitadas en todos los planes; varias cajas en Pro. No se modificó esta migración.
- `frontend/react/src/iatry/v3/production-policy.ts`: herramientas publicadas para el propietario en Individual, Negocio y Pro; estadísticas desde Negocio. Se retiró la antigua descripción de piloto restringido.
- Las escrituras admitidas siguen requiriendo datos, permisos, revisión y confirmación. El cierre financiero utiliza su recorrido específico. No se anuncian cobros autónomos por chat, pasarelas, conciliación bancaria, comisiones financieras ni exportaciones financieras inexistentes.
- Precios, cupos, límites de profesionales, correos y restricciones comerciales de Panamá conservados. La referencia a exportaciones de Pro continúa siendo la existente del producto, sin presentarla como exportación financiera.

## Demo: producto real con datos ficticios

`FinanceStory` carga `FinanceDemo` solo al abrirlo. Reutiliza **CashCloseout**, su modelo monetario, selección, formularios, transiciones, vista previa y validaciones reales.

La dependencia de borradores se puede inyectar; el producto conserva por defecto su almacenamiento y comportamiento anteriores. La demo utiliza un Map nuevo por apertura. No lee borradores privados ni conserva respuestas al cerrar o recargar. El adaptador público solamente responde lecturas locales del ejemplo y rechaza cualquier transporte inesperado. La confirmación final muestra un resultado simulado, sin enviar un comando.

El ejemplo incluye tres trabajos, dos profesionales, un pago parcial previo, efectivo y transferencia, y una caja abierta. Cambia moneda, precios de ejemplo y zona horaria según Uruguay o Panamá. El aviso de demostración permanece visible durante el recorrido. Las consultas y operaciones del producto no cambiaron.

Las dos capturas comerciales nuevas provienen de la aplicación nativa y una base efímera creada por `landing-finance-captures.cjs`. Son WebP, 1280×720 y 1280×900. La captura general utiliza zoom de navegador al 80 % para mostrar completo el resumen, sin cortar importes. No contienen datos de negocios reales.

## Diseño y accesibilidad

Se aplicó Apple Design: jerarquía, divulgación progresiva, foco de teclado, objetivos táctiles, composición adaptable y movimiento opcional. La demo mantiene la identidad y estados de IAtry, con animación de selección y transiciones nativas. El CTA intercambia dos mensajes de la misma acción; el efecto no se exige en pantallas táctiles ni con movimiento reducido.

Se corrigieron colisiones de estilos entre FAQ/editorial y controles del producto, limitando los estilos al contenedor de la demo. Se comprobó visualmente escritorio y móvil. Las imágenes de evidencia están en `evidence/2026-11-28/`.

## Validación completada

- `npm run build`: TypeScript y compilación correctos. Persisten los avisos de directivas `use client` de la dependencia de movimiento, sin error de compilación.
- `npm run test:react`: suite completa correcta.
- `npm run test:finance-closeout`: regresiones del modelo y transacciones locales correctas, incluyendo descuentos, cortesías, recuperación, permisos e idempotencia.
- `node scripts/react/iatry-landing-test.cjs`: identidad, capacidades comerciales, datos ficticios, aislamiento y presupuesto de carga. Entrada de landing: aproximadamente 21 KB gzip; el cierre se carga bajo demanda.
- `node scripts/react/landing-finance-browser.cjs`: archivos compilados, Chrome y WebKit; anchos 320, 375, 390, 430, 768 y 1440, y orientación horizontal 844×390. UYU/USD, pagos parciales, transferencia, servicio extra, gasto, importes exactos, pausa y recuperación, regreso que invalida consentimiento y confirmación final explícita. Sin llamadas API ni escrituras de borradores en almacenamiento web. También interacción táctil, ajuste de texto al 200 %, movimiento reducido, foco y contraste calculado >= 4.5 para texto secundario y acción principal.
- `node scripts/react/finance-closeout-browser.cjs`: cierre dentro del producto sin regresiones; confirmación atómica local, recuperación de respuesta perdida, estados de Agenda preservados y tamaños de modal correctos en ambos motores.
- `git diff --check`: correcto.

Las antiguas pruebas de congelación total de texto y orden de enlaces se actualizaron para comprobar contratos comerciales y destinos que siguen vigentes tras la reorganización solicitada. No se relajaron permisos ni validaciones del producto. La ampliación se comprobó con ajuste de texto móvil; un zoom CSS de todo el documento no se trató como equivalente de la ampliación del navegador. No se realizaron pruebas físicas de iPhone/PWA ni VoiceOver.

## Entrega

Disponible únicamente en local. Sin push, despliegue, migración remota ni cambios en Supabase. Los ensayos previos y sus borradores se conservaron.
