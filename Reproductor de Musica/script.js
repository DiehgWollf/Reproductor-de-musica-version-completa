// ==========================================================================
// SISTEMA DE NOTIFICACIONES TOAST (Reemplaza los molestos Alerts)
// ==========================================================================
function showNotification(message) {
    let toast = document.getElementById('custom-toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'custom-toast';
        toast.style.position = 'fixed';
        toast.style.bottom = '100px';
        toast.style.right = '20px';
        toast.style.backgroundColor = 'var(--color-deep-dark)';
        toast.style.border = '2px solid var(--color-magenta)';
        toast.style.color = '#fff';
        toast.style.padding = '12px 24px';
        toast.style.borderRadius = '30px';
        toast.style.boxShadow = '0 10px 25px rgba(155, 41, 152, 0.5)';
        toast.style.zIndex = '9999';
        toast.style.fontFamily = '"Exo", sans-serif';
        toast.style.fontSize = '0.9rem';
        toast.style.fontWeight = '700';
        toast.style.transition = 'opacity 0.3s ease, transform 0.3s ease, background-color 0.4s ease, border-color 0.4s ease';
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(20px)';
        document.body.appendChild(toast);
    }
    toast.innerText = message;
    toast.style.opacity = '1';
    toast.style.transform = 'translateY(0)';
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(20px)';
    }, 3000);
}

// ==========================================================================
// BASE DE DATOS DE LAS CANCIONES POR DEFECTO (Con las portadas personalizadas)
// ==========================================================================
const defaultPlaylistData = [
    {
        name: "Chill & Lofi ☕",
        cover: "Gemini_Generated_Image_xo27d5xo27d5xo27.png",
        songs: [
            {
                title: "Lofi Hip Hop",
                artist: "Chill Beats",
                cover: "Gemini_Generated_Image_xo27d5xo27d5xo27.png", 
                url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
                discColor: "#ff007f" 
            },
            {
                title: "Acoustic Dreams",
                artist: "Guitar Hero",
                cover: "Gemini_Generated_Image_xo27d5xo27d5xo27 (2).png", 
                url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
                discColor: "#00f0ff" 
            },
            {
                title: "Deep Forest",
                artist: "Nature Soundscape",
                cover: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&h=400&fit=crop",
                url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3",
                discColor: "#39ff14" 
            }
        ]
    },
    {
        name: "Cyber & Synth ⚡",
        cover: "Gemini_Generated_Image_xo27d5xo27d5xo27 (1).png",
        songs: [
            {
                title: "Electronic Night",
                artist: "Synth Master",
                cover: "Gemini_Generated_Image_xo27d5xo27d5xo27 (1).png", 
                url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
                discColor: "#ff073a" 
            },
            {
                title: "Cyber Pulse",
                artist: "Future Bass",
                cover: "Gemini_Generated_Image_xo27d5xo27d5xo27 (4).png", 
                url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
                discColor: "#ffff00" 
            },
            {
                title: "Retro Synthwave",
                artist: "Neon Rider",
                cover: "Gemini_Generated_Image_xo27d5xo27d5xo27 (6).png", 
                url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3",
                discColor: "#ff00ff" 
            }
        ]
    },
    {
        name: "Energía & Piano 🎹",
        cover: "Gemini_Generated_Image_xo27d5xo27d5xo27 (5).png",
        songs: [
            {
                title: "Summer Waves",
                artist: "Sunny Vibes",
                cover: "Gemini_Generated_Image_xo27d5xo27d5xo27 (3).png", 
                url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
                discColor: "#ff4500" 
            },
            {
                title: "Piano Serenade",
                artist: "Classic Touch",
                cover: "Gemini_Generated_Image_xo27d5xo27d5xo27 (5).png", 
                url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3",
                discColor: "#00ff7f" 
            },
            {
                title: "Neon Sunset",
                artist: "Electro Dream",
                cover: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400&h=400&fit=crop",
                url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3",
                discColor: "#ffffff" 
            }
        ]
    }
];

let playlistData = JSON.parse(JSON.stringify(defaultPlaylistData));
let songs = [];
let chronologicalId = 0;

// Sistema para controlar si estamos en modo edición de playlist
let editingPlaylistIndex = -1; 

const ranks = Array.from({ length: 9 }, (_, i) => i + 1);
for (let i = ranks.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [ranks[i], ranks[j]] = [ranks[j], ranks[i]];
}

// Helper para validar si un item ya existe en la lista para evitar duplicados
function isDuplicateInList(title, artist) {
    return songs.some(s => s.title === title && s.artist === artist);
}

// Lógica mejorada que previene duplicados en la lista de canciones de la derecha
function initializeSongsList() {
    songs = [];
    chronologicalId = 0;
    playlistData.forEach(p => {
        p.songs.forEach(s => {
            if (!isDuplicateInList(s.title, s.artist)) {
                s.originalOrder = chronologicalId; 
                if (s.playCount === undefined) {
                    s.playCount = Math.floor(Math.random() * 85) + 15;
                }
                s.popularityRank = ranks[chronologicalId] || 9;
                songs.push(s);
                chronologicalId++;
            }
        });
    });
}

function isDuplicateInGlobal(title) {
    return songs.some(s => s.title === title);
}

initializeSongsList();

// ==========================================================================
// ESTADOS GLOBALES DE LA APLICACIÓN
// ==========================================================================
let currentSongIndex = 0;
let isPlaying = false;
let currentPlaylistSongs = [...songs]; 
let selectedPlaylistImage = "";        
let currentSortMode = "recent";        
let isLoopSingle = false; 
let isShuffle = false;    

// Almacena el nombre de la playlist que se está reproduciendo actualmente
let activePlaylistName = "Todas las Canciones"; 

// Captura de elementos del DOM
const audio = document.getElementById('audio-player');
const playBtn = document.getElementById('playBtn');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const coverContainer = document.getElementById('cover-container');
const progressBar = document.getElementById('progress-bar');
const currentTimeEl = document.getElementById('current-time');
const durationTimeEl = document.getElementById('duration-time');
const playlistContainer = document.getElementById('playlist');
const rightSongsContainer = document.getElementById('right-songs-list');
const searchInput = document.getElementById('search-input');

const mainTitle = document.getElementById('title');
const mainArtist = document.getElementById('artist');
const mainCover = document.getElementById('cover');
const barTitle = document.getElementById('bar-title');
const barArtist = document.getElementById('bar-artist');
const miniCoverImg = document.getElementById('mini-cover-img');

