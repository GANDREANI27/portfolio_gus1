/* App Logic */

// View Switching
function switchView(viewName) {
    // Hide all views
    document.getElementById('view-dashboard').classList.add('hidden');
    document.getElementById('view-generator').classList.add('hidden');

    // Show selected view
    document.getElementById(`view-${viewName}`).classList.remove('hidden');

    // Update Title
    const title = viewName === 'dashboard' ? 'Tableau de bord' : 'Nouveau Contrat';
    document.getElementById('page-title').innerText = title;

    // Update Sidebar Active State
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
        // Simple check based on text content or we could add data attributes
        if (viewName === 'dashboard' && item.innerText.includes('Tableau')) item.classList.add('active');
        if (viewName === 'generator' && item.innerText.includes('Nouveau')) item.classList.add('active');
    });
}

// Contract Generator Logic
const inputs = {
    client: document.getElementById('input-client'),
    project: document.getElementById('input-project'),
    amount: document.getElementById('input-amount'),
    date: document.getElementById('input-date')
};

const previews = {
    client: document.getElementById('preview-client'),
    project: document.getElementById('preview-project'),
    amount: document.getElementById('preview-amount'),
    date: document.getElementById('preview-date')
};

// Event Listeners for Inputs
Object.keys(inputs).forEach(key => {
    inputs[key].addEventListener('input', (e) => {
        const value = e.target.value;
        if (value) {
            previews[key].innerText = value;
            previews[key].classList.add('highlight'); // Flash effect could be added here
        } else {
            previews[key].innerText = `[${key}]`;
        }
    });
});

// Toggles
function setupToggle(id, targetId) {
    const wrapper = document.getElementById(id);
    const target = document.getElementById(targetId);

    wrapper.addEventListener('click', () => {
        wrapper.classList.toggle('active');
        if (wrapper.classList.contains('active')) {
            target.classList.remove('hidden');
            // Add a small animation class if desired
        } else {
            target.classList.add('hidden');
        }
    });
}

setupToggle('toggle-rights', 'clause-rights');
setupToggle('toggle-deposit', 'clause-deposit');

// Simulation
function simulateGeneration() {
    const btn = document.querySelector('.btn-primary');
    const originalText = btn.innerText;

    btn.innerText = 'Génération en cours...';
    btn.style.opacity = '0.7';

    setTimeout(() => {
        btn.innerText = 'Envoyé avec succès !';
        btn.style.backgroundColor = 'var(--color-mint)';

        // Confetti or success animation could go here

        setTimeout(() => {
            btn.innerText = originalText;
            btn.style.backgroundColor = '';
            btn.style.opacity = '1';
            switchView('dashboard');
        }, 2000);
    }, 1500);
}
