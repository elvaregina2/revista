// 1. CONTROL DE NAVEGACIÓN POR PESTAÑAS (TABS)
function switchTab(tabId) {
    // Romper la clase activa de todos los contenidos de las pestañas
    const contents = document.querySelectorAll('.tab-content');
    contents.forEach(content => content.classList.remove('active'));

    // Romper la clase activa de todos los botones de la barra de navegación
    const buttons = document.querySelectorAll('.tab-btn');
    buttons.forEach(btn => btn.classList.remove('active'));

    // Activar el contenido seleccionado
    document.getElementById(tabId).classList.add('active');
    
    // Buscar qué botón activó la función para ponerle el diseño activo
    const clickedButton = Array.from(buttons).find(btn => btn.getAttribute('onclick').includes(tabId));
    if (clickedButton) {
        clickedButton.classList.add('active');
    }

    // Desplazamiento suave automático hacia arriba de la sección elegida
    window.scrollTo({
        top: document.querySelector('.magazine-content').offsetTop - 40,
        behavior: 'smooth'
    });
}

// 2. GALERÍA DE IMÁGENES INTERACTIVA (Sección Cultura)
function changePhoto(thumbnailElement, textCaption) {
    const mainViewer = document.getElementById('galleryViewer');
    const captionElement = document.getElementById('galleryCaption');
    
    // Pequeño efecto visual de transición (fade out/in)
    mainViewer.style.opacity = '0.3';
    
    setTimeout(() => {
        mainViewer.src = thumbnailElement.src;
        captionElement.innerText = textCaption;
        mainViewer.style.opacity = '1';
    }, 200);

    // Actualizar el foco estético en la miniatura seleccionada
    const thumbnails = document.querySelectorAll('.thumb');
    thumbnails.forEach(thumb => thumb.classList.remove('active'));
    thumbnailElement.classList.add('active');
}

// 3. SISTEMA DE ENCUESTA INTERACTIVA (Sección Entretenimiento)
function submitVote(optionSelected) {
    // Votos iniciales simulados como base de datos local rápida
    const mockupVotes = {
        videos: 142,
        podcasts: 64,
        streaming: 118
    };

    // Sumar el voto interactivo actual hecho por el usuario
    mockupVotes[optionSelected] += 1;

    // Calcular el total total de votos de la revista
    const totalVotes = mockupVotes.videos + mockupVotes.podcasts + mockupVotes.streaming;

    // Procesar los porcentajes matemáticos de la encuesta
    const pctVideos = Math.round((mockupVotes.videos / totalVotes) * 100);
    const pctPodcasts = Math.round((mockupVotes.podcasts / totalVotes) * 100);
    const pctStreaming = Math.round((mockupVotes.streaming / totalVotes) * 100);

    // Pintar los porcentajes calculados dentro de los botones de la interfaz
    document.getElementById('pct-videos').innerText = pctVideos + '%';
    document.getElementById('pct-podcasts').innerText = pctPodcasts + '%';
    document.getElementById('pct-streaming').innerText = pctStreaming + '%';

    // Mostrar los cuadros de porcentaje que estaban ocultos con CSS
    const percentageLabels = document.querySelectorAll('.vote-percentage');
    percentageLabels.forEach(label => label.style.display = 'block');

    // Desactivar botones para que el lector no altere los resultados votando dos veces
    const pollButtons = document.querySelectorAll('.poll-opt-btn');
    pollButtons.forEach(btn => {
        btn.disabled = true;
        btn.style.cursor = 'default';
        btn.style.transform = 'none';
    });

    // Añadir mensaje final de agradecimiento dinámico
    const feedbackBox = document.getElementById('pollFeedback');
    feedbackBox.innerHTML = `<i class="fa-solid fa-circle-check"></i> ¡Voto registrado con éxito! Gracias por participar en la Edición N° 5.`;
}