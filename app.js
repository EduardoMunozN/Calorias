// Estado de la aplicación
let estado = {
    usuario: {
        peso: 0,
        estatura: 0,
        edad: 0,
        sexo: 'hombre',
        actividad: 1.55,
        objetivo: null,
        tmb: 0,
        caloriasObjetivo: 0,
        proteinaObjetivo: 0,
        carbosObjetivo: 0,
        grasasObjetivo: 0
    },
    comidasHoy: {
        desayuno: [],
        almuerzo: [],
        cena: [],
        snack: []
    },
    totalesHoy: {
        calorias: 0,
        proteina: 0,
        carbohidratos: 0,
        grasas: 0
    },
    alimentoSeleccionado: null,
    tabActual: 'genericos',
    alimentosPersonalizados: []
};

// Cargar datos guardados
function cargarDatosGuardados() {
    const datosGuardados = localStorage.getItem('caloriasApp');
    if (datosGuardados) {
        const datos = JSON.parse(datosGuardados);

        // Verificar si es el mismo día
        const hoy = new Date().toDateString();
        if (datos.fecha === hoy) {
            estado = { ...estado, ...datos.estado };

            // Si ya hay datos de usuario, ir al dashboard
            if (estado.usuario.objetivo) {
                mostrarPaso('step-dashboard');
                actualizarDashboard();
                renderizarComidas();
            }
        } else {
            // Nuevo día, mantener datos de usuario pero reiniciar comidas
            if (datos.estado.usuario.objetivo) {
                estado.usuario = datos.estado.usuario;
                estado.alimentosPersonalizados = datos.estado.alimentosPersonalizados || [];
                mostrarPaso('step-dashboard');
                actualizarDashboard();
            }
        }
    }
}

// Guardar datos
function guardarDatos() {
    const datos = {
        fecha: new Date().toDateString(),
        estado: estado
    };
    localStorage.setItem('caloriasApp', JSON.stringify(datos));
}

// Navegación entre pasos
function mostrarPaso(pasoId) {
    document.querySelectorAll('.step').forEach(step => {
        step.classList.remove('active');
    });
    document.getElementById(pasoId).classList.add('active');
}

// Paso 1: Guardar datos personales
function guardarDatosPersonales() {
    const peso = parseFloat(document.getElementById('peso').value);
    const estatura = parseFloat(document.getElementById('estatura').value);
    const edad = parseInt(document.getElementById('edad').value);
    const sexo = document.getElementById('sexo').value;
    const actividad = parseFloat(document.getElementById('actividad').value);

    if (!peso || !estatura || !edad) {
        alert('Por favor, completa todos los campos');
        return;
    }

    estado.usuario.peso = peso;
    estado.usuario.estatura = estatura;
    estado.usuario.edad = edad;
    estado.usuario.sexo = sexo;
    estado.usuario.actividad = actividad;

    // Calcular TMB (Tasa Metabólica Basal) con fórmula Mifflin-St Jeor
    if (sexo === 'hombre') {
        estado.usuario.tmb = (10 * peso) + (6.25 * estatura) - (5 * edad) + 5;
    } else {
        estado.usuario.tmb = (10 * peso) + (6.25 * estatura) - (5 * edad) - 161;
    }

    mostrarPaso('step-objetivo');
}

// Paso 2: Seleccionar objetivo
function seleccionarObjetivo(objetivo) {
    // Remover selección anterior
    document.querySelectorAll('.objetivo-card').forEach(card => {
        card.classList.remove('selected');
    });

    // Agregar selección actual
    event.currentTarget.classList.add('selected');

    estado.usuario.objetivo = objetivo;

    // Calcular calorías según objetivo
    let caloriasMantenimiento = estado.usuario.tmb * estado.usuario.actividad;

    switch(objetivo) {
        case 'deficit':
            estado.usuario.caloriasObjetivo = Math.round(caloriasMantenimiento - 500);
            break;
        case 'mantenimiento':
            estado.usuario.caloriasObjetivo = Math.round(caloriasMantenimiento);
            break;
        case 'bulking':
            estado.usuario.caloriasObjetivo = Math.round(caloriasMantenimiento + 400);
            break;
    }

    // Calcular macros según objetivo
    calcularMacrosObjetivo();

    // Guardar y mostrar dashboard
    guardarDatos();

    setTimeout(() => {
        mostrarPaso('step-dashboard');
        actualizarDashboard();
        cargarAlimentos();
    }, 300);
}

