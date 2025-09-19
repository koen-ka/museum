function ExploreSlider() {
    
    const container = document.querySelector('.section-explore-before-slider');
    const beforeDiv = document.querySelector('.explore-img-before');
    const slider = document.querySelector('.explore-slider');
    let isDragging = false;

    let startWidth = 65;
    beforeDiv.style.width = `${startWidth}%`;
    slider.style.left = `${startWidth - 2}%`;
    console.log(slider.style.left);
    
    const containerRect = container.getBoundingClientRect();

    const containerWidth = containerRect.width;
    console.log(containerWidth);

    slider.addEventListener('mousedown', (e) => {
        e.preventDefault();
        isDragging = true;
    });

    // console.log(window.innerWidth);

    document.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        let xPosition = e.clientX - containerRect.left;
        if (xPosition < 0) xPosition = 0;
        if (xPosition > containerWidth) xPosition = containerWidth;
        const newWidthPercentage = (xPosition / containerWidth) * 100;
        beforeDiv.style.width = `${newWidthPercentage}%`;
        slider.style.left = `${newWidthPercentage - 2}%`;
    });

    document.addEventListener('mouseup', () => {
        isDragging = false;
    });
}

export default ExploreSlider;