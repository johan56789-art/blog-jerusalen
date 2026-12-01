// Lógica de Autoevaluación en el Cliente (JavaScript ES6+)
document.addEventListener('DOMContentLoaded', () => {
  const formulario = document.getElementById('form-evaluacion');
  const btnReiniciar = document.getElementById('btn-reiniciar');
  const panelResultado = document.getElementById('resultado-final');

  const respuestasCorrectas = {
    p1: {
      valor: 'b',
      explicacion: 'Correcto: El nuevo shéquel israelí (ILS) es la moneda oficial de Israel.'
    },
    p2: {
      valor: 'c',
      explicacion: 'Correcto: El dominio geográfico de nivel superior de Israel es .il.'
    },
    p3: {
      valor: 'a',
      explicacion: 'Correcto: Jerusalén se sitúa en los montes de Judea, entre el mar Mediterráneo y el mar Muerto.'
    },
    p4: {
      valor: 'b',
      explicacion: 'Correcto: Israel utiliza el huso horario estándar UTC+2 (IST).'
    },
    p5: {
      valor: 'a',
      explicacion: 'Correcto: La Ciudad Vieja está dividida en los barrios judío, musulmán, cristiano y armenio.'
    }
  };

  formulario.addEventListener('submit', (evento) => {
    evento.preventDefault();

    let puntaje = 0;
    const totalPreguntas = Object.keys(respuestasCorrectas).length;
    let sinResponder = 0;

    Object.entries(respuestasCorrectas).forEach(([clave, datos]) => {
      const seleccion = formulario.querySelector(`input[name="${clave}"]:checked`);
      const feedbackEl = document.getElementById(`fb-${clave}`);
      const grupoEl = document.getElementById(`grupo-${clave}`);

      feedbackEl.classList.remove('feedback-correcto', 'feedback-incorrecto');

      if (!seleccion) {
        sinResponder++;
        feedbackEl.textContent = '⚠ Por favor selecciona una opción para esta pregunta.';
        feedbackEl.classList.add('feedback-incorrecto');
        grupoEl.style.borderColor = '#c53030';
        return;
      }

      if (seleccion.value === datos.valor) {
        puntaje++;
        feedbackEl.textContent = `✔ ${datos.explicacion}`;
        feedbackEl.classList.add('feedback-correcto');
        grupoEl.style.borderColor = '#1e7e34';
      } else {
        feedbackEl.textContent = `✘ Incorrecto. ${datos.explicacion.replace('Correcto: ', '')}`;
        feedbackEl.classList.add('feedback-incorrecto');
        grupoEl.style.borderColor = '#c53030';
      }
    });

    if (sinResponder > 0) {
      panelResultado.hidden = false;
      panelResultado.style.borderLeftColor = '#c53030';
      panelResultado.style.backgroundColor = '#fff5f5';
      panelResultado.innerHTML = `
        <h3>Evaluación Incompleta</h3>
        <p>Te faltan <strong>${sinResponder}</strong> pregunta(s) por responder. Completa todas las opciones para calcular tu nota final.</p>
      `;
      return;
    }

    const porcentaje = Math.round((puntaje / totalPreguntas) * 100);
    const aprobado = puntaje >= 4;

    panelResultado.hidden = false;
    panelResultado.style.borderLeftColor = aprobado ? '#1e7e34' : '#b8860b';
    panelResultado.style.backgroundColor = aprobado ? '#f0fff4' : '#fffff0';
    panelResultado.innerHTML = `
      <h3>Resultado Final: ${puntaje} / ${totalPreguntas} (${porcentaje}%)</h3>
      <p>${aprobado
        ? '¡Excelente dominio técnico y cultural sobre Jerusalén, capital de Israel!'
        : 'Buen intento. Revisa la ficha geográfica en la página de Inicio e inténtalo nuevamente.'}</p>
    `;
  });

  btnReiniciar.addEventListener('click', () => {
    formulario.reset();
    panelResultado.hidden = true;
    Object.keys(respuestasCorrectas).forEach((clave) => {
      const feedbackEl = document.getElementById(`fb-${clave}`);
      const grupoEl = document.getElementById(`grupo-${clave}`);
      feedbackEl.textContent = '';
      feedbackEl.classList.remove('feedback-correcto', 'feedback-incorrecto');
      grupoEl.style.borderColor = '#cbd5e0';
    });
  });
});