const volumeControl = document.getElementById('volumeControl');
const volumeBar = document.getElementById('volume-bar');
const volumeIcon = document.getElementById('volumeIcon');
const loopBtn = document.getElementById('loopBtn');
const shuffleBtn = document.getElementById('shuffleBtn');

const toggleSidebarBtn = document.getElementById('toggle-sidebar-btn');
const sidebar = document.querySelector('.sidebar');
const playlistModal = document.getElementById('playlist-modal');
const openModalBtn = document.getElementById('open-modal-btn');
const closeModalBtn = document.getElementById('close-modal-btn');
const cancelModalBtn = document.getElementById('cancel-modal-btn');
const createPlaylistBtn = document.getElementById('create-playlist-btn');
const playlistNameInput = document.getElementById('playlist-name');
const playlistImageFile = document.getElementById('playlist-image-file');
const imagePreviewContainer = document.getElementById('image-preview-container');
const modalSongsList = document.getElementById('modal-songs-list');

const sortRecentBtn = document.getElementById('sort-recent');
const sortPlayedBtn = document.getElementById('sort-played');
const sortAlphaBtn = document.getElementById('sort-alpha');
const sortPopularBtn = document.getElementById('sort-popular');

const profileTriggerBtn = document.getElementById('profile-trigger-btn');
const profileDropdown = document.getElementById('profile-dropdown');
const editAvatarFile = document.getElementById('edit-avatar-file');
const editUsernameInput = document.getElementById('edit-username-input');
const editBioInput = document.getElementById('edit-bio-input');
const saveProfileBtn = document.getElementById('save-profile-btn');
const navAvatarImg = document.getElementById('nav-avatar-img');
const previewAvatarImg = document.getElementById('preview-avatar-img');
const previewUsernameText = document.getElementById('preview-username-text');
const previewBioText = document.getElementById('preview-bio-text');

const miniAppTrigger = document.getElementById('mini-app-trigger');
const miniAppDropdown = document.getElementById('mini-app-dropdown');
const paletteCircleBtns = document.querySelectorAll('.palette-circle-btn');
const mockupViewport = document.querySelector('.mockup-viewport');
const localAudioFileInput = document.getElementById('local-audio-file');

