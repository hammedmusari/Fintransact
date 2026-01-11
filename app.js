// Function to simulate a real API call
async function loadDemoData() {
    try {
        // 1. Fetch the data from your local file
        const response = await fetch('./data.json');
        const data = await response.json();

        // 2. Simulate a slight delay so we can see the "Loading" state
        setTimeout(() => {
            // 3. Update the HTML with the data from JSON
            document.getElementById('app-name').innerText = data.appName;
            document.getElementById('revenue').innerText = data.stats.revenue;

            const listElement = document.getElementById('project-list');
            listElement.classList.remove('loading');
            listElement.innerHTML = ''; // Clear the "Loading projects..." text

            data.projects.forEach(project => {
                const li = document.createElement('li');
                li.innerHTML = `${project.name} <span class="status-tag">${project.status}</span>`;
                listElement.appendChild(li);
            });
        }, 1000); // 1 second delay

    } catch (error) {
        console.error("Oops, could not load data:", error);
    }
}

// Run the function
loadDemoData();