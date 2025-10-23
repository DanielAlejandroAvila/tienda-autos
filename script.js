// Base de datos de autos - Array de objetos
const autosDatabase = [
    {
        id: 1,
        marca: "Toyota",
        modelo: "Corolla",
        año: 2023,
        precio: 25000,
        color: "Blanco",
        kilometraje: 0,
        tipo: "Sedán",
        transmision: "Automática"
    },
    {
        id: 2,
        marca: "Honda",
        modelo: "Civic",
        año: 2022,
        precio: 23000,
        color: "Negro",
        kilometraje: 15000,
        tipo: "Sedán",
        transmision: "Automática"
    },
    {
        id: 3,
        marca: "Ford",
        modelo: "Mustang",
        año: 2023,
        precio: 45000,
        color: "Rojo",
        kilometraje: 0,
        tipo: "Deportivo",
        transmision: "Manual"
    },
    {
        id: 4,
        marca: "BMW",
        modelo: "Serie 3",
        año: 2023,
        precio: 55000,
        color: "Azul",
        kilometraje: 0,
        tipo: "Lujo",
        transmision: "Automática"
    },
    {
        id: 5,
        marca: "Toyota",
        modelo: "RAV4",
        año: 2022,
        precio: 32000,
        color: "Gris",
        kilometraje: 20000,
        tipo: "SUV",
        transmision: "Automática"
    },
    {
        id: 6,
        marca: "Mercedes-Benz",
        modelo: "Clase C",
        año: 2023,
        precio: 65000,
        color: "Plateado",
        kilometraje: 0,
        tipo: "Lujo",
        transmision: "Automática"
    },
    {
        id: 7,
        modelo: "Sentra",
        marca: "Nissan",
        año: 2022,
        precio: 22000,
        color: "Blanco",
        kilometraje: 18000,
        tipo: "Sedán",
        transmision: "Automática"
    },
    {
        id: 8,
        marca: "Chevrolet",
        modelo: "Camaro",
        año: 2023,
        precio: 48000,
        color: "Amarillo",
        kilometraje: 0,
        tipo: "Deportivo",
        transmision: "Manual"
    }
];

// Estado global de la aplicación
let autosFiltrados = [...autosDatabase];
let filtroActual = 'todos';

// Función principal para inicializar la aplicación
const inicializarApp = () => {
    mostrarAutos(autosDatabase);
    actualizarContador(autosDatabase.length);
    configurarEventListeners();
};

// Configurar event listeners
const configurarEventListeners = () => {
    const searchInput = document.getElementById('searchInput');
    const priceRange = document.getElementById('priceRange');
    const priceValue = document.getElementById('priceValue');

    // Buscar al presionar Enter
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            buscarAutos();
        }
    });

    // Actualizar valor del rango de precios
    priceRange.addEventListener('input', () => {
        priceValue.textContent = `$${formatearPrecio(priceRange.value)}`;
    });
};

// Función para formatear precios
const formatearPrecio = (precio) => {
    return new Intl.NumberFormat('es-MX').format(precio);
};

// Función para buscar autos por marca o modelo
const buscarAutos = () => {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase().trim();
    
    if (!searchTerm) {
        mostrarTodos();
        return;
    }

    const resultados = autosDatabase.filter(auto => 
        auto.marca.toLowerCase().includes(searchTerm) || 
        auto.modelo.toLowerCase().includes(searchTerm)
    );

    autosFiltrados = resultados;
    filtroActual = 'busqueda';
    
    mostrarAutos(resultados);
    actualizarContador(resultados.length);
    actualizarTitulo(`Resultados para: "${searchTerm}"`);
};

// Función para filtrar por precio
const filtrarPorPrecio = () => {
    const precioMaximo = parseInt(document.getElementById('priceRange').value);
    
    const resultados = autosDatabase.filter(auto => auto.precio <= precioMaximo);
    
    autosFiltrados = resultados;
    filtroActual = 'precio';
    
    mostrarAutos(resultados);
    actualizarContador(resultados.length);
    actualizarTitulo(`Autos hasta $${formatearPrecio(precioMaximo)}`);
};