// Calcular macros objetivo
function calcularMacrosObjetivo() {
    const peso = estado.usuario.peso;
    const calorias = estado.usuario.caloriasObjetivo;
    const objetivo = estado.usuario.objetivo;

    // Proteína: 1.6-2.2g por kg según objetivo
    let proteinaPorKg;
    switch(objetivo) {
        case 'deficit':
            proteinaPorKg = 2.2; // Más proteína para preservar músculo
            break;
        case 'mantenimiento':
            proteinaPorKg = 1.8;
            break;
        case 'bulking':
            proteinaPorKg = 2.0;
            break;
    }

    estado.usuario.proteinaObjetivo = Math.round(peso * proteinaPorKg);

    // Grasas: 25-30% de calorías
    const caloriasGrasa = calorias * 0.25;
    estado.usuario.grasasObjetivo = Math.round(caloriasGrasa / 9);

    // Carbohidratos: el resto
    const caloriasProteina = estado.usuario.proteinaObjetivo * 4;
    const caloriasCarbs = calorias - caloriasProteina - caloriasGrasa;
    estado.usuario.carbosObjetivo = Math.round(caloriasCarbs / 4);
}

// Actualizar dashboard
function actualizarDashboard() {
    // Badge de objetivo
    const badge = document.getElementById('user-objetivo-badge');
    badge.textContent = estado.usuario.objetivo.charAt(0).toUpperCase() + estado.usuario.objetivo.slice(1);
    badge.className = `badge ${estado.usuario.objetivo}`;

    // Calorías
    document.getElementById('calorias-objetivo').textContent = estado.usuario.caloriasObjetivo;
    document.getElementById('calorias-consumidas').textContent = estado.totalesHoy.calorias;

    // Círculo de progreso
    const porcentaje = Math.min((estado.totalesHoy.calorias / estado.usuario.caloriasObjetivo) * 100, 100);
    document.getElementById('circle-progress').setAttribute('stroke-dasharray', `${porcentaje}, 100`);

    // Macros objetivos
    document.getElementById('protein-objetivo').textContent = estado.usuario.proteinaObjetivo;
    document.getElementById('carbs-objetivo').textContent = estado.usuario.carbosObjetivo;
    document.getElementById('fat-objetivo').textContent = estado.usuario.grasasObjetivo;

    // Macros actuales
    document.getElementById('protein-actual').textContent = Math.round(estado.totalesHoy.proteina);
    document.getElementById('carbs-actual').textContent = Math.round(estado.totalesHoy.carbohidratos);
    document.getElementById('fat-actual').textContent = Math.round(estado.totalesHoy.grasas);

    // Barras de progreso
    const proteinPct = Math.min((estado.totalesHoy.proteina / estado.usuario.proteinaObjetivo) * 100, 100);
    const carbsPct = Math.min((estado.totalesHoy.carbohidratos / estado.usuario.carbosObjetivo) * 100, 100);
    const fatPct = Math.min((estado.totalesHoy.grasas / estado.usuario.grasasObjetivo) * 100, 100);

    document.getElementById('protein-bar').style.width = `${proteinPct}%`;
    document.getElementById('carbs-bar').style.width = `${carbsPct}%`;
    document.getElementById('fat-bar').style.width = `${fatPct}%`;
}

// Cargar alimentos en la lista
function cargarAlimentos() {
    renderizarListaAlimentos();
}

function renderizarListaAlimentos() {
    const lista = document.getElementById('food-list');
    const busqueda = document.getElementById('buscar-alimento').value.toLowerCase();

    let alimentos = [];

    if (estado.tabActual === 'procesados') {
        alimentos = [...alimentosDB.procesados, ...estado.alimentosPersonalizados];
    } else {
        alimentos = alimentosDB[estado.tabActual] || [];
    }

    // Filtrar por búsqueda
    if (busqueda) {
        alimentos = alimentos.filter(a => a.nombre.toLowerCase().includes(busqueda));
    }

    lista.innerHTML = alimentos.map((alimento, index) => `
        <div class="food-item" onclick="seleccionarAlimento('${estado.tabActual}', ${index}, '${alimento.nombre}')">
            <span class="food-item-name">${alimento.nombre}</span>
            <span class="food-item-cal">${alimento.calorias} kcal/${alimento.porcion}${alimento.unidad}</span>
        </div>
    `).join('');
}