const svgMute = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><line x1="22" y1="9" x2="16" y2="15"></line><line x1="16" y1="9" x2="22" y2="15"></line></svg>`;
const svgLow = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path></svg>`;
const svgHigh = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path></svg>`;

// ==========================================================================
// CONFIGURACIÓN DE BASE DE DATOS LOCAL SEGURA (IndexedDB)
// ==========================================================================
let db;

// Abre o crea la base de datos de Sinfony en tu navegador
function initIndexedDB() {
    return new Promise((resolve, reject) => {
        const request = indexedDB.open("SinfonyMusicDatabase", 1);

        request.onupgradeneeded = (e) => {
            const database = e.target.result;
            if (!database.objectStoreNames.contains("local_songs")) {
                database.createObjectStore("local_songs", { keyPath: "title" });
            }
        };

        request.onsuccess = (e) => {
            db = e.target.result;
            resolve(db);
        };

        request.onerror = (e) => {
            console.error("Error al iniciar IndexedDB:", e.target.error);
            reject(e.target.error);
        };
    });
}

// Guarda una canción localmente en el disco duro virtual de Sinfony
function saveLocalSongToDB(songFile, title, artist) {
    if (!db) return;
    const transaction = db.transaction(["local_songs"], "readwrite");
    const store = transaction.objectStore("local_songs");

    const record = {
        title: title,
        artist: artist,
        fileBlob: songFile, 
        // NUEVO: Anclamos la foto de Deku como portada definitiva de la canción local
        cover: "deKU izuku midoriya gaming pfp.jpg",
        discColor: "#39ff14",
        popularityRank: 10,
        playCount: 0
    };

    store.put(record);
}

// Recupera todas las canciones locales guardadas en el navegador
function loadLocalSongsFromDB() {
    return new Promise((resolve, reject) => {
        if (!db) {
            resolve([]);
            return;
        }

        const transaction = db.transaction(["local_songs"], "readonly");
        const store = transaction.objectStore("local_songs");
        const request = store.getAll();

        request.onsuccess = () => {
            resolve(request.result);
        };

        request.onerror = (e) => {
            reject(e.target.error);
        };
    });
}

// ==========================================================================
// AUXILIAR DE ORDENAMIENTO (Consigue las canciones según el filtro de la derecha)
// ==========================================================================
function getSortedSongsList() {
    let sorted = [...songs];
    if (currentSortMode === "recent") {
        sorted.sort((a, b) => b.originalOrder - a.originalOrder);
    } else if (currentSortMode === "played") {
        sorted.sort((a, b) => b.playCount - a.playCount);
    } else if (currentSortMode === "alpha") {
        sorted.sort((a, b) => a.title.localeCompare(b.title));
    } else if (currentSortMode === "popular") {
        sorted.sort((a, b) => a.popularityRank - b.popularityRank);
    }
    return sorted;
}

// ==========================================================================
// SISTEMA DE ALMACENAMIENTO DE DATOS (MÓDULOS DE LOCALSTORAGE)
// ==========================================================================

// Guarda las Playlists personalizadas creadas por el usuario
function savePlaylistsToStorage() {
    const playlistsToSave = playlistData.filter(p => p.name !== "Subidas Locales 📂");
    localStorage.setItem('sinfony_playlists', JSON.stringify(playlistsToSave));
}

// Carga las Playlists guardadas
function loadPlaylistsFromStorage() {
    const savedPlaylists = localStorage.getItem('sinfony_playlists');
    if (savedPlaylists) {
        try {
            playlistData = JSON.parse(savedPlaylists);
            initializeSongsList();
            currentPlaylistSongs = [...songs];
        } catch (error) {
            console.error("Error al leer playlists desde LocalStorage:", error);
        }
    }
}

// Guarda la configuración del usuario (Tema visual, Ordenamiento, Volumen)
function saveSettingsToStorage() {
    const settings = {
        theme: document.body.getAttribute('data-theme') || 'default',
        sortMode: currentSortMode,
        volume: volumeBar.value,
        isLoopSingle: isLoopSingle,
        isShuffle: isShuffle,
        activePlaylistName: activePlaylistName 
    };
    localStorage.setItem('sinfony_settings', JSON.stringify(settings));
}

// Declaramos estas constantes una sola vez de manera global para evitar el SyntaxError
const sortButtons = [sortRecentBtn, sortPlayedBtn, sortAlphaBtn, sortPopularBtn];
const sortModes = ["recent", "played", "alpha", "popular"];

// Carga y aplica la configuración guardada
function loadSettingsFromStorage() {
    const savedSettings = localStorage.getItem('sinfony_settings');
    if (savedSettings) {
        try {
            const settings = JSON.parse(savedSettings);
            
            // Restaurar tema
            const currentTheme = settings.theme || 'default';
            document.body.setAttribute('data-theme', currentTheme);
            mockupViewport.setAttribute('data-theme', currentTheme);
            
            paletteCircleBtns.forEach(b => {
                b.classList.remove('active');
                if (b.getAttribute('data-theme') === currentTheme) {
                    b.classList.add('active');
                }
            });

            // Restaurar modo de ordenamiento
            currentSortMode = settings.sortMode || 'recent';
            sortButtons.forEach((b, idx) => {
                if (b) {
                    b.classList.remove('active');
                    if (sortModes[idx] === currentSortMode) {
                        b.classList.add('active');
                    }
                }
            });

            // Restaurar loops y shuffle
            isLoopSingle = !!settings.isLoopSingle;
            if (isLoopSingle) {
                loopBtn.classList.add('active-loop');
                loopBtn.innerText = "🔂";
                loopBtn.title = "Modo: Repetir Canción Actual 🔂";
            } else {
                loopBtn.classList.remove('active-loop');
                loopBtn.innerText = "🔁";
                loopBtn.title = "Modo: Siguiente Canción 🔁";
            }

            isShuffle = !!settings.isShuffle;
            if (isShuffle) {
                shuffleBtn.classList.add('active-shuffle');
                shuffleBtn.title = "Modo: Aleatorio Activo 🔀";
            } else {
                shuffleBtn.classList.remove('active-shuffle');
                shuffleBtn.title = "Modo: Aleatorio Desactivado 🔀";
            }

            // Restaurar volumen
            const volValue = settings.volume !== undefined ? settings.volume : 70;
            volumeBar.value = volValue;
            audio.volume = volValue / 100;
            updateVolumeIcon(volValue);

            // Restaurar playlist activa de contexto
            if (settings.activePlaylistName) {
                activePlaylistName = settings.activePlaylistName;
            }

        } catch (error) {
            console.error("Error al leer configuración desde LocalStorage:", error);
        }
    }
}

// Guarda el perfil de usuario (Nombre, Bio y Foto)
function saveProfileToStorage() {
    const profile = {
        username: previewUsernameText.innerText,
        bio: previewBioText.innerText,
        avatar: navAvatarImg.src
    };
    localStorage.setItem('sinfony_profile', JSON.stringify(profile));
}

// Carga el perfil de usuario guardado
function loadProfileFromStorage() {
    const savedProfile = localStorage.getItem('sinfony_profile');
    if (savedProfile) {
        try {
            const profile = JSON.parse(savedProfile);
            previewUsernameText.innerText = profile.username;
            editUsernameInput.value = profile.username;
            
            previewBioText.innerText = profile.bio;
            editBioInput.value = profile.bio;
            
            navAvatarImg.src = profile.avatar;
            previewAvatarImg.src = profile.avatar;
        } catch (error) {
            console.error("Error al leer perfil desde LocalStorage:", error);
        }
    }
}

// ==========================================================================
// INTERACCIONES Y LÓGICA DE AUDIO
// ==========================================================================

function loadSong(index) {
    const song = currentPlaylistSongs[index];
    if (!song) return;
    
    const globalSong = songs.find(s => s.title === song.title);
    if (globalSong) {
        globalSong.playCount++;
        savePlaylistsToStorage(); // Guardamos el contador de reproducciones
    }
    
    mainTitle.innerText = song.title;
    mainArtist.innerText = song.artist;
    mainCover.src = song.cover;

    barTitle.innerText = song.title;
    barArtist.innerText = song.artist;
    miniCoverImg.src = song.cover;
    
    coverContainer.style.backgroundImage = `linear-gradient(rgba(5, 5, 43, 0.72), rgba(5, 5, 43, 0.72)), url("${song.cover}")`;
    
    audio.pause();            
    audio.src = song.url;     
    audio.load();             
    
    updatePlaylistUI();       
    updateRightSongsListUI(); 
    
    progressBar.value = 0;
    updateSliderFill(0);
    currentTimeEl.innerText = "0:00";
    durationTimeEl.innerText = "0:00";

    if (searchInput.value !== "") {
        searchInput.value = "";
        rightSongsContainer.classList.remove('searching-songs'); // Resetea el estado de búsqueda en la lista derecha
    }
}

async function playAudio() {
    try {
        await audio.play(); 
        isPlaying = true;
        playBtn.innerText = "⏸"; 
        document.querySelector('.main-view').classList.add('playing');
        updatePlaylistUI();
        updateRightSongsListUI();
    } catch (err) {
        console.log("No se pudo iniciar el audio:", err);
    }
}

function pauseAudio() {
    audio.pause(); 
    isPlaying = false;
    playBtn.innerText = "▶"; 
    document.querySelector('.main-view').classList.remove('playing');
    updatePlaylistUI();
    updateRightSongsListUI();
}

function togglePlay() {
    if (isPlaying) {
        pauseAudio();
    } else {
        playAudio();
    }
}

function nextSong() {
    if (isShuffle && currentPlaylistSongs.length > 1) {
        let newIndex = currentSongIndex;
        while (newIndex === currentSongIndex) {
            newIndex = Math.floor(Math.random() * currentPlaylistSongs.length);
        }
        currentSongIndex = newIndex;
    } else {
        currentSongIndex = (currentSongIndex + 1) % currentPlaylistSongs.length;
    }
    loadSong(currentSongIndex);
    playAudio();
}

// Función auxiliar para cerrar todos los menús de opciones de playlist abiertos
function closeAllPlaylistMenus() {
    document.querySelectorAll('.playlist-options-menu').forEach(m => m.classList.remove('show'));
}

function prevSong() {
    if (isShuffle && currentPlaylistSongs.length > 1) {
        let newIndex = currentSongIndex;
        while (newIndex === currentSongIndex) {
            newIndex = Math.floor(Math.random() * currentPlaylistSongs.length);
        }
        currentSongIndex = newIndex;
    } else {
        currentSongIndex = (currentSongIndex - 1 + currentPlaylistSongs.length) % currentPlaylistSongs.length;
    }
    loadSong(currentSongIndex);
    playAudio();
}

// ==========================================================================
// COMPONENTES DE LA INTERFAZ DE USUARIO
// ==========================================================================

function updatePlaylistUI() {
    playlistContainer.innerHTML = ""; 

    playlistData.forEach((group, groupIndex) => {
        const groupEl = document.createElement('div');
        groupEl.className = 'playlist-group';
        groupEl.id = `playlist-group-${groupIndex}`;

        const headerEl = document.createElement('div');
        headerEl.className = 'playlist-group-header';
        
        const coverSrc = group.cover || "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=300&h=300&fit=crop";
        
        headerEl.innerHTML = `
            <img src="${coverSrc}" alt="${group.name}" class="playlist-card-cover" onerror="this.src='https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=300&h=300&fit=crop'">
            <span>${group.name}</span>
        `;

        const contentEl = document.createElement('div');
        contentEl.className = 'playlist-group-content';

        let isCurrentGroupActive = false;

        group.songs.forEach((song) => {
            const isActive = isCurrentSong(song) && activePlaylistName === group.name;

            if (isActive) {
                isCurrentGroupActive = true;
            }

            const item = document.createElement('div');
            item.className = `playlist-item ${isActive ? 'active-song' : ''}`;
            item.innerHTML = `<span>${song.title}</span>`;
            
            item.onclick = (e) => {
                e.stopPropagation(); 
                closeAllPlaylistMenus();
                
                activePlaylistName = group.name;
                saveSettingsToStorage(); 
                
                currentPlaylistSongs = [...group.songs];
                currentSongIndex = group.songs.findIndex(s => s.title === song.title);
                loadSong(currentSongIndex);
                playAudio();
            };

            contentEl.appendChild(item);
        });

        groupEl.appendChild(headerEl);
        groupEl.appendChild(contentEl);

        // AGREGAR BOTÓN DE TRES PUNTOS Y MENÚ DE OPCIONES (para playlists con índice >= 3)
        if (groupIndex >= 3) {
            const optionsBtn = document.createElement('button');
            optionsBtn.className = 'playlist-options-btn';
            optionsBtn.innerHTML = '⋮';
            optionsBtn.title = 'Opciones de Playlist';

            // Menú desplegable flotante con las opciones "Editar" y "Eliminar"
            const optionsMenu = document.createElement('div');
            optionsMenu.className = 'playlist-options-menu';
            
            const editOption = document.createElement('button');
            editOption.className = 'playlist-option-item';
            editOption.innerHTML = '✏️ Editar';
            editOption.onclick = (e) => {
                e.stopPropagation();
                optionsMenu.classList.remove('show');
                openModalForEditing(groupIndex);
            };

            const deleteOption = document.createElement('button');
            deleteOption.className = 'playlist-option-item delete';
            deleteOption.innerHTML = '🗑️ Eliminar';
            deleteOption.onclick = (e) => {
                e.stopPropagation();
                optionsMenu.classList.remove('show');
                
                // Ejecutamos la animación clásica que desplaza la playlist en rojo a la izquierda
                groupEl.classList.add('deleting');
                
                groupEl.addEventListener('animationend', () => {
                    // Si es la de canciones locales limpiamos IndexedDB
                    if (group.name === "Subidas Locales 📂") {
                        if (db) {
                            const transaction = db.transaction(["local_songs"], "readwrite");
                            const store = transaction.objectStore("local_songs");
                            store.clear();
                        }
                        songs = songs.filter(s => s.artist !== "Mi Archivo Local 💻");
                    }

                    playlistData.splice(groupIndex, 1);
                    savePlaylistsToStorage();

                    if (activePlaylistName === group.name) {
                        activePlaylistName = "Todas las Canciones";
                        saveSettingsToStorage();
                        currentPlaylistSongs = getSortedSongsList();
                        currentSongIndex = 0;
                        loadSong(currentSongIndex);
                    }

                    initializeSongsList();
                    updatePlaylistUI();
                    updateRightSongsListUI();
                    showNotification(`Se eliminó la playlist "${group.name}" 🗑️`);
                });
            };

            optionsMenu.appendChild(editOption);
            optionsMenu.appendChild(deleteOption);

            optionsBtn.onclick = (e) => {
                e.stopPropagation();
                const isOpen = optionsMenu.classList.contains('show');
                closeAllPlaylistMenus();
                if (!isOpen) {
                    optionsMenu.classList.add('show');
                }
            };

            groupEl.appendChild(optionsBtn);
            groupEl.appendChild(optionsMenu);
        }

        headerEl.onclick = () => {
            closeAllPlaylistMenus();
            if (sidebar.classList.contains('minimized')) {
                sidebar.classList.remove('minimized');
            }
            const isOpen = groupEl.classList.contains('open');
            document.querySelectorAll('.playlist-group').forEach(el => el.classList.remove('open'));
            if (!isOpen) {
                groupEl.classList.add('open');
            }
        };

        if (isCurrentGroupActive) {
            groupEl.classList.add('open');
        }

        playlistContainer.appendChild(groupEl);
    });
}

// Comprueba si una canción es la que suena
function isCurrentSong(song) {
    const activeSong = currentPlaylistSongs[currentSongIndex];
    return activeSong && activeSong.title === song.title;
}

function updateRightSongsListUI() {
    rightSongsContainer.innerHTML = ""; 

    let sortedSongs = getSortedSongsList();

    sortedSongs.forEach((song) => {
        const item = document.createElement('div');
        const isActive = (currentPlaylistSongs[currentSongIndex]?.title === song.title);
        const playClass = (isActive && isPlaying) ? 'playing-right-song' : '';
        const activeClass = isActive ? 'active-right-song' : '';
        
        item.className = `right-song-item ${activeClass} ${playClass}`;
        item.setAttribute('data-search-title', song.title.toLowerCase());
        item.setAttribute('data-search-artist', song.artist.toLowerCase());

        let artistHTML = `<span class="right-song-artist">${song.artist}</span>`;
        if (currentSortMode === "played") {
            artistHTML = `
                <span class="right-song-artist">
                    <span class="play-count-inline">🎧 ${song.playCount}</span> ${song.artist}
                </span>`;
        }

        let rankHTML = "";
        if (currentSortMode === "popular") {
            let rankClass = "";
            if (song.popularityRank === 1) rankClass = "rank-1";
            else if (song.popularityRank === 2) rankClass = "rank-2";
            else if (song.popularityRank === 3) rankClass = "rank-3";
            
            rankHTML = `<div class="song-rank-badge ${rankClass}">#${song.popularityRank}</div>`;
        }

        item.innerHTML = `
            <div class="vinyl-disc-container">
                <div class="vinyl-disc" style="--disc-color: ${song.discColor || 'var(--color-magenta)'}">
                    <div class="vinyl-center" style="background-image: url('${song.cover}'); background-size: cover; background-position: center;"></div>
                </div>
                <div class="mini-tonearm">
                    <div class="mini-tonearm-pivot"></div>
                    <div class="mini-tonearm-arm">
                        <div class="mini-tonearm-head"></div>
                    </div>
                </div>
            </div>
            <div class="right-song-info">
                <span class="right-song-title">${song.title}</span>
                ${artistHTML}
            </div>
            ${rankHTML}
        `;

        // AGREGAR BOTÓN DE ELIMINAR CANCIÓN AGREGADA DESDE EL ORDENADOR
        if (song.artist === "Mi Archivo Local 💻") {
            const deleteSongBtn = document.createElement('button');
            deleteSongBtn.className = 'delete-song-btn';
            deleteSongBtn.innerHTML = '&times;';
            deleteSongBtn.title = 'Eliminar Canción';
            deleteSongBtn.onclick = (e) => {
                e.stopPropagation(); // Prevenimos la reproducción accidental al pulsar la X
                closeAllPlaylistMenus();
                
                // Desencadenamos animación de desplazamiento lateral e iluminación roja
                item.classList.add('deleting');
                
                item.addEventListener('animationend', () => {
                    // 1. Borrar permanentemente de IndexedDB
                    if (db) {
                        const transaction = db.transaction(["local_songs"], "readwrite");
                        const store = transaction.objectStore("local_songs");
                        store.delete(song.title);
                    }

                    // 2. Borrar del array en memoria de la playlist de "Subidas Locales"
                    const localGroup = playlistData.find(p => p.name === "Subidas Locales 📂");
                    if (localGroup) {
                        localGroup.songs = localGroup.songs.filter(s => s.title !== song.title);
                        // Si ya no quedan canciones en la carpeta, eliminamos el grupo por completo
                        if (localGroup.songs.length === 0) {
                            playlistData = playlistData.filter(p => p.name !== "Subidas Locales 📂");
                            savePlaylistsToStorage();
                        }
                    }

                    // Guardamos el estado anterior de la música
                    const currentlyPlaying = currentPlaylistSongs[currentSongIndex];
                    const wasPlaying = isPlaying;

                    // 3. Re-inicializamos el listado consolidado global de la derecha
                    initializeSongsList();

                    // 4. Actualizamos la lista de reproducción activa de fondo
                    if (activePlaylistName === "Todas las Canciones") {
                        currentPlaylistSongs = getSortedSongsList();
                    } else {
                        const activeGroup = playlistData.find(p => p.name === activePlaylistName);
                        if (activeGroup) {
                            currentPlaylistSongs = [...activeGroup.songs];
                        } else {
                            currentPlaylistSongs = getSortedSongsList();
                            activePlaylistName = "Todas las Canciones";
                        }
                    }

                    // Si eliminamos el tema que estaba sonando actualmente, detenemos el reproductor nativo
                    if (currentlyPlaying && currentlyPlaying.title === song.title) {
                        audio.pause();
                        isPlaying = false;
                        if (currentPlaylistSongs.length > 0) {
                            currentSongIndex = 0;
                            loadSong(currentSongIndex);
                            if (wasPlaying) {
                                playAudio();
                            }
                        } else {
                            // Limpieza si no quedan canciones
                            mainTitle.innerText = "No hay canciones";
                            mainArtist.innerText = "";
                            mainCover.src = "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400&h=400&fit=crop";
                            barTitle.innerText = "No hay canciones";
                            barArtist.innerText = "";
                            miniCoverImg.src = "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400&h=400&fit=crop";
                        }
                    } else {
                        // Sincronizar el índice actual de reproducción si la cola se acortó
                        if (currentlyPlaying) {
                            const newIdx = currentPlaylistSongs.findIndex(s => s.title === currentlyPlaying.title);
                            if (newIdx !== -1) {
                                currentSongIndex = newIdx;
                            }
                        }
                    }

                    updatePlaylistUI();
                    updateRightSongsListUI();
                    showNotification(`Se eliminó la canción "${song.title}" 🗑️`);
                });
            };
            item.appendChild(deleteSongBtn);
        }

        item.onclick = () => {
            closeAllPlaylistMenus();
            activePlaylistName = "Todas las Canciones";
            saveSettingsToStorage();

            const sorted = getSortedSongsList();
            currentPlaylistSongs = sorted;
            currentSongIndex = sorted.findIndex(s => s.title === song.title);
            loadSong(currentSongIndex);
            playAudio();
        };

        rightSongsContainer.appendChild(item);
    });
}

