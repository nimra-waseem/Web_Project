// Please see documentation at https://learn.microsoft.com/aspnet/core/client-side/bundling-and-minification
// for details on configuring this project to bundle and minify static web assets.

// Write your JavaScript code.
root {
    --primary: #6366f1;
    --secondary: #8b5cf6;
    --accent: #ec4899;
    --success: #10b981;
    --warning: #f59e0b;
    --light: #f8fafc;
}

body {
    background - color: var(--light);
}

hero - section {
    background: linear - gradient(135deg, var(--primary) 0 %, var(--secondary) 100 %);
    min - height: 85vh;
}

card {
    border: none;
    transition: transform 0.3s ease, box - shadow 0.3s ease;
}

.card:hover {
    transform: translateY(-5px);
    box - shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
}

.feature - card {
    border - left: 4px solid var(--primary);
}

.upload - zone {
    border: 3px dashed var(--primary);
    background - color: #f0f4ff;
    transition: all 0.3s ease;
    cursor: pointer;
}

.upload - zone:hover {
    background - color: #e0e7ff;
    border - color: var(--secondary);
}

.stat - card {
    border - radius: 15px;
}

.navbar - nav.nav - link {
    color: #64748b;
    font - weight: 500;
    padding: 0.5rem 1rem;
}

.navbar - nav.nav - link:hover {
    color: var(--primary);
}

.btn - primary {
    background - color: var(--primary);
    border - color: var(--primary);
}

.btn - primary:hover {
    background - color: var(--secondary);
    border - color: var(--secondary);
}

text - primary {
    color: var(--primary)!important;
}

min - vh - 75 {
    min - height: 75vh;
}