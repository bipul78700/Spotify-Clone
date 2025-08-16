// Spotify Clone JavaScript

class SpotifyClone {
    constructor() {
        this.isPlaying = false;
        this.currentTrack = 0;
        this.volume = 0.7;
        this.currentTime = 0;
        this.duration = 0;
        this.playlist = [
            {
                title: "Bad Guy",
                artist: "Billie Eilish",
                duration: "3:14",
                image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=60&h=60&fit=crop&crop=center",
                audio: this.createAudioElement("songs/Billie Eilish - bad guy (Lyrics)(M4A_128K).m4a", "Bad Guy")
            },
            {
                title: "Blinding Lights",
                artist: "The Weeknd",
                duration: "3:20",
                image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=60&h=60&fit=crop&crop=center",
                audio: this.createAudioElement("songs/The Weeknd - Blinding Lights (Lyrics)(M4A_128K).m4a", "Blinding Lights")
            },
            {
                title: "Dance Monkey",
                artist: "Tones and I",
                duration: "3:29",
                image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=60&h=60&fit=crop&crop=center",
                audio: this.createAudioElement("songs/Tones and I - Dance Monkey (Lyrics)(M4A_128K).m4a", "Dance Monkey")
            },
            {
                title: "Midnight City",
                artist: "M83",
                duration: "4:03",
                image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=60&h=60&fit=crop&crop=center",
                audio: this.createAudioElement("songs/M83 - Midnight City (Lyrics)(M4A_128K).m4a", "Midnight City")
            },
            {
                title: "Shape of You",
                artist: "Ed Sheeran",
                duration: "3:53",
                image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=60&h=60&fit=crop&crop=center",
                audio: this.createAudioElement("songs/Ed Sheeran - Shape of You(M4A_128K).m4a", "Shape of You")
            },
            {
                title: "blue",
                artist: "yung kai",
                duration: "3:30",
                image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=60&h=60&fit=crop&crop=center",
                audio: this.createAudioElement("songs/yung kai - blue (Lyrics)(M4A_128K).m4a", "blue")
            }
        ];
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.updatePlayerDisplay();
        this.setupProgressBar();
        this.setupVolumeControl();
        this.setupSearch();
        this.setupPlaylistCards();
        this.setupTrackItems();
        this.updateTimeDisplay();
        
        // Setup audio error handling
        this.setupAudioErrorHandling();
        
        console.log('🎵 Spotify Clone initialized with', this.playlist.length, 'real audio tracks!');
        console.log('📁 Songs loaded from songs folder:');
        this.playlist.forEach((track, index) => {
            if (track.audio) {
                console.log(`  ${index + 1}. ${track.title} - ${track.artist} ✅`);
            }
        });
    }