// ==========================================================================
// SISTEMA DE CREACIÓN Y EDICIÓN DE PLAYLISTS
// ==========================================================================
function openModal() {
    editingPlaylistIndex = -1; // Modo creación
    playlistModal.classList.add('open');
    document.querySelector('#playlist-modal h3').innerText = "Crear Nueva Playlist";
    createPlaylistBtn.innerText = "Crear Playlist";
    
    playlistNameInput.value = "";
    playlistImageFile.value = "";
    selectedPlaylistImage = "";
    imagePreviewContainer.innerHTML = '<span>Sin imagen seleccionada</span>';
    
    modalSongsList.innerHTML = "";
    songs.forEach((song, i) => {
        const row = document.createElement('label');
        row.className = "song-checkbox-row";
        row.innerHTML = `
            <input type="checkbox" value="${i}">
            <span>${song.title} - <small>${song.artist}</small></span>
        `;
        modalSongsList.appendChild(row);
    });
}

function openModalForEditing(groupIndex) {
    editingPlaylistIndex = groupIndex; // Modo edición
    const group = playlistData[groupIndex];
    playlistModal.classList.add('open');
    
    document.querySelector('#playlist-modal h3').innerText = "Editar Playlist ✏️";
    createPlaylistBtn.innerText = "Guardar Cambios";
    
    playlistNameInput.value = group.name;
    playlistImageFile.value = "";
    selectedPlaylistImage = group.cover;
    
    if (group.cover) {
        imagePreviewContainer.innerHTML = `<img src="${group.cover}" alt="Portada">`;
    } else {
        imagePreviewContainer.innerHTML = '<span>Sin imagen seleccionada</span>';
    }
    
    modalSongsList.innerHTML = "";
    songs.forEach((song, i) => {
        const isSelected = group.songs.some(s => s.title === song.title);
        const row = document.createElement('label');
        row.className = "song-checkbox-row";
        row.innerHTML = `
            <input type="checkbox" value="${i}" ${isSelected ? 'checked' : ''}>
            <span>${song.title} - <small>${song.artist}</small></span>
        `;
        modalSongsList.appendChild(row);
    });
}

