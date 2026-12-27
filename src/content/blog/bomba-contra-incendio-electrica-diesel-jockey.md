---
title: "Bomba contra incendio: eléctrica, diésel y jockey, cuál necesitas"
seoTitle: "Bomba contra incendio: eléctrica, diésel o jockey"
description: "Qué hace cada bomba contra incendio, cuándo conviene eléctrica o diésel, qué pide la NFPA 20 y cada cuánto se prueba según la NFPA 25. Con datos para cotizar."
pubDate: 2026-12-26
updatedDate: 2026-12-26
author: "INPROSEG"
category: "Instalación de Sistemas CI"
tags: ["bomba contra incendio", "bomba jockey", "bomba diésel", "NFPA 20", "NFPA 25"]
image:
  url: "/images/productos/tipos/bomba-ci.avif"
  alt: "Bomba contra incendio de carcasa partida con motor eléctrico sobre base metálica"
---

Un cuarto de bombas contra incendio suele tener dos o tres equipos: una **bomba principal**, eléctrica o diésel, que entrega el agua durante el incendio; una **bomba jockey**, pequeña, que mantiene la presión de la red el resto del tiempo; y, en algunos proyectos, una **bomba de respaldo**. La eléctrica conviene cuando el suministro de energía es confiable. La diésel, cuando no lo es o cuando el proyecto pide respaldo.

Lo que define el modelo es el caudal y la presión del cálculo hidráulico, no los caballos de fuerza.

## Qué hace cada bomba

| Bomba | Función | ¿Combate el incendio? | Energía |
|---|---|---|---|
| Principal eléctrica | Entrega el caudal y la presión de diseño | Sí | Red eléctrica, con fuente alterna si hace falta |
| Principal diésel | Igual que la eléctrica, sin depender de la red | Sí | Motor diésel, baterías y tanque propios |
| Jockey | Repone fugas pequeñas y conserva la presión | No | Red eléctrica |

La secuencia normal es sencilla. La jockey arranca cuando la presión baja un poco y se detiene al recuperarla. Si se abre un rociador o una manguera, la jockey no alcanza, la presión sigue cayendo y entonces arranca la principal.

## Bomba principal eléctrica o diésel

La eléctrica ocupa menos espacio, no almacena combustible y es más sencilla de mantener. Su punto débil es evidente: si se va la luz durante el incendio, se detiene, salvo que exista una fuente alterna prevista en el diseño.

La diésel es independiente de la red eléctrica, y eso tiene un costo en el cuarto de bombas: ventilación, escape al exterior, baterías con cargador y tanque de combustible. La referencia de la NFPA 20 para el tanque es de un galón por cada HP del motor, cerca de 5 litros por kW, más un margen para expansión y sedimentos.

| Pregunta | Si la respuesta es sí |
|---|---|
| ¿El suministro eléctrico falla con frecuencia? | Diésel, o eléctrica con fuente alterna confiable |
| ¿El sitio está aislado o sin acometida suficiente? | Diésel |
| ¿El cuarto está en sótano y sin ventilación? | Eléctrica, o reubicar el cuarto |
| ¿La aseguradora pide respaldo? | Principal y respaldo, según el proyecto |

## Por qué no se compra por caballos de fuerza

Dos bombas de la misma potencia pueden entregar caudales y presiones muy distintos. La NFPA 20 evalúa la **curva** de la bomba en tres puntos:

- **Caudal cero:** la presión no debe pasar del 140 % de la nominal.
- **Caudal nominal, 100 %:** la bomba entrega la presión de placa.
- **Caudal al 150 %:** conserva por lo menos el 65 % de la presión nominal.

Ejemplo: una bomba de 500 gpm a 100 psi debe poder dar 750 gpm con al menos 65 psi, y a caudal cero no debe pasar de 140 psi. Una bomba para agua de servicio con los mismos HP no tiene por qué cumplir esa curva.

El caudal y la presión salen de la [memoria de cálculo hidráulico](/blog/memoria-calculo-hidraulico-rociadores-nfpa-13/), que suma lo que piden los rociadores y las mangueras del área más exigente.

## Cómo se ajusta la bomba jockey

La jockey trabaja siempre por encima de la principal. Un ejemplo de secuencia, que el proyecto debe ajustar a su red:

1. La jockey se detiene a 125 psi.
2. La jockey arranca a 115 psi.
3. La bomba principal arranca a 110 psi.
4. La bomba de respaldo, si existe, arranca a 100 psi.

Si la jockey arranca muchas veces al día, no necesita ser más grande: la red tiene una fuga o una válvula de retención que no cierra. Una jockey sobrada puede incluso ocultar el problema, porque alcanza a sostener la presión de un rociador abierto y retrasa el arranque de la principal.

## Qué más lleva el cuarto de bombas

- **Un controlador para cada bomba.** El de la principal es específico para servicio contra incendio, no un arrancador común.
- **Válvulas con posición visible.** Las [válvulas OS&Y](/productos/sistemas-ci/valvula-osy-nfpa-20/) dejan ver si están abiertas y se supervisan desde el panel de alarma.
- **Medición de flujo.** Un cabezal de pruebas o un medidor permite hacer la prueba anual sin improvisar.
- **Reserva de agua.** La bomba no crea agua: la cisterna debe cubrir la duración que marque el diseño.

## Cada cuánto se prueba una bomba contra incendio

La NFPA 25 separa la prueba sin flujo, en la que se arranca la bomba y se observa, de la prueba anual con flujo.

| Prueba | Diésel | Eléctrica |
|---|---|---|
| Sin flujo | Cada semana, 30 minutos como mínimo | Cada mes en la mayoría de los casos, 10 minutos como mínimo |
| Con flujo | Cada año | Cada año |

Algunas eléctricas se prueban cada semana, por ejemplo las que protegen edificios de gran altura. Confirma la edición que aplica a tu proyecto y a tu póliza, porque las frecuencias han cambiado con el tiempo.

En la prueba anual se comparan los resultados con la curva original. Si la bomba ya no llega a su caudal o a su presión, hay que buscar la causa antes de que el sistema se necesite.

## Datos para cotizar una bomba contra incendio

1. Caudal y presión de la memoria de cálculo.
2. Tensión eléctrica disponible y confiabilidad del suministro.
3. Tipo de succión: cisterna superficial, cisterna por debajo de la bomba o red municipal.
4. Medidas del cuarto y ventilación, si será diésel.
5. Si la aseguradora pide equipo listado UL o aprobado FM.

Con esos datos se comparan la [bomba principal eléctrica](/productos/sistemas-ci/bomba-principal-electrica-20hp/), la [bomba diésel](/productos/sistemas-ci/bomba-diesel-emergencia-ci/) y la [bomba jockey](/productos/sistemas-ci/bomba-jockey-ci-5hp/) sobre la misma base. Si vas a comparar fabricantes, revisa la guía de [marcas de bombas contra incendio](/blog/marcas-bombas-contra-incendio-ul-fm/). Si todavía no tienes cálculo, el servicio de [instalación de sistemas contra incendio](/servicios/instalacion-sistemas-ci/) parte del plano y del uso del inmueble.

## Preguntas frecuentes

### ¿Una bomba jockey puede trabajar sola?

No como protección contra incendio. Conserva la presión, pero no entrega el caudal que piden rociadores o mangueras.

### ¿Es obligatorio tener bomba eléctrica y diésel?

No en todos los casos. Depende de la confiabilidad de la energía, del riesgo, del reglamento local y de lo que pida la aseguradora. Hay proyectos correctos con una sola bomba principal.

### ¿Puedo usar una bomba de agua común?

No es recomendable. Una bomba para servicio contra incendio cumple una curva específica, tiene su propio controlador y se prueba en conjunto con él.

### ¿Quién puede hacer la prueba sin flujo?

Personal capacitado de mantenimiento, con un procedimiento y una bitácora. La prueba anual con flujo requiere instrumentos y experiencia, y suele encargarse a un especialista.

## Fuentes

- [NFPA — pruebas semanales o mensuales sin flujo de bombas contra incendio](https://www.nfpa.org/news-blogs-and-articles/blogs/2022/09/09/weekly-or-monthly-no-flow-churn-tests-of-fire-pumps)
- [NFPA 20 — instalación de bombas estacionarias](https://www.nfpa.org/codes-and-standards/nfpa-20-standard-development/20)
- [NFPA 25 — inspección, prueba y mantenimiento](https://www.nfpa.org/codes-and-standards/nfpa-25-standard-development/25)
