// config.js — the ONE place that knows where the backend lives.
// Loaded before every page script that calls the API.
// Deploying somewhere else? Change API_BASE only here.
window.TechZone = window.TechZone || {};
window.TechZone.API_BASE = 'http://localhost:3000/api';
