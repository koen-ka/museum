const Modal = ({ modal, btnOpen, time = 300 }) => {

    const modalButton = document.getElementById(btnOpen);
    console.log(modalButton);

    const modalContainer = document.getElementById(modal);
    console.log(modalContainer);
    

    const openModal = () => {
        console.log('open modal');
        modalWind();
    };
    
    const closeModal = (event) => {
        console.log('close modal');
        modalContainer.style.display = 'none';

        console.log(event.target);

        modalContainer.innerHTML = '';
    };
    
    function modalWind(){
        console.log('modal wind');
        modalContainer.style.display = 'flex';
        
        const divModal = document.createElement('div');
        divModal.classList.add('modal');
        
        const divHeader = document.createElement('div');
        divHeader.classList.add('modal-header');
        divHeader.innerHTML = `
            <img class="close-button" src="./assets/img/close-btn.svg" alt="Close Btn" id="close-button" />
        `;
        
        const divContent = document.createElement('div');
        divContent.classList.add('modal-content');
        
        // booking
        const divBooking = document.createElement('div');
        divBooking.classList.add('modal-booking');

        // payment
        const divPayment = document.createElement('div');
        divPayment.classList.add('modal-payment');

        modalContainer.appendChild(divModal);
        divModal.appendChild(divHeader);
        divModal.appendChild(divContent);
        divContent.appendChild(divBooking);
        divContent.appendChild(divPayment);
    }

    modalButton.addEventListener('click', openModal);
    modalContainer.addEventListener('click', closeModal);
};

export default Modal;
