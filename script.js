
document.addEventListener("DOMContentLoaded", function() {
    const body = document.body;
    const themeToggle = document.getElementById("theme-toggle");
    const themeIcon = document.getElementById("theme-icon");
    const backgroundImage = document.getElementById("background-image");

   
    body.style.opacity = "0";
    body.style.transition = "opacity 0.35s ease, background-color 0.4s ease, color 0.4s ease";

    requestAnimationFrame(function() {
        body.style.opacity = "1";
    });

 
    function applyTheme(theme) {
        if (theme === "light") {
            body.classList.remove("dark-theme");
            body.classList.add("light-theme");
        } else {
            body.classList.remove("light-theme");
            body.classList.add("dark-theme");
        }

        if (themeToggle) {
            themeToggle.setAttribute("aria-label",
                theme === "light" ? "Switch to dark theme" : "Switch to light theme"
            );
        }

        if (themeIcon) {
            themeIcon.src = themeIcon.dataset[theme + "Src"];
            themeIcon.srcset = themeIcon.dataset[theme + "Srcset"];
        }

        if (backgroundImage) {
            backgroundImage.src = backgroundImage.dataset[theme + "Src"];
            backgroundImage.srcset = backgroundImage.dataset[theme + "Srcset"];
        }
    }

    const savedTheme = localStorage.getItem("portfolio-theme") || "dark";
    applyTheme(savedTheme);

    if (themeToggle) {
        themeToggle.addEventListener("click", function() {
            const isDark = body.classList.contains("dark-theme");
            const nextTheme = isDark ? "light" : "dark";

            applyTheme(nextTheme);
            localStorage.setItem("portfolio-theme", nextTheme);
        });
    }


    const navButtons = document.querySelectorAll(".next-button");

    navButtons.forEach(function(button) {
        button.addEventListener("click", function(event) {
            const destination = button.getAttribute("href");

            if (destination) {
                event.preventDefault();
                body.style.opacity = "0";

                setTimeout(function() {
                    window.location.href = destination;
                }, 350);
            }
        });
    });


    const slides = document.querySelectorAll(".exp-slide");
    const prevSlideBtn = document.getElementById("prev-slide");
    const nextSlideBtn = document.getElementById("next-slide");
    const slideIndicator = document.getElementById("slide-indicator");

    const audioItems = document.querySelectorAll(".audio-item");
    const audioButtons = document.querySelectorAll(".audio-btn");
    const allAudios = document.querySelectorAll(".left-audio-box audio");

 
    function resetAllAudioLabels() {
        allAudios.forEach(function(audio) {
            audio.pause();
        });

        audioButtons.forEach(function(btn) {
            btn.textContent = btn.textContent.replace("⏸", "▶");
        });
    }

    if (slides.length > 0 && prevSlideBtn && nextSlideBtn) {
        let currentSlide = 0;

    
        function showSlide(index) {
            currentSlide = index;

            slides.forEach(function(slide, i) {
                if (i === index) {
                    slide.classList.add("active");
                    slide.style.opacity = "0";

                    requestAnimationFrame(function() {
                        slide.style.transition = "opacity 0.25s ease";
                        slide.style.opacity = "1";
                    });
                } else {
                    slide.classList.remove("active");
                    slide.style.opacity = "0";
                }
            });

            if (slideIndicator) {
                slideIndicator.textContent = (index + 1) + " / " + slides.length;
            }

            audioItems.forEach(function(item, i) {
                item.classList.toggle("active", i === index);
            });

            resetAllAudioLabels();
        }

     
        prevSlideBtn.addEventListener("click", function() {
            const prevIndex = (currentSlide - 1 + slides.length) % slides.length;
            showSlide(prevIndex);
        });

    
        nextSlideBtn.addEventListener("click", function() {
            const nextIndex = (currentSlide + 1) % slides.length;
            showSlide(nextIndex);
        });

     
        audioButtons.forEach(function(btn, i) {
            btn.addEventListener("click", function() {
                const targetAudio = document.getElementById(btn.dataset.audio);

                if (!targetAudio) return;

                if (targetAudio.paused) {
                    if (currentSlide !== i) {
                        showSlide(i);
                    }

                    allAudios.forEach(function(audio) {
                        audio.pause();
                    });

                    resetAllAudioLabels();
                    targetAudio.play();
                    btn.textContent = btn.textContent.replace("▶", "⏸");
                } else {
                    targetAudio.pause();
                    btn.textContent = btn.textContent.replace("⏸", "▶");
                }
            });
        });

      
        allAudios.forEach(function(audio) {
            audio.addEventListener("ended", resetAllAudioLabels);
        });
    }
});


window.addEventListener("pageshow", function(event) {
    if (event.persisted) {
        document.body.style.opacity = "1";
    }
});
