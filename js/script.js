let dinero = 0;
let movimientos = [];
const saldo = document.getElementById('saldo');
const listaMovimientos = document.getElementById('movimientos');
const inputRetirar = document.getElementById('retiro-input');
const btnRetirar = document.getElementById('retirar-btn');
const btnLimpiar = document.getElementById('limpiar-btn');
document.addEventListener('DOMContentLoaded', function() {
    cargarDatos();
    actualizarPantalla();
    const botonesMonedas = document.querySelectorAll('.moneda-btn');
    for (let i = 0; i < botonesMonedas.length; i++) {
        botonesMonedas[i].addEventListener('click', function() {
            const valor = parseInt(this.getAttribute('data-valor'));
            meterDinero(valor);
        });
    }
    btnRetirar.addEventListener('click', sacarDinero);
    btnLimpiar.addEventListener('click', limpiarTodo);
});
function meterDinero(cantidad) {
    dinero = dinero + cantidad;
    let movimiento = {
        tipo: 'entrada',
        cantidad: cantidad,
        fecha: new Date().toLocaleString()
    };
    movimientos.push(movimiento);
    guardarDatos();
    actualizarPantalla();
    alert('Agregaste $' + cantidad + ' a tu alcancía');
}
function sacarDinero() {
    let cantidad = parseInt(inputRetirar.value);
    if (isNaN(cantidad) || cantidad <= 0) {
        alert('Escribe una cantidad válida');
        return;
    }
    if (cantidad > dinero) {
        alert('No tienes tanto dinero guardado');
        return;
    }
    dinero = dinero - cantidad;
    let movimiento = {
        tipo: 'salida',
        cantidad: cantidad,
        fecha: new Date().toLocaleString()
    };
    movimientos.push(movimiento);
    guardarDatos();
    actualizarPantalla();
    inputRetirar.value = '';
    alert('Sacaste $' + cantidad + ' de tu alcancía');
}
function actualizarPantalla() {
    saldo.textContent = '$' + dinero;
    listaMovimientos.innerHTML = '';
    if (movimientos.length === 0) {
        listaMovimientos.innerHTML = '<p>No hay movimientos todavía</p>';
        return;
    }
    for (let i = movimientos.length - 1; i >= 0; i--) {
        let mov = movimientos[i];
        let div = document.createElement('div');
        div.className = 'movimiento ' + mov.tipo;
        let signo = mov.tipo === 'entrada' ? '+' : '-';
        let texto = mov.tipo === 'entrada' ? 'Depositado' : 'Retirado';
        div.innerHTML = `
            <div>
                <strong>${texto}</strong>
                <br>
                <small>${mov.fecha}</small>
            </div>
            <div>
                <strong>${signo} $${mov.cantidad}</strong>
            </div>
        `;
        listaMovimientos.appendChild(div);
    }
}
function guardarDatos() {
    localStorage.setItem('miAlcanciaDinero', dinero);
    localStorage.setItem('miAlcanciaMovimientos', JSON.stringify(movimientos));
}
function cargarDatos() {
    let dineroGuardado = localStorage.getItem('miAlcanciaDinero');
    let movimientosGuardados = localStorage.getItem('miAlcanciaMovimientos');
    if (dineroGuardado) {
        dinero = parseInt(dineroGuardado);
    }
    if (movimientosGuardados) {
        movimientos = JSON.parse(movimientosGuardados);
    }
}
function limpiarTodo() {
    if (confirm('¿Estás seguro de borrar todo el historial?')) {
        movimientos = [];
        guardarDatos();
        actualizarPantalla();
        alert('Historial borrado');
    }
}