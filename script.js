/**
 * Conversor de Moneda USD
 * Autor: Leila Ruiz
 * Utiliza ExchangeRate API para obtener tasas de cambio en tiempo real
 */

// Función principal para convertir moneda
async function convertir() {
    const monto = document.getElementById("monto").value;
    const resultado = document.getElementById("resultado");

    // Validación del monto ingresado
    if (!monto || monto <= 0) {
        mostrarError("Por favor ingrese un monto válido mayor a 0.");
        return;
    }

    // Mostrar mensaje de carga
    resultado.innerHTML = `
        <p style="text-align: center;">
            <span style="font-size: 2em;">⏳</span><br>
            Obteniendo tasas de cambio actualizadas...
        </p>
    `;
    resultado.classList.add('show');
    resultado.classList.remove('error');

    // Configuración de la API
    const API_KEY = "866862b0f2ff818d6d8bdfd8";
    const url = `https://v6.exchangerate-api.com/v6/${API_KEY}/latest/USD`;

    try {
        // Realizar petición a la API
        const respuesta = await fetch(url);
        const datos = await respuesta.json();

        // Verificar si la respuesta fue exitosa
        if (datos.result !== "success") {
            mostrarError("Error al obtener los datos de la API. Intente nuevamente.");
            return;
        }

        // Obtener tasas de conversión
        const tasaPYG = datos.conversion_rates.PYG; // Guaraníes paraguayos
        const tasaARS = datos.conversion_rates.ARS; // Peso argentino
        const tasaBRL = datos.conversion_rates.BRL; // Real brasileño

        // Calcular valores convertidos
        const valorPYG = monto * tasaPYG;
        const valorARS = monto * tasaARS;
        const valorBRL = monto * tasaBRL;

        // Mostrar resultados
        resultado.innerHTML = `
            <p>💵 <strong>USD ${parseFloat(monto).toLocaleString('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</strong> equivale a:</p>
            <ul>
                <li>
                    🇵🇾 <strong>Guaraníes paraguayos (PYG):</strong><br>
                    ₲ ${valorPYG.toLocaleString('es-PY', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </li>
                <li>
                    🇦🇷 <strong>Peso argentino (ARS):</strong><br>
                    $ ${valorARS.toLocaleString('es-AR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </li>
                <li>
                    🇧🇷 <strong>Real brasileño (BRL):</strong><br>
                    R$ ${valorBRL.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </li>
            </ul>
            <p style="margin-top: 15px; font-size: 0.9em; color: #666; text-align: center;">
                📅 Última actualización: ${new Date(datos.time_last_update_unix * 1000).toLocaleString('es-ES')}
            </p>
        `;
        resultado.classList.add('show');
        resultado.classList.remove('error');

    } catch (error) {
        // Manejo de errores de conexión
        mostrarError("❌ Error al conectar con el servidor. Verifique su conexión a internet.");
        console.error("Error en la petición:", error);
    }
}

// Función para mostrar mensajes de error
function mostrarError(mensaje) {
    const resultado = document.getElementById("resultado");
    resultado.innerHTML = `<p style="text-align: center; font-weight: bold;">${mensaje}</p>`;
    resultado.classList.add('show', 'error');
}

// Permitir conversión al presionar Enter
document.addEventListener('DOMContentLoaded', function() {
    const inputMonto = document.getElementById('monto');
    
    if (inputMonto) {
        inputMonto.addEventListener('keypress', function(event) {
            if (event.key === 'Enter') {
                convertir();
            }
        });
    }
});
