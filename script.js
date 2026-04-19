const passwordInput = document.getElementById("password");
const strengthText = document.getElementById("strength");

passwordInput.addEventListener("input", () => {
    const value = passwordInput.value;

    if (value.length === 0) {
        strengthText.textContent = "";
        return;
    }

    let strength = "Weak";

    if (value.length > 8 && /[A-Z]/.test(value) && /[0-9]/.test(value)) {
        strength = "Medium";
    }

    if (
        value.length > 12 &&
        /[A-Z]/.test(value) &&
        /[0-9]/.test(value) &&
        /[^A-Za-z0-9]/.test(value)
    ) {
        strength = "Strong";
    }

    strengthText.textContent = "Strength: " + strength;
});

function runScan() {
    const output = document.getElementById("scanOutput");
    output.innerHTML = "";

    // Generate random IP first
    const randomIP = "192.168.0." + Math.floor(Math.random() * 255);

    const lines = [
        "Starting Nmap scan...",
        `Scanning ${randomIP}...`,
        "Host is up (0.003s latency).",
        "Port 80 open (HTTP)",
        "Port 443 open (HTTPS)",
        "Scanning 192.168.0.10...",
        "Host is up.",
        "Port 22 open (SSH)",
        "Scan complete."
    ];

    let i = 0;

    function typeLine() {
        if (i < lines.length) {
            output.innerHTML += lines[i] + "<br>";
            output.scrollTop = output.scrollHeight;
            i++;
            setTimeout(typeLine, 500);
        }
    }

    typeLine();
} const text = "Aspiring IT Support & Cybersecurity Professional";
let index = 0;

function typeEffect() {
    if (index < text.length) {
        document.getElementById("typing").textContent += text.charAt(index);
        index++;
        setTimeout(typeEffect, 50);
    }
}

window.onload = typeEffect;
function generatePassword() {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*";
    let password = "";

    for (let i = 0; i < 12; i++) {
        password += chars.charAt(Math.floor(Math.random() * chars.length));
    }

    document.getElementById("generatedPassword").textContent = password;
}const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {
    const trigger = window.innerHeight * 0.8;

    sections.forEach(section => {
        const top = section.getBoundingClientRect().top;

        if (top < trigger) {
            section.classList.add("show");
        }
    });
});
const navLinks = document.querySelectorAll(".sidebar a");

window.addEventListener("scroll", () => {
    let current = "";

    document.querySelectorAll("section, header").forEach(section => {
        const sectionTop = section.offsetTop;
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }
    });
});document.addEventListener("mousemove", (e) => {
    document.body.style.setProperty("--x", e.clientX + "px");
    document.body.style.setProperty("--y", e.clientY + "px");
});

function submitTicket() {
    const issue = document.getElementById("ticketIssue").value.trim();
    const output = document.getElementById("ticketOutput");

    if (!issue) {
        output.innerHTML = "<p class='ticket-error'>Please describe your issue.</p>";
        return;
    }

    // Generate ticket ID
    const ticketID = "TKT-" + Math.floor(Math.random() * 100000);

    // Determine priority based on keywords
    let priority = "Low";
    let priorityClass = "priority-low";

    if (/crash|down|outage|error|urgent|critical/i.test(issue)) {
        priority = "Critical";
        priorityClass = "priority-critical";
    } else if (/slow|lag|network|connection|email|printer/i.test(issue)) {
        priority = "High";
        priorityClass = "priority-high";
    } else if (/question|help|password|login/i.test(issue)) {
        priority = "Medium";
        priorityClass = "priority-medium";
    }

    // Generate ticket display
    output.innerHTML = `
        <div class="ticket-card ${priorityClass}">
            <p><strong>Ticket ID:</strong> ${ticketID}</p>
            <p><strong>Issue:</strong> ${issue}</p>
            <p><strong>Priority:</strong> <span class="priority-badge">${priority}</span></p>
            <p><strong>Status:</strong> <span class="status-badge">Assigned to Support Team</span></p>
            <p style="margin-top: 10px; font-size: 0.9rem; color: #aaa;">Ticket submitted successfully. Average response time: 2-4 hours.</p>
        </div>
    `;

    document.getElementById("ticketIssue").value = "";
}