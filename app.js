// app.js

function valor(name) {
  const seleccionado = document.querySelector('input[name="' + name + '"]:checked');
  return seleccionado ? parseInt(seleccionado.value, 10) : 0;
}

document.addEventListener('DOMContentLoaded', () => {
  const btnCalcular = document.getElementById('btnCalcular');
  const btnReset = document.getElementById('btnReset');

  btnCalcular.addEventListener('click', calcularResultados);
  btnReset.addEventListener('click', () => {
    const res = document.getElementById('resultados');
    if (res) res.style.display = 'none';
  });
});

function calcularResultados() {
  for (let i = 1; i <= 18; i++) {
    if (!document.querySelector('input[name="q' + i + '"]:checked')) {
      alert("Por favor, responde a todas las preguntas antes de calcular los resultados.");
      return;
    }
  }

  const t1 = valor("q1")  + valor("q2");
  const t2 = valor("q3")  + valor("q4");
  const t3 = valor("q5")  + valor("q6");
  const t4 = valor("q7")  + valor("q8");
  const t5 = valor("q9")  + valor("q10");
  const t6 = valor("q11") + valor("q12");
  const t7 = valor("q13") + valor("q14");
  const t8 = valor("q15") + valor("q16");
  const t9 = valor("q17") + valor("q18");

  const puntuaciones = [
    { tipo: 1, puntos: t1 },
    { tipo: 2, puntos: t2 },
    { tipo: 3, puntos: t3 },
    { tipo: 4, puntos: t4 },
    { tipo: 5, puntos: t5 },
    { tipo: 6, puntos: t6 },
    { tipo: 7, puntos: t7 },
    { tipo: 8, puntos: t8 },
    { tipo: 9, puntos: t9 }
  ];

  puntuaciones.sort((a, b) => b.puntos - a.puntos);
  const principal = puntuaciones[0];

  // Redirige pasando el tipo principal en la query string
  window.location.href = "resultados.html?tipo=" + principal.tipo;
}
