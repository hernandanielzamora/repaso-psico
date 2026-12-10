"use client";

import { useState } from "react";
import type { Question } from "@/data";
import { metodoLessons, metodoQuestions, metodoRecipes, metodoUnits } from "@/content/metodo";
import { buildSession } from "@/lib/study";

export function MetodoGuide({ onStart }: { onStart: (bank: Question[], context?: string) => void }) {
  const [goal, setGoal] = useState("observar");
  const [groups, setGroups] = useState("dos");
  const [paired, setPaired] = useState("no");
  const advice = goal === "observar" ? "Elegí la medida por lo que registrás: cantidad de episodios → frecuencia; parte del total → proporción; espera desde el estímulo → latencia; tiempo de conducta activa → duración; coincidencia entre jueces → acuerdo o kappa."
    : goal === "asociar" ? "Si preguntan si dos variables cuantitativas varían juntas, pensá en correlación. Para predecir una VD desde varios predictores, el apunte propone regresión múltiple. Revisá tipo de relación y supuestos; asociación y predicción no prueban causalidad."
    : goal === "muestrear" ? "Si piden mantener la proporción de cada estrato: cupo = tamaño del estrato / tamaño de la población × tamaño de la muestra. Después seleccioná dentro de cada estrato."
    : goal === "ajustar" ? "Si la pregunta propone comparar grupos ajustando por una medida previa pertinente, revisá covarianza (ANCOVA). El ajuste requiere supuestos y no elimina automáticamente selección ni otras amenazas."
    : groups === "factorial" ? `Dos o más factores cruzados → ANOVA factorial; ${paired === "si" ? "identificá qué factores son de medidas repetidas y cuáles entre grupos para elegir el modelo" : "si todos son entre participantes, el modelo debe reflejar esos factores"}. Examiná efectos principales e interacción.`
    : `${groups === "dos" ? `Dos condiciones → t de Student para muestras ${paired === "si" ? "relacionadas" : "independientes"}` : `Tres o más condiciones de un factor → ANOVA ${paired === "si" ? "de medidas repetidas" : "entre grupos"}`}, en el caso paramétrico apropiado. Revisá escala de la VD, distribución, variabilidad y dependencia antes de elegir. El número de medias por sí solo no alcanza.`;

  return <div className="space-y-8">
    <section className="panel space-y-5" aria-labelledby="ruta-metodo">
      <p className="eyebrow">Comprender · reconocer · resolver · recuperar</p>
      <h2 id="ruta-metodo" className="text-3xl">Tu recorrido de Método</h2>
      <p className="max-w-3xl leading-7">Empezá por una ficha del bloque, explicala sin mirar y pasá a los ejercicios. Antes de calcular, escribí qué te piden, qué datos tenés y en qué unidades vas a responder. Cerrá con una interpretación y revisá lo que quedó pendiente.</p>
      <div className="flex flex-wrap gap-3">
        <button className="button button-primary" onClick={() => onStart(buildSession(metodoQuestions.filter((q) => q.type === "choice"), 11), "Método · reconocimiento de conceptos y diseños")}>Practicar reconocimiento →</button>
        <button className="button button-secondary" onClick={() => onStart(metodoQuestions.filter((q) => q.calculation), "Método · 10 ejercicios guiados de cálculo")}>Practicar cálculos →</button>
        <button className="button button-secondary" onClick={() => onStart(metodoQuestions.filter((q) => q.type === "case-study"), "Método · caso integrador")}>Resolver un caso integrador →</button>
      </div>
      <p className="text-sm leading-6 text-[#526056]">Las pistas son orientaciones para aprender a decidir. En los contrastes estadísticos también importan los supuestos, la escala de medida y la estructura del diseño.</p>
    </section>
    <section className="panel space-y-5" aria-labelledby="que-calculo">
      <p className="eyebrow">Leé la consigna antes de elegir una fórmula</p>
      <h2 id="que-calculo" className="text-3xl">¿Qué cálculo o análisis me piden?</h2>
      <label className="block font-bold" htmlFor="metodo-goal">¿Qué busca la consigna?<select id="metodo-goal" value={goal} onChange={(event) => setGoal(event.target.value)}>
        <option value="observar">Registrar conducta o acuerdo entre observadores</option><option value="muestrear">Distribuir una muestra por estratos</option><option value="comparar">Comparar medias de una VD cuantitativa</option><option value="asociar">Relacionar variables o predecir puntuaciones</option><option value="ajustar">Comparar ajustando por una medida previa</option>
      </select></label>
      {goal === "comparar" && <div className="grid gap-5 sm:grid-cols-2">
        <label className="block font-bold" htmlFor="metodo-groups">Condiciones y factores<select id="metodo-groups" value={groups} onChange={(event) => setGroups(event.target.value)}><option value="dos">Un factor, dos condiciones</option><option value="tres">Un factor, tres o más condiciones</option><option value="factorial">Dos o más factores cruzados</option></select></label>
        <label className="block font-bold" htmlFor="metodo-paired">¿Se repiten o emparejan las personas?<select id="metodo-paired" value={paired} onChange={(event) => setPaired(event.target.value)}><option value="no">No: personas distintas e independientes</option><option value="si">Sí: mismas personas o pares relacionados</option></select></label>
      </div>}
      <p role="status" className="rounded-2xl bg-[#e7edf4] p-5 leading-7">{advice}</p>
      <p className="text-sm text-[#526056]">Mapa didáctico a partir de pp. 49–63 y 67–71. Si hay datos agrupados por aulas, varios factores o supuestos incumplidos, necesitás contemplarlos en el modelo. Restar medias y contrastar su significación son tareas diferentes.</p>
      <details><summary className="cursor-pointer font-bold">Ver recetas, pistas y errores frecuentes</summary><div className="mt-5 grid gap-4 md:grid-cols-2">{metodoRecipes.map((recipe) => <article key={recipe.id} className="min-w-0 rounded-2xl border border-[#ded9cf] p-5">
        <h3 className="text-xl">{recipe.title}</h3><p className="mt-3 leading-7"><strong>Reconocelo por:</strong> {recipe.cue}</p><p className="mt-3 leading-7">{recipe.rule}</p><p className="mt-3 text-sm leading-6"><strong>Error frecuente:</strong> {recipe.trap}</p><button className="button button-secondary mt-4" onClick={() => onStart(metodoQuestions.filter((q) => q.id === `metodo-calculo-${recipe.id}`), `Método · ${recipe.title}`)}>Practicar: {recipe.title} →</button>
      </article>)}</div></details>
    </section>
    <section aria-labelledby="fichas-metodo">
      <h2 id="fichas-metodo" className="mb-3 text-3xl">Fichas para estudiar todo el resumen</h2>
      <p className="mb-5 text-sm leading-6 text-[#526056]">Once bloques con conceptos, diferencias clave y acceso al repaso oral. Las páginas corresponden al PDF; la organización sigue sus temas. La nota de p. 66 dice que falta la unidad 9, pero el archivo sí incorpora cuasi experimentación en pp. 67–71.</p>
      <div className="space-y-3">{metodoLessons.map((lesson) => {
        const unit = metodoUnits.find((item) => item.id === lesson.unit)!;
        return <details key={lesson.unit} className="panel"><summary className="cursor-pointer text-xl">{unit.name}<span className="mt-1 block text-sm text-[#526056]">pp. {unit.pages.join("–")} · {lesson.concepts.length} fichas</span></summary>
          <div className="mt-5 space-y-5">{lesson.concepts.map((concept) => <article key={concept.title}><h3 className="font-bold">{concept.title}</h3><p className="mt-2 leading-7 text-[#526056]">{concept.text}</p><p className="mt-1 text-xs text-[#526056]">Referencia: pp. {concept.pages.join("–")}</p></article>)}
            <p className="rounded-xl bg-[#fff0d7] p-4 leading-7"><strong>No los confundas:</strong> {lesson.trap}</p>
            <button className="button button-secondary" onClick={() => onStart(metodoQuestions.filter((q) => q.unit === lesson.unit && q.type === "flashcard"), `Método · repaso oral · ${unit.name}`)}>Repasar este bloque sin mirar →</button>
          </div>
        </details>;
      })}</div>
    </section>
  </div>;
}
