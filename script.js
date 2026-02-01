document.addEventListener("DOMContentLoaded", () => {
    const body = document.body;

    // 1. Estilos iniciales de oscuridad total
    body.style.backgroundColor = "#050000";
    body.style.color = "#b30000";
    body.style.transition = "filter 0.1s";

    // 2. EL PARPADEO DE BOMBILLA ROTA (Cada 2 segundos aprox.)
    // Usamos un intervalo para el tiempo base y un setTimeout para el parpadeo rápido
    setInterval(() => {
        // Sonará como si la luz fallara: 3 parpadeos rápidos
        let parpadeos = 0;
        const intervaloRapido = setInterval(() => {
            body.style.opacity = body.style.opacity === "0.3" ? "1" : "0.3";
            body.style.filter = "contrast(200%) brightness(150%)";
            
            parpadeos++;
            if (parpadeos > 4) {
                clearInterval(intervaloRapido);
                body.style.opacity = "1";
                body.style.filter = "none";
            }
        }, 50); // Velocidad del parpadeo (50ms)
        
    }, 2000); // Se repite cada 2 segundos

    // 3. EFECTO DE "FANTASMA" EN EL TEXTO
    // Hace que las letras vibren un poco de vez en cuando
    const textos = document.querySelectorAll('p, h1, h2');
    setInterval(() => {
        textos.forEach(t => {
            const x = Math.random() * 3;
            const y = Math.random() * 3;
            t.style.transform = `translate(${x}px, ${y}px)`;
        });
    }, 100);

    // 4. MENSAJE OCULTO EN CONSOLA (Por si inspeccionan la página)
    console.log("%c DETRÁS DE TI ", "color: red; font-size: 50px; font-weight: bold; background: black;");
});