// Función para mostrar todos los autos
const mostrarTodos = () => {
    autosFiltrados = [...autosDatabase];
    filtroActual = 'todos';
    
    mostrarAutos(autosDatabase);
    actualizarContador(autosDatabase.length);
    actualizarTitulo('Todos nuestros autos');
    document.getElementById('searchInput').value = '';
};

// Función para resetear filtros
const resetearFiltros = () => {
    document.getElementById('searchInput').value = '';
    document.getElementById('priceRange').value = 100000;
    document.getElementById('priceValue').textContent = '$100,000';
    mostrarTodos();
};

// Función para mostrar autos en el DOM
const mostrarAutos = (autos) => {
    const container = document.getElementById('autosContainer');
    
    if (autos.length === 0) {
        container.innerHTML = `
            <div class="no-results">
                <h3>No se encontraron autos que coincidan con tu búsqueda</h3>
                <p>Intenta con otros términos o ajusta los filtros</p>
            </div>
        `;
        return;
    }

    const autosHTML = autos.map(auto => crearCardAuto(auto)).join('');
    container.innerHTML = autosHTML;
};

// Función para crear el HTML de cada card de auto
const crearCardAuto = (auto) => {
    return `
        <div class="auto-card">
            <div class="auto-image">
                🚗
            </div>
            <div class="auto-info">
                <div class="auto-marca">${auto.marca} ${auto.modelo}</div>
                <div class="auto-modelo">${auto.año} • ${auto.color}</div>
                <div class="auto-precio">$${formatearPrecio(auto.precio)}</div>
                <ul class="auto-details">
                    <li>📏 Tipo: ${auto.tipo}</li>
                    <li>⚙️ Transmisión: ${auto.transmision}</li>
                    <li>🛣️ Kilometraje: ${formatearPrecio(auto.kilometraje)} km</li>
                </ul>
            </div>
        </div>
    `;
};

// Función para actualizar el contador de resultados
const actualizarContador = (cantidad) => {
    document.getElementById('resultsCount').textContent = 
        `${cantidad} auto${cantidad !== 1 ? 's' : ''} encontrado${cantidad !== 1 ? 's' : ''}`;
};

// Función para actualizar el título de resultados
const actualizarTitulo = (titulo) => {
    document.getElementById('resultsTitle').textContent = titulo;
};

// Función para encontrar un auto por ID (usando find)
const encontrarAutoPorId = (id) => {
    return autosDatabase.find(auto => auto.id === id);
};

// Función para obtener autos por marca (usando filter)
const obtenerAutosPorMarca = (marca) => {
    return autosDatabase.filter(auto => 
        auto.marca.toLowerCase() === marca.toLowerCase()
    );
};

// Función para obtener autos por tipo (usando filter)
const obtenerAutosPorTipo = (tipo) => {
    return autosDatabase.filter(auto => 
        auto.tipo.toLowerCase() === tipo.toLowerCase()
    );
};

// Función para obtener el auto más caro (usando reduce)
const obtenerAutoMasCaro = () => {
    return autosDatabase.reduce((max, auto) => 
        auto.precio > max.precio ? auto : max
    );
};

// Función para obtener el auto más económico (usando reduce)
const obtenerAutoMasEconomico = () => {
    return autosDatabase.reduce((min, auto) => 
        auto.precio < min.precio ? auto : min
    );
};

// Función para obtener precios promedio por marca (usando map y reduce)
const obtenerPrecioPromedioPorMarca = () => {
    const marcas = [...new Set(autosDatabase.map(auto => auto.marca))];
    
    return marcas.map(marca => {
        const autosMarca = autosDatabase.filter(auto => auto.marca === marca);
        const promedio = autosMarca.reduce((sum, auto) => sum + auto.precio, 0) / autosMarca.length;
        
        return {
            marca: marca,
            promedioPrecio: Math.round(promedio),
            cantidad: autosMarca.length
        };
    });
};

// Inicializar la aplicación cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', inicializarApp);

// Exportar funciones para uso en consola (debugging)
window.tiendaAutos = {
    buscarAutos,
    filtrarPorPrecio,
    mostrarTodos,
    resetearFiltros,
    encontrarAutoPorId,
    obtenerAutosPorMarca,
    obtenerAutosPorTipo,
    obtenerAutoMasCaro,
    obtenerAutoMasEconomico,
    obtenerPrecioPromedioPorMarca,
    getAutos: () => autosDatabase
};