// Tab functionality
const tabButtons = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

tabButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons and contents
        tabButtons.forEach(btn => btn.classList.remove('active'));
        tabContents.forEach(content => content.classList.remove('active'));

        // Add active class to clicked button
        button.classList.add('active');

        // Show corresponding content
        const tabId = button.getAttribute('data-tab');
        document.getElementById(tabId).classList.add('active');
    });
});

// Dropdown menu toggle (for mobile if needed, but already CSS hover)
document.querySelector('.dropdown-toggle').addEventListener('click', function(e) {
    e.preventDefault();
    const menu = this.nextElementSibling;
    menu.classList.toggle('show');
});

// Hamburger menu toggle
const hamburger = document.getElementById('hamburger');
const nav = document.querySelector('.nav');

hamburger.addEventListener('click', () => {
    nav.classList.toggle('active');
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (!nav.contains(e.target) && !hamburger.contains(e.target)) {
        nav.classList.remove('active');
    }
});

// Quiz button click
document.querySelector('.quiz-btn').addEventListener('click', () => {
    alert('Redirecting to HTML Quiz...');
});

// Download button click
document.querySelector('.download-btn').addEventListener('click', () => {
    alert('Downloading HTML Notes PDF...');
    // In a real app, this would trigger a download
});

// Topic buttons click
document.querySelectorAll('.topic-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        alert(`Navigating to ${btn.textContent} course...`);
    });
});

// Login button click
document.querySelector('.login-btn').addEventListener('click', () => {
    window.open('login.html', '_blank');
});

// Responsive video
function makeVideoResponsive() {
    const iframes = document.querySelectorAll('iframe');
    iframes.forEach(iframe => {
        const wrapper = iframe.parentElement;
        if (wrapper.classList.contains('video-container')) {
            const aspectRatio = (iframe.height / iframe.width) * 100;
            wrapper.style.paddingBottom = aspectRatio + '%';
        }
    });
}

window.addEventListener('load', makeVideoResponsive);
window.addEventListener('resize', makeVideoResponsive);