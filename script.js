document.addEventListener('DOMContentLoaded', () => {

    // --- Core Page Navigation (Phase 4) ---
    const pages = document.querySelectorAll('.page');
    const nextBtn = document.getElementById('next-btn');
    const backBtn = document.getElementById('back-btn');
    let currentPageIndex = 0;

    /**
     * Shows a specific page by its index and hides all others.
     * Also manages button visibility and special page functions.
     * @param {number} pageIndex - The index of the page to show.
     */
    function showPage(pageIndex) {
        // Hide all pages
        pages.forEach(page => {
            page.classList.remove('active');
        });

        // Show the new page
        pages[pageIndex].classList.add('active');

        // --- Special Page Logic ---

        // Start/Stop Letter Typing (Page 3)
        if (pageIndex === 2) { // 2 is the index for page-letter
            startTyping();
        } else {
            stopTyping();
        }

        // Pause Music (if not on Page 5)
        if (pageIndex !== 4) { // 4 is the index for page-music
            pauseSong();
        }

        // --- Navigation Button Visibility ---

        // Back Button
        if (currentPageIndex === 0) {
            backBtn.style.display = 'none'; // Hide back on first page
        } else {
            backBtn.style.display = 'block';
        }

        // Next Button
        if (currentPageIndex === pages.length - 1) {
            nextBtn.style.display = 'none'; // Hide next on last page
        } else {
            nextBtn.style.display = 'block';
        }
    }

    // Next Button Click
    nextBtn.addEventListener('click', () => {
        if (currentPageIndex < pages.length - 1) {
            currentPageIndex++;
            showPage(currentPageIndex);
        }
    });

    // Back Button Click
    backBtn.addEventListener('click', () => {
        if (currentPageIndex > 0) {
            currentPageIndex--;
            showPage(currentPageIndex);
        }
    });

    // --- Page 2: Game Logic ---
    const clickableItems = document.querySelectorAll('.game-clickable');
    const successMessage = document.getElementById('game-success-msg');
    let clickedCount = 0;
    const totalClickable = 3;

    clickableItems.forEach(item => {
        item.addEventListener('click', () => {
            if (!item.classList.contains('clicked')) {
                item.classList.add('clicked');
                item.innerHTML = '❤️';
                clickedCount++;
            }
            if (clickedCount === totalClickable) {
                setTimeout(() => {
                    successMessage.classList.add('show');
                }, 500);
            }
        });
    });

    // --- Page 3: Letter Typing Effect Logic ---
    const letterTextElement = document.getElementById('letter-text');
    const textToType = "I just want to remind you how special you are to me. May your life shine as bright as your smile, and may chocolates always find their way to you! 😊";
    let typingIndex = 0;
    let typingInterval;

    function startTyping() {
        clearInterval(typingInterval);
        letterTextElement.innerHTML = '';
        typingIndex = 0;
        
        typingInterval = setInterval(() => {
            if (typingIndex < textToType.length) {
                letterTextElement.innerHTML += textToType.charAt(typingIndex);
                typingIndex++;
            } else {
                clearInterval(typingInterval);
            }
        }, 75);
    }

    function stopTyping() {
        clearInterval(typingInterval);
    }

    // --- Page 4: Memories Slider Logic ---
    const slides = document.querySelectorAll('.slide');
    const sliderPrev = document.querySelector('.slider-prev');
    const sliderNext = document.querySelector('.slider-next');
    let currentSlide = 0;

    function showSlide(slideIndex) {
        slides.forEach(slide => {
            slide.classList.remove('active-slide');
        });
        slides[slideIndex].classList.add('active-slide');
    }

    sliderNext.addEventListener('click', () => {
        currentSlide++;
        if (currentSlide >= slides.length) {
            currentSlide = 0;
        }
        showSlide(currentSlide);
    });

    sliderPrev.addEventListener('click', () => {
        currentSlide--;
        if (currentSlide < 0) {
            currentSlide = slides.length - 1;
        }
        showSlide(currentSlide);
    });

    // --- Page 5: Music Player Logic ---

    // ▼▼▼ IMPORTANT: REPLACE THESE PATHS WITH YOUR FILES ▼▼▼
    const playlist = [
        {
            title: 'Ashiyan',
            artist: 'From Barfi!',
            src: 'assets/music/Aashiyan_-_Barfi-562911-mobiles24.mp3',
            art: 'assets/images/ashiyan-image.jpg'
        },
        {
            title: 'Phoolon Ka Taaron Ka',
            artist: 'Kishore Kumar',
            src: 'assets/music/phoolon-ka-taron-ka-sabka-kehna-hai-kishore-kumar.mp3',
            art: 'assets/images/phoolon-ka.jpg'
        },
        {
            title: 'Pal Pal Har Pal',
            artist: 'From Lage Raho Munna Bhai',
            src: 'assets/music/Pal_Pal_Har_Pal-501338-mobiles24.mp3',
            art: 'assets/images/pal.jpg'
        }
    ];
    // ▲▲▲ IMPORTANT: REPLACE THESE PATHS WITH YOUR FILES ▲▲▲

    const audioPlayer = document.getElementById('audio-player');
    const playPauseBtn = document.getElementById('play-pause-btn');
    const prevTrackBtn = document.getElementById('prev-track-btn');
    const nextTrackBtn = document.getElementById('next-track-btn');
    const albumArt = document.getElementById('album-art');
    const songTitle = document.getElementById('song-title');
    const songArtist = document.getElementById('song-artist');

    let currentSongIndex = 0;
    let isPlaying = false;

    function loadSong(song) {
        songTitle.textContent = song.title;
        songArtist.textContent = song.artist;
        albumArt.src = song.art;
        audioPlayer.src = song.src;
    }

    function playSong() {
        isPlaying = true;
        audioPlayer.play();
        playPauseBtn.textContent = '⏸️';
    }

    function pauseSong() {
        isPlaying = false;
        audioPlayer.pause();
        playPauseBtn.textContent = '▶️';
    }

    function prevSong() {
        currentSongIndex--;
        if (currentSongIndex < 0) {
            currentSongIndex = playlist.length - 1;
        }
        loadSong(playlist[currentSongIndex]);
        playSong();
    }

    function nextSong() {
        currentSongIndex++;
        if (currentSongIndex >= playlist.length) {
            currentSongIndex = 0;
        }
        loadSong(playlist[currentSongIndex]);
        playSong();
    }

    // Music Player Event Listeners
    playPauseBtn.addEventListener('click', () => {
        if (isPlaying) {
            pauseSong();
        } else {
            playSong();
        }
    });

    prevTrackBtn.addEventListener('click', prevSong);
    nextTrackBtn.addEventListener('click', nextSong);
    audioPlayer.addEventListener('ended', nextSong);


    // --- FINAL INITIALIZATION ---
    // This code runs once at the very start to set everything up.

    showSlide(0); // Set the first slide as active
    loadSong(playlist[currentSongIndex]); // Load the first song info
    showPage(currentPageIndex); // Show the first page (welcome)

}); // This is the closing bracket for 'DOMContentLoaded'