// Cambiar tab de alimentos
function cambiarTab(tab) {
    estado.tabActual = tab;

    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.currentTarget.classList.add('active');

    document.getElementById('buscar-alimento').value = '';
    renderizarListaAlimentos();
    cancelarSeleccion();
}

// Filtrar alimentos
function filtrarAlimentos() {
    renderizarListaAlimentos();
}

// Seleccionar alimento
function seleccionarAlimento(categoria, index, nombre) {
    let alimentos;
    if (categoria === 'procesados') {
        alimentos = [...alimentosDB.procesados, ...estado.alimentosPersonalizados];
    } else {
        alimentos = alimentosDB[categoria];
    }

    estado.alimentoSeleccionado = alimentos.find(a => a.nombre === nombre);

    document.getElementById('selected-food-name').textContent = estado.alimentoSeleccionado.nombre;
    document.getElementById('food-input').classList.remove('hidden');

    // Configurar unidad por defecto
    const unidadSelect = document.getElementById('unidad');
    unidadSelect.value = estado.alimentoSeleccionado.unidad;

    // Configurar cantidad por defecto
    document.getElementById('cantidad').value = estado.alimentoSeleccionado.porcion;

    actualizarPreview();
}

// Cancelar selección
function cancelarSeleccion() {
    estado.alimentoSeleccionado = null;
    document.getElementById('food-input').classList.add('hidden');
}

// Actualizar preview de macros
function actualizarPreview() {
    if (!estado.alimentoSeleccionado) return;

    const cantidad = parseFloat(document.getElementById('cantidad').value) || 0;
    const unidad = document.getElementById('unidad').value;
    const alimento = estado.alimentoSeleccionado;

    // Calcular factor según la cantidad y porción base
    let factor;
    if (unidad === 'unidad' || unidad === 'porcion') {
        factor = cantidad; // Multiplicar por número de unidades
    } else {
        factor = cantidad / 100; // Para gramos/ml, calcular por 100g base
        // Ajustar si el alimento tiene porción diferente
        if (alimento.porcion !== 100) {
            factor = cantidad / alimento.porcion;
        }
    }

    document.getElementById('preview-cal').textContent = Math.round(alimento.calorias * factor);
    document.getElementById('preview-prot').textContent = (alimento.proteina * factor).toFixed(1);
    document.getElementById('preview-carb').textContent = (alimento.carbohidratos * factor).toFixed(1);
    document.getElementById('preview-fat').textContent = (alimento.grasas * factor).toFixed(1);
}

// Event listener para cantidad
document.getElementById('cantidad')?.addEventListener('input', actualizarPreview);
document.getElementById('unidad')?.addEventListener('change', actualizarPreview);

// Agregar alimento a la comida
function agregarAlimento() {
    if (!estado.alimentoSeleccionado) return;

    const cantidad = parseFloat(document.getElementById('cantidad').value) || 0;
    const unidad = document.getElementById('unidad').value;
    const comidaTipo = document.getElementById('comida-tipo').value;
    const alimento = estado.alimentoSeleccionado;

    // Calcular macros
    let factor;
    if (unidad === 'unidad' || unidad === 'porcion') {
        factor = cantidad;
    } else {
        factor = cantidad / alimento.porcion;
    }

    const itemComida = {
        nombre: alimento.nombre,
        cantidad: cantidad,
        unidad: unidad,
        calorias: Math.round(alimento.calorias * factor),
        proteina: parseFloat((alimento.proteina * factor).toFixed(1)),
        carbohidratos: parseFloat((alimento.carbohidratos * factor).toFixed(1)),
        grasas: parseFloat((alimento.grasas * factor).toFixed(1))
    };

    // Agregar a la comida correspondiente
    estado.comidasHoy[comidaTipo].push(itemComida);

    // Actualizar totales
    estado.totalesHoy.calorias += itemComida.calorias;
    estado.totalesHoy.proteina += itemComida.proteina;
    estado.totalesHoy.carbohidratos += itemComida.carbohidratos;
    estado.totalesHoy.grasas += itemComida.grasas;

    // Guardar y actualizar UI
    guardarDatos();
    actualizarDashboard();
    renderizarComidas();
    cancelarSeleccion();

    // Ocultar tips si estaban visibles
    document.getElementById('tips-section').classList.add('hidden');
}

