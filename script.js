document.addEventListener('DOMContentLoaded', function() {
    // Referencias a elementos del DOM
    const playBtn = document.getElementById('play-btn');
    const playBtn2 = document.getElementById('play-btn-2');
    const pauseBtn = document.getElementById('pause-btn');
    const pauseBtn2 = document.getElementById('pause-btn-2');
    const stopBtn = document.getElementById('stop-btn');
    const volumeSlider = document.getElementById('volume-slider');
    const volumeValue = document.getElementById('volume-value');
    const qualitySelect = document.getElementById('quality-select');
    const fullscreenBtn = document.getElementById('fullscreen-btn');
    const exitFullscreenBtn = document.getElementById('exit-fullscreen-btn');
    const autoplayToggle = document.getElementById('autoplay-toggle');
    const muteToggle = document.getElementById('mute-toggle');
    const loopToggle = document.getElementById('loop-toggle');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const randomBtn = document.getElementById('random-btn');
    const effectIntensity = document.getElementById('effect-intensity');
    const effectIntensityValue = document.getElementById('effect-intensity-value');
    const videoTitle = document.getElementById('video-title');
    const accentColor = document.getElementById('accent-color');
    const videoId = document.getElementById('video-id');
    const bannerMessage = document.getElementById('banner-message');
    const nextVideo = document.getElementById('next-video');
    const saveBtn = document.getElementById('save-btn');
    const resetBtn = document.getElementById('reset-btn');
    const codeBtn = document.getElementById('code-btn');
    const statusDot = document.getElementById('status-dot');
    const statusText = document.getElementById('status-text');
    
    // Efectos visuales
    const effectButtons = document.querySelectorAll('.effect-btn');
    const crtEffect = document.getElementById('crt-effect');
    const flickerEffect = document.getElementById('flicker-effect');
    const snowEffect = document.getElementById('snow-effect');
    const vhsEffect = document.getElementById('vhs-effect');
    
    // Estado del reproductor
    let playerState = {
        playing: true,
        volume: 80,
        quality: 'highest',
        fullscreen: false,
        autoplay: true,
        muted: false,
        loop: false,
        effects: {
            crt: true,
            flicker: false,
            snow: false,
            vhs: false,
            intensity: 70
        },
        currentVideo: '1981708503629',
        title: 'CRUCE TV - Hits 90s',
        banner: 'SÍGUENOS EN NUESTRAS REDES SOCIALES @CRUCETV',
        nextVideo: 'Hits 90s - Mezcla Especial',
        accentColor: '#00a8ff'
    };
    
    // Inicializar la interfaz
    function initUI() {
        // Cargar configuración guardada si existe
        const savedSettings = localStorage.getItem('cruceTvSettings');
        if (savedSettings) {
            try {
                const settings = JSON.parse(savedSettings);
                playerState = {...playerState, ...settings};
                
                // Aplicar configuración cargada
                volumeSlider.value = playerState.volume;
                volumeValue.textContent = `${playerState.volume}%`;
                qualitySelect.value = playerState.quality;
                autoplayToggle.checked = playerState.autoplay;
                muteToggle.checked = playerState.muted;
                loopToggle.checked = playerState.loop;
                videoTitle.value = playerState.title;
                bannerMessage.value = playerState.banner;
                nextVideo.value = playerState.nextVideo;
                videoId.value = playerState.currentVideo;
                accentColor.value = playerState.accentColor;
                effectIntensity.value = playerState.effects.intensity;
                effectIntensityValue.textContent = `${playerState.effects.intensity}%`;
                
                // Aplicar efectos visuales
                updateEffectButtons();
                updateAccentColor(playerState.accentColor);
                
                console.log('Configuración cargada correctamente');
            } catch (e) {
                console.error('Error al cargar la configuración:', e);
            }
        }
        
        // Actualizar estado del reproductor
        updatePlayerStatus();
    }
    
    // Actualizar botones de efectos
    function updateEffectButtons() {
        effectButtons.forEach(btn => btn.classList.remove('active'));
        
        if (playerState.effects.crt) crtEffect.classList.add('active');
        if (playerState.effects.flicker) flickerEffect.classList.add('active');
        if (playerState.effects.snow) snowEffect.classList.add('active');
        if (playerState.effects.vhs) vhsEffect.classList.add('active');
    }
    
    // Actualizar color de acento
    function updateAccentColor(color) {
        document.documentElement.style.setProperty('--accent-color', color);
        const darkerColor = shadeColor(color, -20);
        document.documentElement.style.setProperty('--accent-color-2', darkerColor);
        document.documentElement.style.setProperty('--glow-color', `${color}80`);
    }
    
    // Función para oscurecer un color HEX
    function shadeColor(color, percent) {
        let R = parseInt(color.substring(1, 3), 16);
        let G = parseInt(color.substring(3, 5), 16);
        let B = parseInt(color.substring(5, 7), 16);
        
        R = parseInt(R * (100 + percent) / 100);
        G = parseInt(G * (100 + percent) / 100);
        B = parseInt(B * (100 + percent) / 100);
        
        R = (R < 255) ? R : 255;
        G = (G < 255) ? G : 255;
        B = (B < 255) ? B : 255;
        
        R = (R < 0) ? 0 : R;
        G = (G < 0) ? 0 : G;
        B = (B < 0) ? 0 : B;
        
        const RR = ((R.toString(16).length === 1) ? "0" + R.toString(16) : R.toString(16));
        const GG = ((G.toString(16).length === 1) ? "0" + G.toString(16) : G.toString(16));
        const BB = ((B.toString(16).length === 1) ? "0" + B.toString(16) : B.toString(16));
        
        return "#" + RR + GG + BB;
    }
    
    // Actualizar estado del reproductor
    function updatePlayerStatus() {
        if (playerState.playing) {
            statusDot.classList.remove('status-off');
            statusDot.classList.add('status-on');
            statusText.textContent = `En vivo - ${getRandomViewers()} espectadores`;
        } else {
            statusDot.classList.remove('status-on');
            statusDot.classList.add('status-off');
            statusText.textContent = 'Pausado';
        }
    }
    
    // Simular número aleatorio de espectadores
    function getRandomViewers() {
        return Math.floor(Math.random() * 100) + 200;
    }
    
    // Event Listeners
    playBtn.addEventListener('click', playVideo);
    playBtn2.addEventListener('click', playVideo);
    pauseBtn.addEventListener('click', pauseVideo);
    pauseBtn2.addEventListener('click', pauseVideo);
    stopBtn.addEventListener('click', stopVideo);
    
    volumeSlider.addEventListener('input', function() {
        const volume = this.value;
        volumeValue.textContent = `${volume}%`;
        playerState.volume = volume;
        // Aquí iría el código para cambiar el volumen del reproductor
    });
    
    qualitySelect.addEventListener('change', function() {
        playerState.quality = this.value;
        // Aquí iría el código para cambiar la calidad del video
    });
    
    fullscreenBtn.addEventListener('click', function() {
        // Aquí iría el código para activar pantalla completa
        fullscreenBtn.style.display = 'none';
        exitFullscreenBtn.style.display = 'inline-flex';
        playerState.fullscreen = true;
    });
    
    exitFullscreenBtn.addEventListener('click', function() {
        // Aquí iría el código para salir de pantalla completa
        exitFullscreenBtn.style.display = 'none';
        fullscreenBtn.style.display = 'inline-flex';
        playerState.fullscreen = false;
    });
    
    autoplayToggle.addEventListener('change', function() {
        playerState.autoplay = this.checked;
    });
    
    muteToggle.addEventListener('change', function() {
        playerState.muted = this.checked;
        // Aquí iría el código para silenciar el video
    });
    
    loopToggle.addEventListener('change', function() {
        playerState.loop = this.checked;
    });
    
    effectIntensity.addEventListener('input', function() {
        const intensity = this.value;
        effectIntensityValue.textContent = `${intensity}%`;
        playerState.effects.intensity = intensity;
        // Aquí iría el código para ajustar la intensidad del efecto
    });
    
    videoTitle.addEventListener('change', function() {
        playerState.title = this.value;
        document.querySelector('.player-title').textContent = `CRUCE TV - Emitiendo: ${this.value}`;
    });
    
    accentColor.addEventListener('input', function() {
        playerState.accentColor = this.value;
        updateAccentColor(this.value);
    });
    
    videoId.addEventListener('change', function() {
        playerState.currentVideo = this.value;
    });
    
    bannerMessage.addEventListener('change', function() {
        playerState.banner = this.value;
    });
    
    nextVideo.addEventListener('change', function() {
        playerState.nextVideo = this.value;
    });
    
    saveBtn.addEventListener('click', function() {
        localStorage.setItem('cruceTvSettings', JSON.stringify(playerState));
        showNotification('Configuración guardada correctamente', 'success');
    });
    
    resetBtn.addEventListener('click', function() {
        if (confirm('¿Estás seguro de que quieres restablecer la configuración a los valores predeterminados?')) {
            localStorage.removeItem('cruceTvSettings');
            // Recargar la página para aplicar valores por defecto
            location.reload();
        }
    });
    
    codeBtn.addEventListener('click', function() {
        showNotification('Código generado. Consulta la consola para verlo.', 'info');
        console.log('Código para integrar el reproductor:');
        console.log(`<iframe src="https://ok.ru/videoembed/${playerState.currentVideo}?nochat=1&autoplay=1&controls=0&rel=0&showinfo=0&modestbranding=1&iv_load_policy=3&fs=0&disablekb=1&autoplay=1&mute=0&playsinline=1&st._disableBlur=1&st._aid=logo&hd=1&quality=${playerState.quality}" width="560" height="315" frameborder="0" allowfullscreen></iframe>`);
    });
    
    // Efectos visuales
    effectButtons.forEach(button => {
        button.addEventListener('click', function() {
            const effectId = this.id;
            
            // Reiniciar todos los efectos
            playerState.effects.crt = false;
            playerState.effects.flicker = false;
            playerState.effects.snow = false;
            playerState.effects.vhs = false;
            
            // Activar el efecto seleccionado
            switch(effectId) {
                case 'crt-effect':
                    playerState.effects.crt = true;
                    break;
                case 'flicker-effect':
                    playerState.effects.flicker = true;
                    break;
                case 'snow-effect':
                    playerState.effects.snow = true;
                    break;
                case 'vhs-effect':
                    playerState.effects.vhs = true;
                    break;
            }
            
            updateEffectButtons();
            // Aquí iría el código para aplicar el efecto visual al reproductor
        });
    });
    
    // Funciones de control del reproductor
    function playVideo() {
        playerState.playing = true;
        updatePlayerStatus();
        // Aquí iría el código para reproducir el video
        showNotification('Reproduciendo video', 'success');
    }
    
    function pauseVideo() {
        playerState.playing = false;
        updatePlayerStatus();
        // Aquí iría el código para pausar el video
        showNotification('Video pausado', 'warning');
    }
    
    function stopVideo() {
        playerState.playing = false;
        updatePlayerStatus();
        // Aquí iría el código para detener el video
        showNotification('Video detenido', 'info');
    }
    
    // Mostrar notificación
    function showNotification(message, type) {
        // Crear elemento de notificación
        const notification = document.createElement('div');
        notification.textContent = message;
        notification.style.position = 'fixed';
        notification.style.bottom = '20px';
        notification.style.right = '20px';
        notification.style.padding = '12px 20px';
        notification.style.borderRadius = '5px';
        notification.style.color = 'white';
        notification.style.zIndex = '1000';
        notification.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
        
        switch(type) {
            case 'success':
                notification.style.background = 'var(--success-color)';
                break;
            case 'warning':
                notification.style.background = 'var(--warning-color)';
                break;
            case 'error':
                notification.style.background = 'var(--danger-color)';
                break;
            default:
                notification.style.background = 'var(--accent-color)';
        }
        
        document.body.appendChild(notification);
        
        // Eliminar notificación después de 3 segundos
        setTimeout(() => {
            notification.style.opacity = '0';
            notification.style.transition = 'opacity 0.5s';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 500);
        }, 3000);
    }
    
    // Simular actualización automática de espectadores
    setInterval(() => {
        if (playerState.playing) {
            statusText.textContent = `En vivo - ${getRandomViewers()} espectadores`;
        }
    }, 5000);
    
    // Inicializar la interfaz
    initUI();
});