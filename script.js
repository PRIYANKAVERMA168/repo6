            document.addEventListener('DOMContentLoaded', function() {
           const songs = [
                {
                    title: "MEET",
                    artist: "ARIJIT SINGH",
                    src: "Arijit Singh_ Meet Full Video Song  Simran  Kangana Ranaut  Sachin-Jigar (1).mp3",
                    cover: "https://img.freepik.com/premium-photo/abstract-colorful-musical-background-featuring-glowing-musical-notes-flowing-line-patterns-vibrant-spectrum-colors_124507-305277.jpg"
                },
                {
                    title: "MILA TUJHE ",
                    artist: "VISHAL MISHRA",
                    src: "Mila Tujhe  Aap Jaisa Koi  R. Madhavan, Fatima Sana Shaikh  Justin, Vishal, Prateeksha, Raj.mp3",
                    cover: "https://t3.ftcdn.net/jpg/09/22/49/36/360_F_922493694_aEEWfaABJiCMgUAYFlw663kZQvKmMAC7.jpg"
                },
                {
                    title: "AAJ SE TERI",
                    artist: "ARIJIT SINGH",
                    src: "Aaj Se Teri - Lyrical  Padman  Akshay Kumar & Radhika Apte  Arijit Singh  Amit Trivedi (1).mp3",
                    cover: "https://www.shutterstock.com/image-illustration/music-themed-thumbnail-260nw-1125825584.jpg"
                }
            ];

            
            const player = document.querySelector('.music-player');
            const albumArt = document.querySelector('.album-art');
            const songTitle = document.querySelector('.song-title');
            const artist = document.querySelector('.artist');
            const progressContainer = document.querySelector('.progress-container');
            const progress = document.querySelector('.progress');
            const currentTimeEl = document.querySelector('.current-time');
            const durationEl = document.querySelector('.duration');
            const playBtn = document.querySelector('.play-btn');
            const prevBtn = document.querySelector('.prev-btn');
            const nextBtn = document.querySelector('.next-btn');
            const volumeSlider = document.querySelector('.volume-slider');
            const playlistEl = document.querySelector('.playlist');

            
            const audio = new Audio();
            let currentSongIndex = 0;
            let isPlaying = false;

            
            function initPlayer() {
                loadSong(currentSongIndex);
                renderPlaylist();
            }

            
            function loadSong(index) {
                const song = songs[index];
                songTitle.textContent = song.title;
                artist.textContent = song.artist;
                albumArt.src = song.cover;
                audio.src = song.src;
            }

            
            function playSong() {
                isPlaying = true;
                player.classList.add('playing');
                playBtn.innerHTML = '⏸';
                audio.play();
            }

            
            function pauseSong() {
                isPlaying = false;
                player.classList.remove('playing');
                playBtn.innerHTML = '▶';
                audio.pause();
            }

            
            function prevSong() {
                currentSongIndex--;
                if (currentSongIndex < 0) {
                    currentSongIndex = songs.length - 1;
                }
                loadSong(currentSongIndex);
                if (isPlaying) {
                    playSong();
                }
                updateActivePlaylistItem();
            }

            
            function nextSong() {
                currentSongIndex++;
                if (currentSongIndex > songs.length - 1) {
                    currentSongIndex = 0;
                }
                loadSong(currentSongIndex);
                if (isPlaying) {
                    playSong();
                }
                updateActivePlaylistItem();
            }

            
            function updateProgress(e) {
                const { duration, currentTime } = e.srcElement;
                const progressPercent = (currentTime / duration) * 100;
                progress.style.width = `${progressPercent}%`;
                
                
                const durationMinutes = Math.floor(duration / 60);
                let durationSeconds = Math.floor(duration % 60);
                if (durationSeconds < 10) {
                    durationSeconds = `0${durationSeconds}`;
                }
                
                
                if (durationSeconds) {
                    durationEl.textContent = `${durationMinutes}:${durationSeconds}`;
                }
                
                const currentMinutes = Math.floor(currentTime / 60);
                let currentSeconds = Math.floor(currentTime % 60);
                if (currentSeconds < 10) {
                    currentSeconds = `0${currentSeconds}`;
                }
                currentTimeEl.textContent = `${currentMinutes}:${currentSeconds}`;
            }

            
            function setProgress(e) {
                const width = this.clientWidth;
                const clickX = e.offsetX;
                const duration = audio.duration;
                audio.currentTime = (clickX / width) * duration;
            }

            
            function renderPlaylist() {
                playlistEl.innerHTML = '';
                songs.forEach((song, index) => {
                    const playlistItem = document.createElement('div');
                    playlistItem.classList.add('playlist-item');
                    if (index === currentSongIndex) {
                        playlistItem.classList.add('active');
                    }
                    
                    playlistItem.innerHTML = `
                        <div style="display: flex; align-items: center;">
                            <img src="${song.cover}" width="40" height="40" style="border-radius: 5px;">
                            <div class="playlist-item-info">
                                <div class="playlist-item-title">${song.title}</div>
                                <div class="playlist-item-artist">${song.artist}</div>
                            </div>
                        </div>
                        <div class="playlist-item-duration">3:45</div>
                    `;
                    
                    playlistItem.addEventListener('click', () => {
                        currentSongIndex = index;
                        loadSong(currentSongIndex);
                        playSong();
                        updateActivePlaylistItem();
                    });
                    
                    playlistEl.appendChild(playlistItem);
                });
            }

            
            function updateActivePlaylistItem() {
                const playlistItems = document.querySelectorAll('.playlist-item');
                playlistItems.forEach((item, index) => {
                    if (index === currentSongIndex) {
                        item.classList.add('active');
                    } else {
                        item.classList.remove('active');
                    }
                });
            }

            
            playBtn.addEventListener('click', () => {
                isPlaying ? pauseSong() : playSong();
            });

            prevBtn.addEventListener('click', prevSong);
            nextBtn.addEventListener('click', nextSong);

            audio.addEventListener('timeupdate', updateProgress);
            audio.addEventListener('ended', nextSong);
            audio.addEventListener('loadedmetadata', () => {
                const durationMinutes = Math.floor(audio.duration / 60);
                let durationSeconds = Math.floor(audio.duration % 60);
                if (durationSeconds < 10) {
                    durationSeconds = `0${durationSeconds}`;
                }
                durationEl.textContent = `${durationMinutes}:${durationSeconds}`;
            });

            progressContainer.addEventListener('click', setProgress);

            volumeSlider.addEventListener('input', (e) => {
                audio.volume = e.target.value;
            });

            
            initPlayer();
        });