<script>
        // 轮播图功能
        let currentSlide = 0;
        const slides = document.querySelectorAll('.banner-slide');
        const totalSlides = slides.length;

        function showSlide(index) {
            slides.forEach(slide => slide.classList.remove('active'));
            slides[index].classList.add('active');
        }

        function nextSlide() {
            currentSlide = (currentSlide + 1) % totalSlides;
            showSlide(currentSlide);
        }
        
        // 初始化
        loadMusic(currentMusicIndex);
        audio.volume = volumeSlider.value;

        // 搜索功能增强
        const searchInput = document.querySelector('.search-container input');
        const searchButton = document.querySelector('.search-container button');

        searchButton.addEventListener('click', function() {
            const searchTerm = searchInput.value.trim();
            if (searchTerm) {
                alert(`搜索: ${searchTerm}\n此功能需要后端支持`);
        });

        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                searchButton.click();
            }
        });
    </script>