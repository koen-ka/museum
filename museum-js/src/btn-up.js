const BtnUp = () => {

    console.log('btn-up');

    const btn = document.getElementById('btn-up');

    window.addEventListener('scroll', () => {

        const y = window.scrollY;
        if (y > 100) {
            btn.style.display = 'flex';
        } else {
            btn.style.display = 'none';
        }


    });
    btn.addEventListener('click', () => {
        console.log('btn-up');
        btn.style.display = 'none';
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

export default BtnUp;