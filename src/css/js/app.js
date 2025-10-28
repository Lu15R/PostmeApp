let MAIN;
let MODAL_POST;
let BTN_SHOW_POST;
let BTN_CANCEL_POST;

/** Funcioness */
const showPostModal = () => {
    MAIN.style.display = "none";
    MODAL_POST.style.display = "block";

    setTimeout(() => {
        MODAL_POST.style.transform = "translateY(0)";
    });
}

const closePostModal = () => {
    MAIN.style.display = "block";
    MODAL_POST.style.transform = "translateY(100vh)";
}

/**Cuando se cargue todo mi documento*/
window.addEventListener('load', ()=>{
    MAIN = Document.querySelector('#modal-post-section');
    BTN_CANCEL_POST_POST = document.querySelector('#btn-upload-post');
    BTN_CANCEL_POST= document.querySelector('#btn-post-cancel')

    /** Agregar eventos a botones*/
    BTN_SHOW_POST.addEventListener('click', showPostModal);
    BTN_CANCEL_POST.addEventListener('click, closePostModal')
})