function closeModal() {
    playlistModal.classList.remove('open');
    editingPlaylistIndex = -1;
}

playlistImageFile.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(event) {
            selectedPlaylistImage = event.target.result;
            imagePreviewContainer.innerHTML = `<img src="${selectedPlaylistImage}" alt="Previsualización">`;
        };
        reader.readAsDataURL(file);
    }
});

createPlaylistBtn.addEventListener('click', () => {
    const name = playlistNameInput.value.trim();
    if (!name) {
        showNotification("Por favor introduce un nombre para tu playlist. 📝");
        return;
    }

    const checkboxes = modalSongsList.querySelectorAll('input[type="checkbox"]:checked');
    if (checkboxes.length === 0) {
        showNotification("Por favor selecciona al menos una canción. 🎵");
        return;
    }

    const selectedSongs = [];
    checkboxes.forEach(cb => {
        const index = parseInt(cb.value);
        selectedSongs.push(songs[index]);
    });

    if (editingPlaylistIndex !== -1) {
        // --- MODO EDICIÓN ---
        const oldName = playlistData[editingPlaylistIndex].name;
        playlistData[editingPlaylistIndex].name = name;
        playlistData[editingPlaylistIndex].cover = selectedPlaylistImage || playlistData[editingPlaylistIndex].cover;
        playlistData[editingPlaylistIndex].songs = selectedSongs;

        // Si la playlist editada es la que suena actualmente, actualizamos la cola activa
        if (activePlaylistName === oldName) {
            activePlaylistName = name;
            currentPlaylistSongs = [...selectedSongs];
            // Aseguramos que el índice no se desborde
            if (currentSongIndex >= currentPlaylistSongs.length) {
                currentSongIndex = 0;
            }
            loadSong(currentSongIndex);
        }
        
        savePlaylistsToStorage();
        saveSettingsToStorage();
        showNotification(`¡Playlist "${name}" editada con éxito! ✏️`);
    } else {
        // --- MODO CREACIÓN ---
        const newPlaylist = {
            name: name,
            cover: selectedPlaylistImage || "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=300&h=300&fit=crop",
            songs: selectedSongs
        };

        playlistData.push(newPlaylist);
        currentPlaylistSongs = [...newPlaylist.songs];
        currentSongIndex = 0;
        
        activePlaylistName = name;
        
        savePlaylistsToStorage();
        saveSettingsToStorage();
        loadSong(currentSongIndex);
        playAudio();
        showNotification(`¡Playlist "${name}" creada con éxito! 🎉`);
    }
    
    closeModal();
    updatePlaylistUI();
    updateRightSongsListUI();
});

