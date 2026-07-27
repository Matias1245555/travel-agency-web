document.addEventListener('DOMContentLoaded', function() {
    const searchForm = document.getElementById('search-form');
    const resultadosSection = document.getElementById('resultados');
    const resultadosLista = document.getElementById('resultados-lista');

    const vuelosSimulados = [
        {
            aerolinea: 'Aerolineas Mexicanas',
            origen: 'Ciudad de Mexico',
            destino: 'Cancun',
            fecha: '2026-08-15',
            precio: 450,
            duracion: '2h 30min'
        },
        {
            aerolinea: 'Vuelos Express',
            origen: 'Ciudad de Mexico',
            destino: 'Cancun',
            fecha: '2026-08-15',
            precio: 520,
            duracion: '2h 15min'
        },
        {
            aerolinea: 'Aerolineas del Caribe',
            origen: 'Ciudad de Mexico',
            destino: 'Punta Cana',
            fecha: '2026-08-15',
            precio: 680,
            duracion: '4h 00min'
        },
        {
            aerolinea: 'Vuelos Sudamericanos',
            origen: 'Ciudad de Mexico',
            destino: 'Lima',
            fecha: '2026-08-15',
            precio: 550,
            duracion: '4h 30min'
        },
        {
            aerolinea: 'Aerolineas Colombianas',
            origen: 'Ciudad de Mexico',
            destino: 'Cartagena',
            fecha: '2026-08-15',
            precio: 490,
            duracion: '3h 45min'
        }
    ];

    searchForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const origen = document.getElementById('origen').value;
        const destino = document.getElementById('destino').value;
        const fechaIda = document.getElementById('fecha-ida').value;

        const resultadosFiltrados = vuelosSimulados.filter(vuelo =>
            vuelo.origen.toLowerCase().includes(origen.toLowerCase()) ||
            vuelo.destino.toLowerCase().includes(destino.toLowerCase())
        );

        mostrarResultados(resultadosFiltrados.length > 0 ? resultadosFiltrados : vuelosSimulados);
    });

    function mostrarResultados(vuelos) {
        resultadosLista.innerHTML = '';

        vuelos.forEach(vuelo => {
            const vueloElement = document.createElement('div');
            vueloElement.className = 'resultado-item';
            vueloElement.innerHTML = `
                <div class="resultado-info">
                    <h4>${vuelo.aerolinea}</h4>
                    <p>${vuelo.origen} → ${vuelo.destino}</p>
                    <p>Fecha: ${vuelo.fecha} | Duracion: ${vuelo.duracion}</p>
                </div>
                <div class="resultado-precio">
                    <p class="precio">$${vuelo.precio} USD</p>
                    <button class="btn-reservar" onclick="reservarVuelo('${vuelo.aerolinea}', ${vuelo.precio})">Reservar</button>
                </div>
            `;
            resultadosLista.appendChild(vueloElement);
        });

        resultadosSection.classList.remove('hidden');
        resultadosSection.scrollIntoView({ behavior: 'smooth' });
    }

    window.reservarVuelo = function(aerolinea, precio) {
        alert(`Reservando vuelo con ${aerolinea} por $${precio} USD.\n\nEsta funcionalidad estara disponible proximamente.`);
    };

    const fechaIdaInput = document.getElementById('fecha-ida');
    const fechaVueltaInput = document.getElementById('fecha-vuelta');

    fechaIdaInput.addEventListener('change', function() {
        fechaVueltaInput.min = this.value;
    });
});