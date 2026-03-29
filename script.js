const rsvpForm = document.getElementById('rsvpForm');
const submitBtn = document.getElementById('submitBtn');
const loader = document.getElementById('loader');
const formStatus = document.getElementById('formStatus');

// SUBSTITUA POR SUA URL DO GOOGLE APPS SCRIPT APÓS PUBLICAR
const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbzPK82o5KrnwBCrzMzFBwiJH4FWtZI5bDe9SdKXWsMNy9mzhMCzciVXROpnxCn3KWOjLQ/exec';

rsvpForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Visual feedback
    submitBtn.disabled = true;
    loader.style.display = 'block';
    formStatus.style.display = 'none';
    formStatus.className = 'form-status';

    const formData = new FormData(rsvpForm);
    const data = Object.fromEntries(formData.entries());

    try {
        const response = await fetch(GOOGLE_SCRIPT_URL, {
            method: 'POST',
            mode: 'no-cors',
            cache: 'no-cache',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data)
        });

        showStatus('Confirmação enviada com sucesso! Esperamos você lá.', 'success');
        rsvpForm.reset();

    } catch (error) {
        console.error('Erro ao enviar:', error);
        showStatus('Ocorreu um erro ao enviar sua confirmação. Por favor, tente novamente.', 'error');
    } finally {
        submitBtn.disabled = false;
        loader.style.display = 'none';
    }
});

function showStatus(message, type) {
    formStatus.textContent = message;
    formStatus.className = 'form-status ' + type;
    formStatus.style.display = 'block';
}
