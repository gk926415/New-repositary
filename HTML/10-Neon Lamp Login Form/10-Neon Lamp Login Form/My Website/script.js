// Typewriter + Zoom Animation
const welcomeMessage = "Welcome to My Website";
let typingTimer;

function showWelcome() {
    const overlay = document.getElementById("welcomeOverlay");
    const textElement = document.getElementById("animatedGreeting");
    
    overlay.classList.add("show");
    textElement.textContent = "";
    clearInterval(typingTimer);

    let index = 0;
    typingTimer = setInterval(() => {
        if (index < welcomeMessage.length) {
            textElement.textContent += welcomeMessage.charAt(index);
            index++;
        } else {
            clearInterval(typingTimer);
        }
    }, 70);
}

function closeWelcome() {
    const overlay = document.getElementById("welcomeOverlay");
    overlay.classList.remove("show");
    clearInterval(typingTimer);
}

// Website khulte hi (Page Load par) sabse pehle Welcome Screen dikhane ke liye
window.addEventListener("DOMContentLoaded", () => {
    showWelcome();
});

// Dark / Light Theme Toggle
function toggleTheme() {
    document.body.classList.toggle("dark-mode");
    const btn = document.querySelector(".theme-btn");
    btn.textContent = document.body.classList.contains("dark-mode") ? "Light Mode" : "Dark Mode";
}

// Task / Note List
function addTask() {
    const input = document.getElementById("taskInput");
    const text = input.value.trim();
    if (text === "") return alert("Pehle kuch likhein!");

    const li = document.createElement("li");
    li.innerHTML = `
        <span>${text}</span>
        <button class="delete-btn" onclick="this.parentElement.remove()">Delete</button>
    `;
    document.getElementById("taskList").appendChild(li);
    input.value = "";
}

// Contact Form
function submitForm(event) {
    event.preventDefault();
    const name = document.getElementById("userName").value;
    document.getElementById("formStatus").textContent = `Dhanyavaad ${name}! Aapka message successfully submit ho gaya hai.`;
    event.target.reset();
}