// Renderizar comidas del día
function renderizarComidas() {
    const tipos = ['desayuno', 'almuerzo', 'cena', 'snack'];

    tipos.forEach(tipo => {
        const container = document.getElementById(`meal-${tipo}`);
        const subtotal = document.getElementById(`subtotal-${tipo}`);

        const comidas = estado.comidasHoy[tipo];

        if (comidas.length === 0) {
            container.innerHTML = '<p style="color: var(--text-secondary); font-size: 0.9rem; padding: 10px;">Sin alimentos agregados</p>';
            subtotal.textContent = '0 kcal';
        } else {
            container.innerHTML = comidas.map((item, index) => `
                <div class="meal-item">
                    <div class="meal-item-info">
                        <span class="meal-item-name">${item.nombre}</span>
                        <span class="meal-item-details">${item.cantidad} ${item.unidad} | P: ${item.proteina}g C: ${item.carbohidratos}g G: ${item.grasas}g</span>
                    </div>
                    <div class="meal-item-macros">
                        <span class="meal-item-cal">${item.calorias} kcal</span>
                    </div>
                    <button class="meal-item-delete" onclick="eliminarAlimento('${tipo}', ${index})">🗑️</button>
                </div>
            `).join('');

            const totalCal = comidas.reduce((sum, item) => sum + item.calorias, 0);
            subtotal.textContent = `${totalCal} kcal`;
        }
    });
}

// Eliminar alimento
function eliminarAlimento(tipo, index) {
    const item = estado.comidasHoy[tipo][index];

    // Restar de totales
    estado.totalesHoy.calorias -= item.calorias;
    estado.totalesHoy.proteina -= item.proteina;
    estado.totalesHoy.carbohidratos -= item.carbohidratos;
    estado.totalesHoy.grasas -= item.grasas;

    // Eliminar item
    estado.comidasHoy[tipo].splice(index, 1);

    // Guardar y actualizar
    guardarDatos();
    actualizarDashboard();
    renderizarComidas();
}

