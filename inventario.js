const cuerpo = document.querySelector('#cuerpo');
const suma = document.querySelector('#suma');

// Crea una fila con celdas editables
function crearFila(nombre = '', cantidad = '', precio = '') {
  const tr = document.createElement('tr');
  tr.innerHTML = `
    <td class="num"></td>
    <td><input type="text"></td>
    <td><input type="number" min="0"></td>
    <td><input type="number" min="0" step="0.01"></td>
    <td class="total"></td>
    <td><button>✕</button></td>`;
  const [n, c, p] = tr.querySelectorAll('input');
  n.value = nombre;
  c.value = cantidad;
  p.value = precio;
  return tr;
}

// Numera las filas, calcula cada total, suma todo y guarda en el navegador
function calcular() {
  let total = 0;

  [...cuerpo.rows].forEach((tr, i) => {
    const [nombre, cantidad, precio] = [...tr.querySelectorAll('input')].map(x => x.value);
    const subtotal = cantidad * precio;

    tr.cells[0].textContent = i + 1;
    tr.cells[4].textContent = '$' + subtotal.toFixed(2);
    total += subtotal;

    localStorage.setItem('nombre' + i, nombre);
    localStorage.setItem('cantidad' + i, cantidad);
    localStorage.setItem('precio' + i, precio);
  });

  suma.textContent = '$' + total.toFixed(2);
  localStorage.setItem('filas', cuerpo.rows.length);
}

// Datos guardados; si no hay, se cargan unos de ejemplo
const filas = localStorage.getItem('filas');

if (filas === null) {
  cuerpo.append(crearFila('Arroz 1 kg', 20, 28));
  cuerpo.append(crearFila('Frijol 1 kg', 15, 36.5));
  cuerpo.append(crearFila('Azucar 1 kg', 4, 30));
  cuerpo.append(crearFila('Aceite 1 L', 12, 42));
  cuerpo.append(crearFila('Leche 1 L', 3, 27));
} else {
  for (let i = 0; i < filas; i++) {
    cuerpo.append(crearFila(
      localStorage.getItem('nombre' + i),
      localStorage.getItem('cantidad' + i),
      localStorage.getItem('precio' + i)
    ));
  }
}
calcular();

// Al escribir en una celda se recalcula todo
cuerpo.addEventListener('input', calcular);

// Boton ✕: borra su fila
cuerpo.addEventListener('click', e => {
  if (e.target.tagName === 'BUTTON') {
    e.target.closest('tr').remove();
    calcular();
  }
});

// Boton + Agrega una fila
document.querySelector('#agregar').addEventListener('click', () => {
  const fila = crearFila();
  cuerpo.append(fila);
  calcular();
  fila.querySelector('input').focus();
});