    setupEventListeners() {
        // Play button
        const playBtn = document.querySelector('.play-btn');
        if (playBtn) {
            playBtn.addEventListener('click', () => this.togglePlay());
        }

        // Previous button
        const prevBtn = document.querySelector('.prev-btn');
        if (prevBtn) {
            prevBtn.addEventListener('click', () => this.previousTrack());
        }

        // Next button
        const nextBtn = document.querySelector('.next-btn');
        if (nextBtn) {
            nextBtn.addEventListener('click', () => this.nextTrack());
        }

        // Like button
        const likeBtn = document.querySelector('.like-btn');
        if (likeBtn) {
            likeBtn.addEventListener('click', () => this.toggleLike());
        }

        // Navigation items
        const navItems = document.querySelectorAll('.nav-item');
        navItems.forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                this.setActiveNavItem(item);
            });
        });

        // Playlist items
        const playlistItems = document.querySelectorAll('.playlist-item');
        playlistItems.forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                this.handlePlaylistClick(item);
            });
        });

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            this.handleKeyboardShortcuts(e);
        });
    }

    setupProgressBar() {
        const progressBar = document.querySelector('.progress-bar');
        const progressFill = document.querySelector('.progress-fill');
        
        if (progressBar && progressFill) {
            progressBar.addEventListener('click', (e) => {
                const rect = progressBar.getBoundingClientRect();
                const clickX = e.clientX - rect.left;
                const width = rect.width;
                const percentage = clickX / width;
                
                this.seekTo(percentage);
            });

            // Update progress bar with real audio time
            setInterval(() => {
                if (this.isPlaying) {
                    const currentTrack = this.playlist[this.currentTrack];
                    if (currentTrack.audio && !currentTrack.audio.paused) {
                        this.currentTime = currentTrack.audio.currentTime;
                        this.duration = currentTrack.audio.duration;
                        
                        // Check if track ended
                        if (this.currentTime >= this.duration) {
                            this.nextTrack();
                        }
                    } else {
                        // Fallback to simulation
                        this.currentTime += 0.1;
                        if (this.currentTime >= this.duration) {
                            this.currentTime = 0;
                            this.nextTrack();
                        }
                    }
                    this.updateProgressBar();
                }
            }, 100);
        }
    }

    setupVolumeControl() {
        const volumeBar = document.querySelector('.volume-bar');
        const volumeFill = document.querySelector('.volume-fill');
        
        if (volumeBar && volumeFill) {
            volumeBar.addEventListener('click', (e) => {
                const rect = volumeBar.getBoundingClientRect();
                const clickX = e.clientX - rect.left;
                const width = rect.width;
                const percentage = clickX / width;
                
                this.setVolume(percentage);
            });
        }
    }

    setupSearch() {
        const searchInput = document.getElementById('searchInput');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                this.handleSearch(e.target.value);
            });

            searchInput.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') {
                    this.performSearch(e.target.value);
                }
            });
        }
    }

    setupPlaylistCards() {
        const playlistCards = document.querySelectorAll('.playlist-card');
        playlistCards.forEach(card => {
            card.addEventListener('click', () => {
                this.handlePlaylistCardClick(card);
            });
        });

        // Setup Bad Guy play button
        const playBadGuyBtn = document.querySelector('.play-bad-guy-btn');
        if (playBadGuyBtn) {
            playBadGuyBtn.addEventListener('click', () => {
                this.playBadGuy();
            });
        }

        // Setup blue play button
        const playBlueBtn = document.querySelector('.play-blue-btn');
        if (playBlueBtn) {
            playBlueBtn.addEventListener('click', () => {
                this.playBlue();
            });
        }
    }

    setupTrackItems() {
        const trackItems = document.querySelectorAll('.track-item');
        trackItems.forEach((item, index) => {
            item.addEventListener('click', () => {
                this.playTrack(index);
            });
        });
    }

    setupAudioErrorHandling() {
        // Add error handling for all audio elements
        this.playlist.forEach(track => {
            if (track.audio) {
                track.audio.addEventListener('error', (e) => {
                    console.error('Audio error for', track.title, ':', e);
                });
                
                track.audio.addEventListener('ended', () => {
                    console.log('Track ended:', track.title);
                    if (this.isPlaying) {
                        this.nextTrack();
                    }
                });
            }
        });
    }

    createAudioElement(audioPath, title) {
        const audio = new Audio(audioPath);
        audio.preload = 'auto';
        audio.title = title;
        return audio;
    }

    togglePlay() {
        const playBtn = document.querySelector('.play-btn');
        const playIcon = playBtn.querySelector('i');
        
        if (this.isPlaying) {
            this.pause();
            playIcon.className = 'fas fa-play';
        } else {
            this.play();
            playIcon.className = 'fas fa-pause';
        }
        
        this.isPlaying = !this.isPlaying;
    }

    play() {
        this.isPlaying = true;
        const currentTrack = this.playlist[this.currentTrack];
        
        // Stop any currently playing audio
        this.stopAllAudio();
        
        // Play the current track's audio
        if (currentTrack.audio) {
            currentTrack.audio.currentTime = 0;
            currentTrack.audio.volume = this.volume;
            currentTrack.audio.play().then(() => {
                console.log('Playing:', currentTrack.title);
                this.duration = currentTrack.audio.duration || 3.75;
                this.currentTime = 0;
                
                // Add visual feedback
                document.body.style.setProperty('--playing-color', '#1db954');
                
                // Update progress bar
                this.updateProgressBar();
            }).catch(error => {
                console.error('Error playing audio:', error);
                this.isPlaying = false;
            });
        } else {
            // Fallback to simulation if no audio
            this.duration = 3.75;
            this.currentTime = 0;
            document.body.style.setProperty('--playing-color', '#1db954');
            console.log('Playing (simulated):', currentTrack.title);
        }
    }

    pause() {
        this.isPlaying = false;
        const currentTrack = this.playlist[this.currentTrack];
        
        // Pause the current track's audio
        if (currentTrack.audio) {
            currentTrack.audio.pause();
            console.log('Paused:', currentTrack.title);
        } else {
            console.log('Paused (simulated):', currentTrack.title);
        }
        
        // Remove visual feedback
        document.body.style.setProperty('--playing-color', '#ffffff');
    }

    previousTrack() {
        // Stop current audio
        const currentTrack = this.playlist[this.currentTrack];
        if (currentTrack.audio) {
            currentTrack.audio.pause();
            currentTrack.audio.currentTime = 0;
        }
        
        this.currentTrack = (this.currentTrack - 1 + this.playlist.length) % this.playlist.length;
        this.updatePlayerDisplay();
        this.resetProgress();
        
        if (this.isPlaying) {
            this.play();
        }
    }

    nextTrack() {
        // Stop current audio
        const currentTrack = this.playlist[this.currentTrack];
        if (currentTrack.audio) {
            currentTrack.audio.pause();
            currentTrack.audio.currentTime = 0;
        }
        
        this.currentTrack = (this.currentTrack + 1) % this.playlist.length;
        this.updatePlayerDisplay();
        this.resetProgress();
        
        if (this.isPlaying) {
            this.play();
        }
    }

    playTrack(index) {
        // Stop current audio if playing
        if (this.isPlaying) {
            const currentTrack = this.playlist[this.currentTrack];
            if (currentTrack.audio) {
                currentTrack.audio.pause();
                currentTrack.audio.currentTime = 0;
            }
        }
        
        this.currentTrack = index;
        this.updatePlayerDisplay();
        this.resetProgress();
        this.play();
        
        const playBtn = document.querySelector('.play-btn i');
        playBtn.className = 'fas fa-pause';
        this.isPlaying = true;
    }

    playBadGuy() {
        // Play the Bad Guy track (index 0)
        this.playTrack(0);
        
        // Add special visual effect
        const badGuySection = document.querySelector('.bad-guy-section');
        if (badGuySection) {
            badGuySection.style.animation = 'pulse 0.6s ease';
            setTimeout(() => {
                badGuySection.style.animation = '';
            }, 600);
        }
        
        console.log('🎵 Playing Bad Guy - Billie Eilish!');
    }

    playBlue() {
        // Play the blue track (index 5)
        this.playTrack(5);
        
        // Add special visual effect
        const blueSection = document.querySelector('.new-discovery-section');
        if (blueSection) {
            blueSection.style.animation = 'pulse 0.6s ease';
            setTimeout(() => {
                blueSection.style.animation = '';
            }, 600);
        }
        
        console.log('🎵 Playing blue - yung kai!');
    }

    seekTo(percentage) {
        this.currentTime = percentage * this.duration;
        const currentTrack = this.playlist[this.currentTrack];
        
        // Seek in the actual audio if available
        if (currentTrack.audio) {
            currentTrack.audio.currentTime = this.currentTime;
        }
        
        this.updateProgressBar();
    }

    setVolume(percentage) {
        this.volume = Math.max(0, Math.min(1, percentage));
        const volumeFill = document.querySelector('.volume-fill');
        if (volumeFill) {
            volumeFill.style.width = (this.volume * 100) + '%';
        }
        
        // Update volume for all audio elements
        this.playlist.forEach(track => {
            if (track.audio) {
                track.audio.volume = this.volume;
            }
        });
        
        // Update volume icon
        const volumeIcon = document.querySelector('.volume-control i');
        if (volumeIcon) {
            if (this.volume === 0) {
                volumeIcon.className = 'fas fa-volume-mute';
            } else if (this.volume < 0.5) {
                volumeIcon.className = 'fas fa-volume-down';
            } else {
                volumeIcon.className = 'fas fa-volume-up';
            }
        }
    }

    stopAllAudio() {
        // Stop all audio tracks
        this.playlist.forEach(track => {
            if (track.audio) {
                track.audio.pause();
                track.audio.currentTime = 0;
            }
        });
    }

    toggleLike() {
        const likeBtn = document.querySelector('.like-btn i');
        if (likeBtn.classList.contains('far')) {
            likeBtn.className = 'fas fa-heart';
            likeBtn.style.color = '#1db954';
        } else {
            likeBtn.className = 'far fa-heart';
            likeBtn.style.color = '#b3b3b3';
        }
    }

    setActiveNavItem(clickedItem) {
        // Remove active class from all nav items
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.remove('active');
        });
        
        // Add active class to clicked item
        clickedItem.classList.add('active');
        
        // Handle navigation (in a real app, this would change views)
        const text = clickedItem.textContent.trim();
        console.log('Navigating to:', text);
    }

    handlePlaylistClick(playlistItem) {
        console.log('Playlist clicked:', playlistItem.textContent);
        // In a real app, this would load the playlist
    }

    handlePlaylistCardClick(card) {
        const playlistId = card.dataset.playlist;
        console.log('Playlist card clicked:', playlistId);
        
        // Add visual feedback
        card.style.transform = 'scale(0.95)';
        setTimeout(() => {
            card.style.transform = 'scale(1)';
        }, 150);
        
        // In a real app, this would load the playlist
    }

    handleSearch(query) {
        // Real-time search filtering would go here
        if (query.length > 0) {
            console.log('Searching for:', query);
        }
    }

    performSearch(query) {
        console.log('Performing search for:', query);
        // In a real app, this would trigger a search API call
    }

    handleKeyboardShortcuts(e) {
        switch(e.code) {
            case 'Space':
                e.preventDefault();
                this.togglePlay();
                break;
            case 'ArrowLeft':
                e.preventDefault();
                this.previousTrack();
                break;
            case 'ArrowRight':
                e.preventDefault();
                this.nextTrack();
                break;
            case 'KeyM':
                e.preventDefault();
                this.toggleMute();
                break;
        }
    }

    toggleMute() {
        if (this.volume > 0) {
            this.lastVolume = this.volume;
            this.setVolume(0);
        } else {
            this.setVolume(this.lastVolume || 0.7);
        }
    }

    updatePlayerDisplay() {
        const track = this.playlist[this.currentTrack];
        
        // Update player left section
        const currentTrackImg = document.querySelector('.current-track-img');
        const trackTitle = document.querySelector('.track-details h4');
        const trackArtist = document.querySelector('.track-details p');
        
        if (currentTrackImg) currentTrackImg.src = track.image;
        if (trackTitle) trackTitle.textContent = track.title;
        if (trackArtist) trackArtist.textContent = track.artist;
        
        // Update total time
        const totalTime = document.querySelector('.total-time');
        if (totalTime) totalTime.textContent = track.duration;
        
        // Update playing state for track items
        document.querySelectorAll('.track-item').forEach((item, index) => {
            if (index === this.currentTrack) {
                item.classList.add('playing');
            } else {
                item.classList.remove('playing');
            }
        });
    }

    updateProgressBar() {
        const progressFill = document.querySelector('.progress-fill');
        const currentTimeDisplay = document.querySelector('.current-time');
        
        if (progressFill) {
            const percentage = (this.currentTime / this.duration) * 100;
            progressFill.style.width = percentage + '%';
        }
        
        if (currentTimeDisplay) {
            currentTimeDisplay.textContent = this.formatTime(this.currentTime);
        }
    }

    updateTimeDisplay() {
        const currentTimeDisplay = document.querySelector('.current-time');
        if (currentTimeDisplay) {
            currentTimeDisplay.textContent = this.formatTime(this.currentTime);
        }
    }

    resetProgress() {
        this.currentTime = 0;
        this.updateProgressBar();
    }

    formatTime(seconds) {
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = Math.floor(seconds % 60);
        return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
    }

    // Utility method to add loading state
    setLoading(element, isLoading) {
        if (isLoading) {
            element.classList.add('loading');
        } else {
            element.classList.remove('loading');
        }
    }

    // Method to simulate network delay (for demo purposes)
    simulateNetworkDelay(callback, delay = 1000) {
        setTimeout(callback, delay);
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const spotifyClone = new SpotifyClone();
    
    // Add some demo functionality
    console.log('Spotify Clone initialized!');
    
    // Simulate loading some content
    setTimeout(() => {
        console.log('Content loaded successfully!');
    }, 500);
    
    // Add some visual polish
    document.body.style.setProperty('--accent-color', '#1db954');
    document.body.style.setProperty('--text-primary', '#ffffff');
    document.body.style.setProperty('--text-secondary', '#b3b3b3');
    document.body.style.setProperty('--background-primary', '#121212');
    document.body.style.setProperty('--background-secondary', '#181818');
    document.body.style.setProperty('--background-tertiary', '#282828');
});

// Add some additional interactive features
document.addEventListener('DOMContentLoaded', () => {
    // Smooth scrolling for sidebar
    const sidebar = document.querySelector('.sidebar');
    if (sidebar) {
        sidebar.addEventListener('scroll', (e) => {
            // Add subtle shadow effect when scrolling
            if (e.target.scrollTop > 0) {
                sidebar.style.boxShadow = 'inset 0 1px 0 rgba(255,255,255,0.1)';
            } else {
                sidebar.style.boxShadow = 'none';
            }
        });
    }

    // Add hover effects for playlist cards
    const playlistCards = document.querySelectorAll('.playlist-card');
    playlistCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-8px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Add click ripple effect for buttons
    const buttons = document.querySelectorAll('button');
    buttons.forEach(button => {
        button.addEventListener('click', (e) => {
            const ripple = document.createElement('span');
            const rect = button.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                background: rgba(255, 255, 255, 0.3);
                border-radius: 50%;
                transform: scale(0);
                animation: ripple 0.6s linear;
                pointer-events: none;
            `;
            
            button.style.position = 'relative';
            button.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });

    // Add CSS animation for ripple effect
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
});