// Obtener tips y recomendaciones
function obtenerTips() {
    const tipsSection = document.getElementById('tips-section');
    const tipsContent = document.getElementById('tips-content');

    let tips = [];

    const objetivo = estado.usuario.objetivo;
    const calorias = estado.totalesHoy.calorias;
    const caloriasObj = estado.usuario.caloriasObjetivo;
    const proteina = estado.totalesHoy.proteina;
    const proteinaObj = estado.usuario.proteinaObjetivo;
    const carbos = estado.totalesHoy.carbohidratos;
    const carbosObj = estado.usuario.carbosObjetivo;
    const grasas = estado.totalesHoy.grasas;
    const grasasObj = estado.usuario.grasasObjetivo;

    // Análisis por comida
    const desayuno = estado.comidasHoy.desayuno;
    const almuerzo = estado.comidasHoy.almuerzo;
    const cena = estado.comidasHoy.cena;

    // Tips de calorías
    const porcentajeCal = (calorias / caloriasObj) * 100;

    if (porcentajeCal < 30) {
        tips.push({
            tipo: 'warning',
            titulo: '⚠️ Muy pocas calorías consumidas',
            mensaje: `Solo has consumido ${calorias} de ${caloriasObj} kcal (${Math.round(porcentajeCal)}%). Asegúrate de comer suficiente para ${objetivo === 'bulking' ? 'ganar masa muscular' : objetivo === 'deficit' ? 'no afectar tu metabolismo' : 'mantener tu energía'}.`
        });
    } else if (porcentajeCal >= 90 && porcentajeCal <= 110) {
        tips.push({
            tipo: 'success',
            titulo: '✅ ¡Excelente en calorías!',
            mensaje: `Estás dentro de tu objetivo calórico. Has consumido ${calorias} de ${caloriasObj} kcal.`
        });
    } else if (porcentajeCal > 110 && objetivo === 'deficit') {
        tips.push({
            tipo: 'warning',
            titulo: '⚠️ Superaste tu objetivo calórico',
            mensaje: `Has consumido ${calorias} kcal, que es ${calorias - caloriasObj} kcal más de tu objetivo. En déficit, esto puede frenar tu progreso. Considera reducir porciones o elegir alimentos menos calóricos mañana.`
        });
    } else if (porcentajeCal > 120 && objetivo === 'bulking') {
        tips.push({
            tipo: 'info',
            titulo: '📊 Superávit calórico alto',
            mensaje: `Consumiste ${calorias - caloriasObj} kcal extra. Un superávit muy alto puede resultar en más grasa que músculo. Un superávit de 300-500 kcal es óptimo para bulking limpio.`
        });
    }

    // Tips de proteína
    const porcentajeProt = (proteina / proteinaObj) * 100;

    if (porcentajeProt < 70) {
        tips.push({
            tipo: 'warning',
            titulo: '🥩 Necesitas más proteína',
            mensaje: `Solo has consumido ${Math.round(proteina)}g de ${proteinaObj}g de proteína (${Math.round(porcentajeProt)}%). La proteína es esencial para ${objetivo === 'bulking' ? 'construir músculo' : objetivo === 'deficit' ? 'preservar masa muscular mientras pierdes grasa' : 'mantener tu masa muscular'}.`,
            sugerencias: [
                'Agrega una porción de pollo o pescado',
                'Incluye huevos o claras de huevo',
                'Considera un batido de proteína whey',
                'El yogurt griego es buena opción como snack'
            ]
        });
    } else if (porcentajeProt >= 90) {
        tips.push({
            tipo: 'success',
            titulo: '💪 ¡Excelente consumo de proteína!',
            mensaje: `Has consumido ${Math.round(proteina)}g de proteína. Esto es ideal para ${objetivo === 'bulking' ? 'maximizar la síntesis de proteína muscular' : 'mantener tu masa muscular'}.`
        });
    }

    // Tips de carbohidratos
    const porcentajeCarbs = (carbos / carbosObj) * 100;

    if (objetivo === 'bulking' && porcentajeCarbs < 60) {
        tips.push({
            tipo: 'info',
            titulo: '🍚 Considera agregar más carbohidratos',
            mensaje: `En bulking, los carbohidratos son tu combustible para entrenar fuerte. Tienes ${Math.round(carbos)}g de ${carbosObj}g. Los carbos ayudan a la recuperación y síntesis muscular.`,
            sugerencias: [
                'Arroz, pasta o papa son excelentes opciones',
                'La avena es perfecta para el desayuno',
                'El plátano es ideal pre o post entreno',
                'Tortillas de maíz son buena fuente'
            ]
        });
    } else if (objetivo === 'deficit' && porcentajeCarbs > 100) {
        tips.push({
            tipo: 'warning',
            titulo: '🍞 Carbohidratos por encima del objetivo',
            mensaje: `Has consumido ${Math.round(carbos)}g de carbohidratos, más de tu objetivo de ${carbosObj}g. En déficit, reducir carbos puede ayudar a controlar calorías. Prioriza proteína y verduras.`
        });
    }

    // Tips de grasas
    const porcentajeGrasas = (grasas / grasasObj) * 100;

    if (porcentajeGrasas > 120) {
        tips.push({
            tipo: 'warning',
            titulo: '🥑 Grasas por encima del objetivo',
            mensaje: `Has consumido ${Math.round(grasas)}g de grasas de ${grasasObj}g objetivo. Las grasas son densas en calorías (9 kcal/g). Modera porciones de aceites, quesos y fritos.`
        });
    }

    // Análisis de desayuno
    if (desayuno.length > 0) {
        const protDesayuno = desayuno.reduce((sum, item) => sum + item.proteina, 0);
        const carbsDesayuno = desayuno.reduce((sum, item) => sum + item.carbohidratos, 0);

        // Buscar huevos y tortillas juntos
        const tieneHuevos = desayuno.some(item => item.nombre.toLowerCase().includes('huevo'));
        const tieneTortillas = desayuno.some(item => item.nombre.toLowerCase().includes('tortilla'));

        if (tieneHuevos && tieneTortillas) {
            const huevos = desayuno.find(item => item.nombre.toLowerCase().includes('huevo'));
            const tortillas = desayuno.find(item => item.nombre.toLowerCase().includes('tortilla'));

            if (objetivo === 'bulking') {
                if (protDesayuno < 30) {
                    tips.push({
                        tipo: 'info',
                        titulo: '🍳 Tip para tu desayuno con huevos',
                        mensaje: `Tienes ${huevos?.cantidad || 0} huevos con tortillas. Para bulking, podrías:`,
                        sugerencias: [
                            'Aumentar a 4-5 huevos enteros para más proteína y grasas saludables',
                            'Agregar frijoles para más proteína vegetal y carbos complejos',
                            'Incluir queso panela para proteína extra',
                            'Un vaso de leche complementaría muy bien'
                        ]
                    });
                } else {
                    tips.push({
                        tipo: 'success',
                        titulo: '👍 ¡Buen desayuno para bulking!',
                        mensaje: 'Tu combinación de huevos y tortillas es clásica y efectiva. Tienes buena proteína y carbohidratos para empezar el día con energía.'
                    });
                }
            } else if (objetivo === 'deficit') {
                tips.push({
                    tipo: 'info',
                    titulo: '🍳 Tip para déficit',
                    mensaje: `Para reducir calorías manteniendo proteína:`,
                    sugerencias: [
                        'Usa más claras que huevos enteros (3 claras + 1 huevo)',
                        'Reduce a 2-3 tortillas o usa tortillas bajas en calorías',
                        'Agrega verduras (nopales, champiñones) para más volumen sin calorías',
                        'Evita agregar aceite extra al cocinar'
                    ]
                });
            }
        }

        if (protDesayuno < 20 && objetivo !== 'deficit') {
            tips.push({
                tipo: 'info',
                titulo: '🌅 Aumenta proteína en el desayuno',
                mensaje: `Tu desayuno tiene solo ${Math.round(protDesayuno)}g de proteína. Un desayuno alto en proteína te mantiene satisfecho más tiempo y ayuda a alcanzar tu objetivo diario.`
            });
        }
    }

    // Tips generales según objetivo
    if (tips.length === 0 || (calorias > 0 && proteina > 0)) {
        if (objetivo === 'bulking') {
            tips.push({
                tipo: 'info',
                titulo: '💡 Tips para Bulking efectivo',
                mensaje: 'Recuerda estos principios para ganar masa muscular:',
                sugerencias: [
                    'Come cada 3-4 horas para mantener síntesis de proteína',
                    'Prioriza proteína en cada comida (30-40g)',
                    'Los carbos post-entreno aceleran la recuperación',
                    'No temas a las grasas saludables (aguacate, nueces)',
                    'Duerme 7-9 horas para optimizar recuperación'
                ]
            });
        } else if (objetivo === 'deficit') {
            tips.push({
                tipo: 'info',
                titulo: '💡 Tips para Déficit efectivo',
                mensaje: 'Claves para perder grasa preservando músculo:',
                sugerencias: [
                    'Mantén proteína alta (2-2.4g/kg) para preservar músculo',
                    'Come muchas verduras para volumen sin calorías',
                    'Evita calorías líquidas (refrescos, jugos)',
                    'Pesa y mide tus alimentos para mayor precisión',
                    'No hagas déficit extremo (máximo 500-750 kcal)'
                ]
            });
        } else {
            tips.push({
                tipo: 'info',
                titulo: '💡 Tips para Mantenimiento',
                mensaje: 'Mantén tu composición corporal:',
                sugerencias: [
                    'Balancea tus macros de forma consistente',
                    'Mantén actividad física regular',
                    'La proteína sigue siendo importante (1.6-2g/kg)',
                    'Permite flexibilidad los fines de semana',
                    'Monitorea tu peso semanalmente, no diariamente'
                ]
            });
        }
    }

    // Si no hay comidas registradas
    if (calorias === 0) {
        tips = [{
            tipo: 'info',
            titulo: '🍽️ ¡Comienza a registrar tus comidas!',
            mensaje: `Tu objetivo es consumir ${caloriasObj} kcal con ${proteinaObj}g de proteína, ${carbosObj}g de carbohidratos y ${grasasObj}g de grasas. Registra tus alimentos para recibir recomendaciones personalizadas.`
        }];
    }

    // Renderizar tips
    tipsContent.innerHTML = tips.map(tip => `
        <div class="tip-card ${tip.tipo}">
            <h4>${tip.titulo}</h4>
            <p>${tip.mensaje}</p>
            ${tip.sugerencias ? `
                <ul>
                    ${tip.sugerencias.map(s => `<li>${s}</li>`).join('')}
                </ul>
            ` : ''}
        </div>
    `).join('');

    tipsSection.classList.remove('hidden');
    tipsSection.scrollIntoView({ behavior: 'smooth' });
}

