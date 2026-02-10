let timeout;

function resetTimer() {
    clearTimeout(timeout);
    timeout = setTimeout(() =>{
        window.location.href = "index.html";
    }, 50000);
}

resetTimer();

document.addEventListener("click", resetTimer);