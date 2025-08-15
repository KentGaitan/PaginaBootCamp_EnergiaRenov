// Datos para el gráfico de barras (Energías en Colombia)
const labels = ['Hidroeléctrica', 'Térmica', 'Eólica'];
const datosGrafico = [70, 25, 5]; // Datos ficticios en porcentajes

const data = {
  labels: labels,
  datasets: [{
    label: 'Uso de Energías en Colombia (%)',
    backgroundColor: ['#007BFF', '#FFA07A', '#28a745'],
    borderColor: 'rgba(0,0,0,0)',
    data: datosGrafico,
  }]
};

const config = {
  type: 'bar',
  data: data,
  options: {}
};

// Grafico
window.onload = function() {
    const miGrafico = new Chart(
        document.getElementById('miGrafico'),
        config
    );
};

// Calculadora
function calcularConsumo() {
    const consumoMensualInput = document.getElementById('consumoMensual');
    const resultadoDiv = document.getElementById('resultadoCalculadora');
    
    let consumoMensual = parseFloat(consumoMensualInput.value);

    if (isNaN(consumoMensual) || consumoMensual <= 0) {
        resultadoDiv.style.display = 'block';
        resultadoDiv.innerHTML = '<p>Por favor, ingresa un valor válido.</p>';
        return;
    }

    const consumoAnual = consumoMensual * 12;
    const factorEmisionCO2 = 0.23; // kg CO2 por kWh
    const emisionesCO2Anual = (consumoAnual * factorEmisionCO2).toFixed(2);

    resultadoDiv.style.display = 'block';
    resultadoDiv.innerHTML = `
        <p>Tu consumo anual de energía sería de **${consumoAnual.toFixed(2)} kW**.</p>
        <p>Esto produce aproximadamente **${emisionesCO2Anual} kg de CO2** al año.</p>
        <p>¡Elige energía solar para reducir tu huella de carbono! 🌱</p>
    `;
}

// Funcion carga de archivo
function cargarCSV() {
    
    const rutaArchivo = 'datos.csv'; 
    const tabla = document.getElementById('tabla-datos').getElementsByTagName('tbody')[0];
    
    fetch(rutaArchivo)
        .then(response => response.text())
        .then(data => {
            const filas = data.split('\n');
            filas.forEach((fila, index) => {
                // Saltar la fila de encabezados si existe
                if (index === 0) return; 

                const celdas = fila.split(',');
                if (celdas.length >= 3) {
                    const nuevaFila = tabla.insertRow();
                    nuevaFila.insertCell(0).textContent = celdas[0]; // País
                    nuevaFila.insertCell(1).textContent = celdas[1]; // Consumo kW
                    nuevaFila.insertCell(2).textContent = celdas[2]; // Emisiones CO2 kg
                }
            });
        })
        .catch(error => console.error('Error al cargar el CSV:', error));
}

// Cargar CSV al inicio
document.addEventListener('DOMContentLoaded', cargarCSV);