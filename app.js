const API_BASE_URL = 'http://localhost:8080/api/libraries'; // Adjust to your backend URL

document.addEventListener('DOMContentLoaded', () => {
    loadLibraries();

    const form = document.getElementById('libraryForm');
    form.addEventListener('submit', addLibrary);
});

async function loadLibraries() {
    try {
        const response = await fetch(API_BASE_URL);
        const libraries = await response.json();
        displayLibraries(libraries);
    } catch (error) {
        console.error('Error loading libraries:', error);
    }
}

function displayLibraries(libraries) {
    const list = document.getElementById('libraryList');
    list.innerHTML = '<h2>Library Items</h2>';
    libraries.forEach(lib => {
        const item = document.createElement('div');
        item.className = 'library-item';
        item.innerHTML = `
            <h3>${lib.name}</h3>
            <p>${lib.description}</p>
            <p>Date: ${new Date(lib.date).toLocaleDateString()}</p>
            <p>Status: ${lib.status}</p>
            <button onclick="deleteLibrary(${lib.id})">Delete</button>
        `;
        list.appendChild(item);
    });
}

async function addLibrary(event) {
    event.preventDefault();
    const name = document.getElementById('name').value;
    const description = document.getElementById('description').value;
    const date = document.getElementById('date').value;
    const status = document.getElementById('status').value;

    const library = { name, description, date, status };

    try {
        const response = await fetch(API_BASE_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(library)
        });
        if (response.ok) {
            loadLibraries();
            document.getElementById('libraryForm').reset();
        } else {
            console.error('Error adding library');
        }
    } catch (error) {
        console.error('Error:', error);
    }
}

async function deleteLibrary(id) {
    try {
        const response = await fetch(`${API_BASE_URL}/${id}`, {
            method: 'DELETE'
        });
        if (response.ok) {
            loadLibraries();
        } else {
            console.error('Error deleting library');
        }
    } catch (error) {
        console.error('Error:', error);
    }
}