openModalBtn.addEventListener('click', openModal);
closeModalBtn.addEventListener('click', closeModal);
cancelModalBtn.addEventListener('click', closeModal);

// ==========================================================================
// CONTROL DE TIEMPO, VOLUMEN Y BARRA DE PROGRESO
// ==========================================================================
function updateSliderFill(percentage) {
    progressBar.style.background = `linear-gradient(to right, var(--color-magenta) 0%, var(--color-magenta) ${percentage}%, rgba(255, 255, 255, 0.15) ${percentage}%, rgba(255, 255, 255, 0.15) 100%)`;
}

function updateProgress() {
    if (audio.duration) {
        const percentage = (audio.currentTime / audio.duration) * 100;
        progressBar.value = percentage;
        updateSliderFill(percentage);
        currentTimeEl.innerText = formatTime(audio.currentTime); 
    }
}

function setProgress(e) {
    if (audio.duration) {
        const percentage = e.target.value;
        audio.currentTime = (percentage / 100) * audio.duration;
        updateSliderFill(percentage);
    }
}

function updateDuration() {
    if (audio.duration) {
        durationTimeEl.innerText = formatTime(audio.duration);
    }
}

function formatTime(seconds) {
    const min = Math.floor(seconds / 60);
    const sec = Math.floor(seconds % 60);
    return `${min}:${sec < 10 ? '0' : ''}${sec}`;
}

function setVolume(e) {
    const volumeValue = e.target.value;
    audio.volume = volumeValue / 100;
    updateVolumeIcon(volumeValue);
    saveSettingsToStorage(); // Guardar volumen configurado
}

function updateVolumeIcon(volumeValue) {
    if (volumeValue == 0) {
        volumeIcon.innerHTML = svgMute;
    } else if (volumeValue < 40) {
        volumeIcon.innerHTML = svgLow;
    } else {
        volumeIcon.innerHTML = svgHigh;
    }
}

let lastVolume = 70;
volumeIcon.addEventListener('click', () => {
    if (audio.volume > 0) {
        lastVolume = volumeBar.value;
        audio.volume = 0;
        volumeBar.value = 0;
        updateVolumeIcon(0);
    } else {
        audio.volume = lastVolume / 100;
        volumeBar.value = lastVolume;
        updateVolumeIcon(lastVolume);
    }
    saveSettingsToStorage();
});

// Colapso de la barra lateral
toggleSidebarBtn.addEventListener('click', () => {
    sidebar.classList.toggle('minimized');
    updatePlaylistUI();
});