// Reiniciar día
function reiniciarDia() {
    if (confirm('¿Estás seguro de que quieres reiniciar el día? Se borrarán todas las comidas registradas.')) {
        estado.comidasHoy = {
            desayuno: [],
            almuerzo: [],
            cena: [],
            snack: []
        };
        estado.totalesHoy = {
            calorias: 0,
            proteina: 0,
            carbohidratos: 0,
            grasas: 0
        };

        guardarDatos();
        actualizarDashboard();
        renderizarComidas();
        document.getElementById('tips-section').classList.add('hidden');
    }
}

// Editar perfil
function editarPerfil() {
    // Rellenar campos con datos actuales
    document.getElementById('peso').value = estado.usuario.peso;
    document.getElementById('estatura').value = estado.usuario.estatura;
    document.getElementById('edad').value = estado.usuario.edad;
    document.getElementById('sexo').value = estado.usuario.sexo;
    document.getElementById('actividad').value = estado.usuario.actividad;

    mostrarPaso('step-personal');
}

// Mostrar formulario de alimento personalizado
function mostrarFormularioPersonalizado() {
    const form = document.getElementById('custom-food-form');
    form.classList.toggle('hidden');
}

// Guardar alimento personalizado
function guardarAlimentoPersonalizado() {
    const nombre = document.getElementById('custom-nombre').value.trim();
    const calorias = parseFloat(document.getElementById('custom-calorias').value) || 0;
    const proteina = parseFloat(document.getElementById('custom-proteina').value) || 0;
    const carbos = parseFloat(document.getElementById('custom-carbos').value) || 0;
    const grasas = parseFloat(document.getElementById('custom-grasas').value) || 0;
    const porcion = parseFloat(document.getElementById('custom-porcion').value) || 100;

    if (!nombre) {
        alert('Por favor ingresa el nombre del alimento');
        return;
    }

    const nuevoAlimento = {
        nombre: nombre,
        calorias: calorias,
        proteina: proteina,
        carbohidratos: carbos,
        grasas: grasas,
        porcion: porcion,
        unidad: 'g',
        personalizado: true
    };

    estado.alimentosPersonalizados.push(nuevoAlimento);
    guardarDatos();

    // Limpiar formulario
    document.getElementById('custom-nombre').value = '';
    document.getElementById('custom-calorias').value = '';
    document.getElementById('custom-proteina').value = '';
    document.getElementById('custom-carbos').value = '';
    document.getElementById('custom-grasas').value = '';
    document.getElementById('custom-porcion').value = '';
    document.getElementById('custom-food-form').classList.add('hidden');

    // Si estamos en la pestaña de procesados, actualizar lista
    if (estado.tabActual === 'procesados') {
        renderizarListaAlimentos();
    }

    alert('¡Alimento guardado exitosamente!');
}

// Inicializar aplicación
document.addEventListener('DOMContentLoaded', function() {
    cargarDatosGuardados();

    // Agregar listeners
    const cantidadInput = document.getElementById('cantidad');
    const unidadSelect = document.getElementById('unidad');

    if (cantidadInput) {
        cantidadInput.addEventListener('input', actualizarPreview);
    }
    if (unidadSelect) {
        unidadSelect.addEventListener('change', actualizarPreview);
    }
});
