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
  const datos = [];

  [...cuerpo.rows].forEach((tr, i) => {
    const [nombre, cantidad, precio] = [...tr.querySelectorAll('input')].map(x => x.value);
    const subtotal = cantidad * precio;

    tr.cells[0].textContent = i + 1;
    tr.cells[4].textContent = '$' + subtotal.toFixed(2);
    total += subtotal;
    datos.push({ nombre, cantidad, precio });
  });

  suma.textContent = '$' + total.toFixed(2);
  localStorage.setItem('inventario-tabla', JSON.stringify(datos));
}

// Datos guardados; si no hay, se cargan unos de ejemplo
const guardado = JSON.parse(localStorage.getItem('inventario-tabla')) || [
  { nombre: 'Arroz 1 kg', cantidad: 20, precio: 28 },
  { nombre: 'Frijol 1 kg', cantidad: 15, precio: 36.5 },
  { nombre: 'Azucar 1 kg', cantidad: 4, precio: 30 },
  { nombre: 'Aceite 1 L', cantidad: 12, precio: 42 },
  { nombre: 'Leche 1 L', cantidad: 3, precio: 27 }
];
guardado.forEach(d => cuerpo.append(crearFila(d.nombre, d.cantidad, d.precio)));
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

// Boton + Agregar fila
document.querySelector('#agregar').addEventListener('click', () => {
  const fila = crearFila();
  cuerpo.append(fila);
  calcular();
  fila.querySelector('input').focus();
});