sortButtons.forEach((btn, index) => {
    if (btn) {
        btn.addEventListener("click", () => {
            sortButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            currentSortMode = sortModes[index];
            updateRightSongsListUI();
            
            // Si estamos reproduciendo la lista global, reorganizamos la cola sin detener la música
            if (activePlaylistName === "Todas las Canciones") {
                const currentPlayingSong = currentPlaylistSongs[currentSongIndex];
                const sorted = getSortedSongsList();
                currentPlaylistSongs = sorted;
                if (currentPlayingSong) {
                    const newIdx = sorted.findIndex(s => s.title === currentPlayingSong.title && s.artist === currentPlayingSong.artist);
                    if (newIdx !== -1) {
                        currentSongIndex = newIdx;
                    }
                }
            }
            
            saveSettingsToStorage(); // Guardar nuevo orden seleccionado
        });
    }
});

// ==========================================================================
// CONTROL DEL PERFIL DE USUARIO Y SUBIDA DE CANCIONES
// ==========================================================================
profileTriggerBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    closeAllPlaylistMenus();
    profileDropdown.classList.toggle('open');
    miniAppDropdown.classList.remove('open');
});

editAvatarFile.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(event) {
            previewAvatarImg.src = event.target.result;
        };
        reader.readAsDataURL(file);
    }
});

saveProfileBtn.addEventListener('click', () => {
    const newName = editUsernameInput.value.trim();
    const newBio = editBioInput.value.trim();

    if (!newName) {
        showNotification("Por favor, introduce un nombre de usuario. 👤");
        return;
    }

    previewUsernameText.innerText = newName;
    previewBioText.innerText = newBio || "Sin presentación.";
    navAvatarImg.src = previewAvatarImg.src;
    
    saveProfileToStorage(); // Guardar perfil en LocalStorage
    
    profileDropdown.classList.remove('open');
    showNotification("¡Perfil guardado! ✨");
});

// ==========================================================================
// SELECTOR DE TEMAS DINÁMICO (Cambia los colores de Sinfony en caliente)
// ==========================================================================
miniAppTrigger.addEventListener("click", (e) => {
    e.stopPropagation();
    closeAllPlaylistMenus();
    miniAppDropdown.classList.toggle("open");
    profileDropdown.classList.remove("open");
});

paletteCircleBtns.forEach(btn => {
    btn.addEventListener("click", (e) => {
        e.stopPropagation();
        paletteCircleBtns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        
        const selectedTheme = btn.getAttribute("data-theme");
        mockupViewport.setAttribute("data-theme", selectedTheme);
        document.body.setAttribute("data-theme", selectedTheme);
        
        saveSettingsToStorage(); // Guardamos el tema elegido
        
        showNotification(`Tema cambiado a: ${btn.getAttribute("title")} 🎨`);
    });
});

// Cierre de dropdowns haciendo click fuera de ellos
document.addEventListener('click', (e) => {
    // Si se hace clic fuera del menú de tres puntos, lo cerramos
    if (!e.target.classList.contains('playlist-options-btn')) {
        closeAllPlaylistMenus();
    }
    if (!volumeControl.contains(e.target)) {
        volumeControl.classList.remove('active');
    }
    if (e.target === playlistModal) {
        closeModal();
    }
    if (!profileDropdown.contains(e.target) && !profileTriggerBtn.contains(e.target)) {
        profileDropdown.classList.remove('open');
    }
    if (!miniAppDropdown.contains(e.target) && !miniAppTrigger.contains(e.target)) {
        miniAppDropdown.classList.remove('open');
    }
});

loopBtn.addEventListener('click', () => {
    isLoopSingle = !isLoopSingle;
    if (isLoopSingle) {
        loopBtn.classList.add('active-loop');
        loopBtn.innerText = "🔂";
        loopBtn.title = "Modo: Repetir Canción Actual 🔂";
        showNotification("Modo: Repetir canción activado 🔂");
    } else {
        loopBtn.classList.remove('active-loop');
        loopBtn.innerText = "🔁";
        loopBtn.title = "Modo: Siguiente Canción 🔁";
        showNotification("Modo: Lista secuencial activado 🔁");
    }
    saveSettingsToStorage();
});

shuffleBtn.addEventListener('click', () => {
    isShuffle = !isShuffle;
    if (isShuffle) {
        shuffleBtn.classList.add('active-shuffle');
        shuffleBtn.title = "Modo: Aleatorio Activo 🔀";
        showNotification("Modo: Aleatorio activado 🔀");
    } else {
        shuffleBtn.classList.remove('active-shuffle');
        shuffleBtn.title = "Modo: Aleatorio Desactivado 🔀";
        showNotification("Modo: Aleatorio desactivado 🔀");
    }
    saveSettingsToStorage();
});

// Atajos de teclado para controlar la música cómodamente
window.addEventListener('keydown', (e) => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
        return;
    }

    if (e.code === "Space") { 
        e.preventDefault(); 
        togglePlay(); 
    }
    if (e.code === "ArrowRight") nextSong();
    if (e.code === "ArrowLeft") prevSong();
});

// ==========================================================================
// FILTRADO INTELIGENTE DE BÚSQUEDA
// ==========================================================================
searchInput.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase().trim();
    const songItems = document.querySelectorAll('.right-song-item');

    if (query === "") {
        rightSongsContainer.classList.remove('searching-songs');
        songItems.forEach(item => {
            item.classList.remove('searched-song-match');
            item.style.opacity = "1";
        });
        return;
    }

    rightSongsContainer.classList.add('searching-songs');
    let firstMatch = null;

    songItems.forEach((item) => {
        const songTitle = item.getAttribute('data-search-title') || "";
        const songArtist = item.getAttribute('data-search-artist') || "";

        if (songTitle.includes(query) || songArtist.includes(query)) {
            item.classList.add('searched-song-match');
            item.style.opacity = "1"; 
            if (!firstMatch) {
                firstMatch = item; 
            }
        } else {
            item.classList.remove('searched-song-match');
            item.style.opacity = "0.35"; 
        }
    });

    if (firstMatch) {
        firstMatch.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
});

playBtn.addEventListener('click', togglePlay);
nextBtn.addEventListener('click', nextSong);
prevBtn.addEventListener('click', prevSong);
volumeBar.addEventListener('input', setVolume);

audio.addEventListener('timeupdate', updateProgress); 
audio.addEventListener('loadedmetadata', updateDuration); 

audio.addEventListener('ended', () => {
    if (isLoopSingle) {
        audio.currentTime = 0;
        playAudio();
    } else {
        nextSong();
    }
});

