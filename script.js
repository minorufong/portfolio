let allProjects = [];

fetch('data/projects.json')
  .then(res => res.json())
  .then(data => {
    allProjects = data;
    displayProjects(data);
  });

function displayProjects(projects) {
  const container = document.getElementById('projects');
  container.innerHTML = '';

  projects.forEach(p => {
    container.innerHTML += `
      <a class="card" href="${p.link}">
        <img src="${p.image}" alt="${p.title}" />
        <h3>${p.title}</h3>
      </a>
    `;
  });
}

function filterProjects(category) {
  document.querySelectorAll('.filters button')
    .forEach(btn => btn.classList.remove('active'));

  event.target.classList.add('active');

  if (category === 'all') {
    displayProjects(allProjects);
  } else {
    const filtered = allProjects.filter(p => p.category === category);
    displayProjects(filtered);
  }
}
