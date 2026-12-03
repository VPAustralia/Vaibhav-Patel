console.log("Vaibhav Patel Website Loaded");
document.addEventListener('DOMContentLoaded', function () {

    const track = document.querySelector('.projects-track');
    const nextBtn = document.querySelector('.next-btn');
    const prevBtn = document.querySelector('.prev-btn');

    if (!track || !nextBtn || !prevBtn) return;

    let currentPosition = 0;
    const cardWidth = 345;

    nextBtn.addEventListener('click', function () {

        const maxPosition =
            (track.scrollWidth - track.parentElement.offsetWidth);

        currentPosition += cardWidth;

        if (currentPosition > maxPosition) {
            currentPosition = maxPosition;
        }

        track.style.transform =
            `translateX(-${currentPosition}px)`;

    });

    prevBtn.addEventListener('click', function () {

        currentPosition -= cardWidth;

        if (currentPosition < 0) {
            currentPosition = 0;
        }

        track.style.transform =
            `translateX(-${currentPosition}px)`;

    });

});