progressBar.addEventListener('input', setProgress);

// ==========================================================================
// CARGA DE CANCIONES PROPIAS DESDE TU ORDENADOR (Súper Dinámico)
// ==========================================================================
if (localAudioFileInput) {
    localAudioFileInput.addEventListener('change', async (e) => {
        const files = e.target.files;
        if (!files || files.length === 0) return;

        const MAX_LIMIT = 10;

        // Buscamos o creamos el grupo para alojar las canciones cargadas
        let localGroup = playlistData.find(p => p.name === "Subidas Locales 📂");
        if (!localGroup) {
            localGroup = {
                name: "Subidas Locales 📂",
                // NUEVO: Anclamos la genial foto de Deku como portada definitiva de la playlist local
                cover: "deKU izuku midoriya gaming pfp.jpg",
                songs: []
            };
            playlistData.push(localGroup);
        }

        const currentLocalSongsCount = localGroup.songs.length;

        if (currentLocalSongsCount >= MAX_LIMIT) {
            showNotification(`Has alcanzado el límite máximo de ${MAX_LIMIT} canciones subidas ⚠️`);
            localAudioFileInput.value = "";
            return;
        }

        let addedCount = 0;
        const startingIndex = localGroup.songs.length;
        let limitReachedDuringUpload = false;

        for (let i = 0; i < files.length; i++) {
            const file = files[i];

            if (localGroup.songs.length >= MAX_LIMIT) {
                limitReachedDuringUpload = true;
                break;
            }
            
            // Creamos un Blob URL en el navegador para reproducirlo al instante
            const fileUrl = URL.createObjectURL(file);
            const cleanTitle = file.name.replace(/\.[^/.]+$/, "");

            const isDuplicate = localGroup.songs.some(s => s.title === cleanTitle);
            if (isDuplicate) {
                continue;
            }

            // Guardamos el archivo real de audio directamente en IndexedDB de forma permanente
            saveLocalSongToDB(file, cleanTitle, "Mi Archivo Local 💻");

            const localSong = {
                title: cleanTitle,
                artist: "Mi Archivo Local 💻",
                // NUEVO: Anclamos la genial foto de Deku como portada definitiva de la canción
                cover: "deKU izuku midoriya gaming pfp.jpg", 
                url: fileUrl,
                discColor: "#39ff14", 
                originalOrder: songs.length,
                playCount: 0,
                popularityRank: 10
            };

            localGroup.songs.push(localSong);
            songs.push(localSong);
            addedCount++;
        }

        if (addedCount > 0) {
            updatePlaylistUI();
            updateRightSongsListUI();

            profileDropdown.classList.remove('open');
            currentPlaylistSongs = [...localGroup.songs];
            currentSongIndex = startingIndex;
            
            // La playlist activa se convierte en "Subidas Locales 📂"
            activePlaylistName = "Subidas Locales 📂";
            saveSettingsToStorage();

            loadSong(currentSongIndex);
            playAudio();

            if (limitReachedDuringUpload) {
                showNotification(`¡Añadida(s) ${addedCount} canción(es)! Se detuvo la carga al alcanzar el límite de ${MAX_LIMIT} ⚠️`);
            } else {
                showNotification(`¡Añadida(s) ${addedCount} canción(es) a "Subidas Locales"! 🎶`);
            }
        } else {
            if (limitReachedDuringUpload) {
                showNotification(`Límite de ${MAX_LIMIT} canciones alcanzado. No se añadieron más ⚠️`);
            } else {
                showNotification("No se añadieron nuevas canciones (ya existen en tu lista o exceden el límite) ⚠️");
            }
        }

        localAudioFileInput.value = "";
    });
}

// ==========================================================================
// INICIALIZACIÓN DE LA APP Y RESTAURACIÓN DE DATOS GUARDADOS
// ==========================================================================
window.addEventListener('load', async () => {
    // 1. Iniciamos IndexedDB para la música de tu PC
    await initIndexedDB();

    // 2. Restauramos las Playlists personalizadas de LocalStorage para tener playlistData listo
    loadPlaylistsFromStorage();

    // 3. Cargamos las canciones locales persistentes guardadas en IndexedDB
    try {
        const storedLocalSongs = await loadLocalSongsFromDB();
        if (storedLocalSongs && storedLocalSongs.length > 0) {
            let localGroup = playlistData.find(p => p.name === "Subidas Locales 📂");
            if (!localGroup) {
                localGroup = {
                    name: "Subidas Locales 📂",
                    // NUEVO: Anclamos la genial foto de Deku como portada definitiva de la playlist local al iniciar
                    cover: "deKU izuku midoriya gaming pfp.jpg",
                    songs: []
                };
                playlistData.push(localGroup);
            }

            storedLocalSongs.forEach(songRecord => {
                const restoredUrl = URL.createObjectURL(songRecord.fileBlob);

                const localSong = {
                    title: songRecord.title,
                    artist: songRecord.artist,
                    // NUEVO: Aseguramos que carguen con el cover de Deku en lugar de enlaces por defecto
                    cover: "deKU izuku midoriya gaming pfp.jpg",
                    url: restoredUrl,
                    discColor: songRecord.discColor,
                    originalOrder: songs.length,
                    playCount: songRecord.playCount || 0,
                    popularityRank: songRecord.popularityRank || 10
                };

                localGroup.songs.push(localSong);
            });
        }
    } catch (err) {
        console.error("Error al cargar canciones desde IndexedDB:", err);
    }

    // 4. Regeneramos y consolidamos de forma limpia y definitiva la lista única global de canciones de la derecha
    initializeSongsList();
    
    // 5. Restauramos la configuración general (Tema, Volumen, Filtros, activePlaylistName)
    loadSettingsFromStorage();
    
    // 6. Restauramos la información del perfil del usuario
    loadProfileFromStorage();

    // 7. Cargamos la primera canción del reproductor para dejarlo listo de acuerdo al contexto activo
    if (activePlaylistName === "Todas las Canciones") {
        currentPlaylistSongs = getSortedSongsList();
    } else {
        const activeGroup = playlistData.find(p => p.name === activePlaylistName);
        if (activeGroup) {
            currentPlaylistSongs = [...activeGroup.songs];
        } else {
            currentPlaylistSongs = getSortedSongsList();
            activePlaylistName = "Todas las Canciones";
        }
    }

    loadSong(currentSongIndex);
});