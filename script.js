// FloraGuia - Sistema de Glossário de Plantas
// Dados de exemplo expandidos
let plants = [
    {
        id: 1,
        name: "Rosa do Deserto",
        scientific: "Adenium obesum",
        category: "suculentas",
        climate: "desertico",
        difficulty: "facil",
        image: "https://images.unsplash.com/photo-1573160103600-3bf27669b15a?w=400",
        description: "A Rosa do Deserto é uma suculenta ornamental conhecida por suas flores exuberantes e caule grosso que armazena água. Originária da África e da Península Arábica, esta planta desenvolveu adaptações únicas para sobreviver em ambientes áridos.",
        curiosities: "Apesar do nome, não é uma rosa verdadeira. Seu caule pode armazenar água por meses, e algumas variedades podem viver mais de 500 anos. Na natureza, pode atingir até 3 metros de altura.",
        care: {
            watering: "Regue moderadamente no verão (1-2x por semana) e reduza drasticamente no inverno. Deixe o solo secar completamente entre as regas.",
            soil: "Solo bem drenado, arenoso, com pH entre 6.0-7.0. Misture areia grossa, perlita e substrato comum.",
            light: "Sol pleno, pelo menos 6 horas de luz solar direta por dia. Pode tolerar sombra parcial mas florescerá menos.",
            pruning: "Pode após a floração para manter a forma. Use luvas pois a seiva é tóxica.",
            fertilization: "Fertilize mensalmente na primavera/verão com fertilizante para suculentas. Suspenda no inverno."
        },
        distribution: "Nativa do Chifre da África, Península Arábica e Madagascar. Cultivada mundialmente como planta ornamental.",
        popularity: 95,
        dateAdded: new Date('2024-01-15')
    },
    {
        id: 2,
        name: "Espada-de-São-Jorge",
        scientific: "Sansevieria trifasciata",
        category: "ornamentais",
        climate: "tropical",
        difficulty: "facil",
        image: "https://images.unsplash.com/photo-1571511824759-3ed27a67bb27?w=400",
        description: "Planta resistente e elegante, conhecida por suas folhas rígidas e verticais com padrões únicos. É uma das plantas mais indicadas para iniciantes.",
        curiosities: "É conhecida por purificar o ar, removendo toxinas como formaldeído e benzeno. Produz oxigênio durante a noite, sendo ideal para quartos.",
        care: {
            watering: "Regue pouco, apenas quando o solo estiver seco. No inverno, pode passar semanas sem água.",
            soil: "Solo bem drenado, pode ser substrato comum com areia. Tolera diferentes tipos de solo.",
            light: "Adapta-se tanto ao sol quanto à sombra, mas prefere luz indireta brilhante.",
            pruning: "Remova apenas folhas danificadas cortando na base. Não é necessário poda regular.",
            fertilization: "Fertilize 2-3 vezes por ano com fertilizante líquido diluído."
        },
        distribution: "Nativa da África Ocidental, amplamente cultivada como planta de interior no mundo todo.",
        popularity: 88,
        dateAdded: new Date('2024-01-20')
    },
    {
        id: 3,
        name: "Aloe Vera",
        scientific: "Aloe barbadensis",
        category: "medicinais",
        climate: "desertico",
        difficulty: "facil",
        image: "https://images.unsplash.com/photo-1509587584298-0f3b3a3a1797?w=400",
        description: "Suculenta medicinal famosa por suas propriedades curativas. Suas folhas carnosas contêm um gel transparente usado há milênios na medicina tradicional.",
        curiosities: "Cleopatra usava Aloe Vera em sua rotina de beleza. A planta pode sobreviver sem água por até 3 meses e se reproduz através de brotos laterais.",
        care: {
            watering: "Regue profundamente mas com pouca frequência. Deixe o solo secar completamente entre as regas.",
            soil: "Solo arenoso e bem drenado. Evite solos que retêm umidade.",
            light: "Sol pleno a meia-sombra. Pelo menos 4-6 horas de luz solar por dia.",
            pruning: "Corte folhas externas maduras para uso medicinal. Remova folhas secas ou danificadas.",
            fertilization: "Fertilize raramente, 1-2 vezes por ano com fertilizante suculento diluído."
        },
        distribution: "Originária da Península Arábica, cultivada mundialmente em regiões áridas e como planta doméstica.",
        popularity: 92,
        dateAdded: new Date('2024-02-01')
    },
    {
        id: 4,
        name: "Monstera",
        scientific: "Monstera deliciosa",
        category: "ornamentais",
        climate: "tropical",
        difficulty: "medio",
        image: "https://images.unsplash.com/photo-1592150621744-aca64f48394a?w=400",
        description: "Planta tropical popular por suas folhas grandes e perfuradas. É uma trepadeira que pode alcançar grandes dimensões em ambiente adequado.",
        curiosities: "As perfurações nas folhas (fenestração) ajudam a planta a resistir a ventos fortes. Na natureza, pode produzir frutos comestíveis após muitos anos.",
        care: {
            watering: "Mantenha o solo ligeiramente úmido mas não encharcado. Regue quando a superfície estiver seca.",
            soil: "Solo rico em matéria orgânica e bem drenado. Misture húmus e fibra de coco.",
            light: "Luz indireta brilhante. Evite sol direto que pode queimar as folhas.",
            pruning: "Pode para controlar tamanho. Corte acima de um nó para estimular crescimento.",
            fertilization: "Fertilize mensalmente na primavera/verão com fertilizante líquido para plantas verdes."
        },
        distribution: "Nativa das florestas tropicais da América Central e México.",
        popularity: 85,
        dateAdded: new Date('2024-02-10')
    },
    {
        id: 5,
        name: "Lavanda",
        scientific: "Lavandula angustifolia",
        category: "medicinais",
        climate: "temperado",
        difficulty: "medio",
        image: "https://images.unsplash.com/photo-1557240924-4f3361d42d10?w=400",
        description: "Planta aromática conhecida por seu perfume relaxante e propriedades medicinais. Produz flores roxas em espigas densas.",
        curiosities: "O óleo de lavanda é usado há mais de 2500 anos. Roma antiga usava lavanda em banhos públicos. Repele naturalmente insetos como traças e mosquitos.",
        care: {
            watering: "Regue moderadamente. Prefere solo ligeiramente seco a encharcado.",
            soil: "Solo bem drenado, ligeiramente alcalino. Adicione calcário se necessário.",
            light: "Sol pleno, pelo menos 6-8 horas de sol direto por dia.",
            pruning: "Pode após floração, removendo até 1/3 da planta. Estimula nova floração.",
            fertilization: "Pouco fertilizante. Uma aplicação anual de composto orgânico é suficiente."
        },
        distribution: "Nativa da região mediterrânea, cultivada em regiões de clima temperado no mundo todo.",
        popularity: 78,
        dateAdded: new Date('2024-02-15')
    }
];

// Estado da aplicação
let currentPage = 'home';
let currentPlant = null;
let favorites = JSON.parse(localStorage.getItem('floraguia-favorites')) || [];
let currentFilters = {};
let currentPageNumber = 1;
let itemsPerPage = 9;
let filteredPlants = [...plants];
let editingPlantId = null;

// Inicialização
document.addEventListener('DOMContentLoaded', function() {
    showPage('home');
    setupSearchFunctionality();
    updateFavoritesDisplay();
});

// Navegação entre páginas
function showPage(page) {
    // Esconder todas as páginas
    const pages = document.querySelectorAll('.page');
    pages.forEach(p => p.classList.add('hidden'));
    
    // Mostrar página selecionada
    document.getElementById(page + '-page').classList.remove('hidden');
    
    // Atualizar navegação
    const navLinks = document.querySelectorAll('.nav-links a');
    navLinks.forEach(link => link.classList.remove('active'));
    
    const activeLink = document.querySelector(`.nav-links a[onclick*="${page}"]`);
    if (activeLink) activeLink.classList.add('active');
    
    currentPage = page;
    
    // Executar funções específicas da página
    switch(page) {
        case 'glossary':
            loadGlossaryPage();
            break;
        case 'favorites':
            loadFavoritesPage();
            break;
        case 'admin':
            loadAdminPage();
            break;
        case 'plant-detail':
            // Será carregada através de showPlantDetail()
            break;
    }
}

// Funcionalidade de busca
function setupSearchFunctionality() {
    const searchInput = document.getElementById('main-search');
    const suggestions = document.getElementById('search-suggestions');
    
    searchInput.addEventListener('input', function() {
        const query = this.value.toLowerCase().trim();
        
        if (query.length < 2) {
            suggestions.style.display = 'none';
            return;
        }
        
        const matches = plants.filter(plant => 
            plant.name.toLowerCase().includes(query) ||
            plant.scientific.toLowerCase().includes(query)
        ).slice(0, 5);
        
        if (matches.length > 0) {
            suggestions.innerHTML = matches.map(plant => 
                `<div class="suggestion-item" onclick="selectPlant(${plant.id})">
                    <strong>${plant.name}</strong><br>
                    <small>${plant.scientific}</small>
                </div>`
            ).join('');
            suggestions.style.display = 'block';
        } else {
            suggestions.style.display = 'none';
        }
    });
    
    // Fechar sugestões ao clicar fora
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.search-bar')) {
            suggestions.style.display = 'none';
        }
    });
    
    // Buscar ao pressionar Enter
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            const query = this.value.toLowerCase().trim();
            if (query) {
                searchPlants(query);
            }
        }
    });
}

function selectPlant(plantId) {
    const plant = plants.find(p => p.id === plantId);
    if (plant) {
        showPlantDetail(plant);
        document.getElementById('search-suggestions').style.display = 'none';
        document.getElementById('main-search').value = '';
    }
}

function searchPlants(query) {
    currentFilters.search = query;
    showPage('glossary');
}

// Página do glossário
function loadGlossaryPage() {
    applyFilters();
}

function applyFilters() {
    document.getElementById('plants-loading').classList.remove('hidden');
    
    // Simular loading
    setTimeout(() => {
        filteredPlants = plants.filter(plant => {
            const categoryFilter = document.getElementById('category-filter').value;
            const climateFilter = document.getElementById('climate-filter').value;
            const difficultyFilter = document.getElementById('difficulty-filter').value;
            const searchQuery = currentFilters.search?.toLowerCase() || '';
            
            let matches = true;
            
            if (categoryFilter && plant.category !== categoryFilter) matches = false;
            if (climateFilter && plant.climate !== climateFilter) matches = false;
            if (difficultyFilter && plant.difficulty !== difficultyFilter) matches = false;
            if (searchQuery && !plant.name.toLowerCase().includes(searchQuery) && 
                !plant.scientific.toLowerCase().includes(searchQuery)) matches = false;
            
            return matches;
        });
        
        currentPageNumber = 1;
        renderPlantsGrid();
        renderPagination();
        document.getElementById('plants-loading').classList.add('hidden');
    }, 500);
}

function clearFilters() {
    document.getElementById('category-filter').value = '';
    document.getElementById('climate-filter').value = '';
    document.getElementById('difficulty-filter').value = '';
    currentFilters = {};
    applyFilters();
}

function renderPlantsGrid() {
    const grid = document.getElementById('plants-grid');
    const startIndex = (currentPageNumber - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const plantsToShow = filteredPlants.slice(startIndex, endIndex);
    
    if (plantsToShow.length === 0) {
        grid.innerHTML = '<div class="text-center"><h3>Nenhuma planta encontrada</h3><p>Tente ajustar os filtros de busca.</p></div>';
        return;
    }
    
    grid.innerHTML = plantsToShow.map(plant => createPlantCard(plant)).join('');
}

function createPlantCard(plant) {
    const isFavorite = favorites.includes(plant.id);
    return `
        <div class="plant-card fade-in" onclick="showPlantDetail(${JSON.stringify(plant).replace(/"/g, '&quot;')})">
            <img class="plant-image" src="${plant.image}" alt="${plant.name}" 
                 onerror="this.style.background='linear-gradient(45deg, #f0f0f0, #e0e0e0)'">
            <div class="plant-info">
                <div class="plant-name">${plant.name} ${isFavorite ? '⭐' : ''}</div>
                <div class="plant-scientific">${plant.scientific}</div>
                <div class="plant-tags">
                    <span class="tag">${getCategoryLabel(plant.category)}</span>
                    <span class="tag">${getDifficultyLabel(plant.difficulty)}</span>
                </div>
            </div>
        </div>
    `;
}

function renderPagination() {
    const pagination = document.getElementById('pagination');
    const totalPages = Math.ceil(filteredPlants.length / itemsPerPage);
    
    if (totalPages <= 1) {
        pagination.innerHTML = '';
        return;
    }
    
    let paginationHTML = '';
    
    // Botão anterior
    if (currentPageNumber > 1) {
        paginationHTML += `<button class="page-btn" onclick="changePage(${currentPageNumber - 1})">←</button>`;
    }
    
    // Páginas
    for (let i = 1; i <= totalPages; i++) {
        if (i === currentPageNumber || i === 1 || i === totalPages || 
            (i >= currentPageNumber - 1 && i <= currentPageNumber + 1)) {
            paginationHTML += `<button class="page-btn ${i === currentPageNumber ? 'active' : ''}" 
                              onclick="changePage(${i})">${i}</button>`;
        } else if (i === currentPageNumber - 2 || i === currentPageNumber + 2) {
            paginationHTML += '<span>...</span>';
        }
    }
    
    // Botão próximo
    if (currentPageNumber < totalPages) {
        paginationHTML += `<button class="page-btn" onclick="changePage(${currentPageNumber + 1})">→</button>`;
    }
    
    pagination.innerHTML = paginationHTML;
}

function changePage(page) {
    currentPageNumber = page;
    renderPlantsGrid();
    renderPagination();
    window.scrollTo({top: 0, behavior: 'smooth'});
}

// Detalhes da planta
function showPlantDetail(plant) {
    if (typeof plant === 'string') {
        plant = JSON.parse(plant);
    }
    
    currentPlant = plant;
    
    // Preencher informações
    document.getElementById('plant-detail-name').textContent = plant.name;
    document.getElementById('plant-detail-scientific').textContent = plant.scientific;
    document.getElementById('plant-description').textContent = plant.description;
    document.getElementById('plant-curiosities').textContent = plant.curiosities;
    document.getElementById('plant-distribution').textContent = plant.distribution;
    
    // Cuidados
    document.getElementById('care-watering').textContent = plant.care.watering;
    document.getElementById('care-soil').textContent = plant.care.soil;
    document.getElementById('care-light').textContent = plant.care.light;
    document.getElementById('care-pruning').textContent = plant.care.pruning;
    document.getElementById('care-fertilization').textContent = plant.care.fertilization;
    
    // Imagem
    document.getElementById('main-plant-image').src = plant.image;
    document.getElementById('main-plant-image').alt = plant.name;
    
    // Botão de favorito
    updateFavoriteButton();
    
    showPage('plant-detail');
}

// Sistema de favoritos
function toggleFavorite() {
    if (!currentPlant) return;
    
    const index = favorites.indexOf(currentPlant.id);
    if (index === -1) {
        favorites.push(currentPlant.id);
    } else {
        favorites.splice(index, 1);
    }
    
    localStorage.setItem('floraguia-favorites', JSON.stringify(favorites));
    updateFavoriteButton();
    updateFavoritesDisplay();
}

function updateFavoriteButton() {
    const btn = document.getElementById('favorite-btn');
    const isFavorite = favorites.includes(currentPlant?.id);
    
    if (isFavorite) {
        btn.textContent = '⭐ Favoritada';
        btn.classList.add('favorited');
    } else {
        btn.textContent = '⭐ Favoritar';
        btn.classList.remove('favorited');
    }
}

function updateFavoritesDisplay() {
    // Atualizar contador na navegação se necessário
    // Pode ser implementado futuramente
}

// Página de favoritos
function loadFavoritesPage() {
    const favoritePlants = plants.filter(plant => favorites.includes(plant.id));
    const grid = document.getElementById('favorites-grid');
    const noFavorites = document.getElementById('no-favorites');
    
    if (favoritePlants.length === 0) {
        grid.innerHTML = '';
        noFavorites.classList.remove('hidden');
    } else {
        grid.innerHTML = favoritePlants.map(plant => createPlantCard(plant)).join('');
        noFavorites.classList.add('hidden');
    }
}

// Funções da página inicial
function showPopularPlants() {
    currentFilters.popular = true;
    filteredPlants = [...plants].sort((a, b) => b.popularity - a.popularity);
    showPage('glossary');
}

function showRecentPlants() {
    currentFilters.recent = true;
    filteredPlants = [...plants].sort((a, b) => new Date(b.dateAdded) - new Date(a.dateAdded));
    showPage('glossary');
}

function showBeginnerPlants() {
    document.getElementById('difficulty-filter').value = 'facil';
    currentFilters.difficulty = 'facil';
    showPage('glossary');
}

// Painel administrativo
function loadAdminPage() {
    loadPlantsForAdmin();
}

function loadPlantsForAdmin() {
    const grid = document.getElementById('admin-plants-grid');
    grid.innerHTML = plants.map(plant => createAdminPlantCard(plant)).join('');
}

function createAdminPlantCard(plant) {
    return `
        <div class="plant-card">
            <img class="plant-image" src="${plant.image}" alt="${plant.name}" 
                 onerror="this.style.background='linear-gradient(45deg, #f0f0f0, #e0e0e0)'">
            <div class="plant-info">
                <div class="plant-name">${plant.name}</div>
                <div class="plant-scientific">${plant.scientific}</div>
                <div class="plant-tags">
                    <span class="tag">${getCategoryLabel(plant.category)}</span>
                    <span class="tag">${getDifficultyLabel(plant.difficulty)}</span>
                </div>
                <div class="mt-2">
                    <button class="btn btn-secondary" onclick="editPlant(${plant.id})">Editar</button>
                    <button class="btn btn-danger" onclick="deletePlant(${plant.id})">Excluir</button>
                </div>
            </div>
        </div>
    `;
}

// Modal de adicionar/editar planta
function showAddPlantModal() {
    editingPlantId = null;
    document.getElementById('modal-title').textContent = 'Adicionar Planta';
    document.getElementById('plant-form').reset();
    document.getElementById('plant-modal').style.display = 'block';
}

function editPlant(plantId) {
    const plant = plants.find(p => p.id === plantId);
    if (!plant) return;
    
    editingPlantId = plantId;
    document.getElementById('modal-title').textContent = 'Editar Planta';
    
    // Preencher formulário
    document.getElementById('form-name').value = plant.name;
    document.getElementById('form-scientific').value = plant.scientific;
    document.getElementById('form-category').value = plant.category;
    document.getElementById('form-climate').value = plant.climate;
    document.getElementById('form-difficulty').value = plant.difficulty;
    document.getElementById('form-image').value = plant.image;
    document.getElementById('form-description').value = plant.description;
    document.getElementById('form-curiosities').value = plant.curiosities;
    document.getElementById('form-watering').value = plant.care.watering;
    document.getElementById('form-soil').value = plant.care.soil;
    document.getElementById('form-light').value = plant.care.light;
    document.getElementById('form-pruning').value = plant.care.pruning;
    document.getElementById('form-fertilization').value = plant.care.fertilization;
    document.getElementById('form-distribution').value = plant.distribution;
    
    document.getElementById('plant-modal').style.display = 'block';
}

function deletePlant(plantId) {
    if (confirm('Tem certeza que deseja excluir esta planta?')) {
        plants = plants.filter(p => p.id !== plantId);
        loadPlantsForAdmin();
        
        // Remover dos favoritos se existir
        const favIndex = favorites.indexOf(plantId);
        if (favIndex !== -1) {
            favorites.splice(favIndex, 1);
            localStorage.setItem('floraguia-favorites', JSON.stringify(favorites));
        }
        
        alert('Planta excluída com sucesso!');
    }
}

function closeModal() {
    document.getElementById('plant-modal').style.display = 'none';
    editingPlantId = null;
}

// Formulário de planta
document.getElementById('plant-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = {
        name: document.getElementById('form-name').value,
        scientific: document.getElementById('form-scientific').value,
        category: document.getElementById('form-category').value,
        climate: document.getElementById('form-climate').value,
        difficulty: document.getElementById('form-difficulty').value,
        image: document.getElementById('form-image').value || 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400',
        description: document.getElementById('form-description').value,
        curiosities: document.getElementById('form-curiosities').value,
        care: {
            watering: document.getElementById('form-watering').value,
            soil: document.getElementById('form-soil').value,
            light: document.getElementById('form-light').value,
            pruning: document.getElementById('form-pruning').value,
            fertilization: document.getElementById('form-fertilization').value
        },
        distribution: document.getElementById('form-distribution').value,
        popularity: Math.floor(Math.random() * 100),
        dateAdded: new Date()
    };
    
    if (editingPlantId) {
        // Editar planta existente
        const index = plants.findIndex(p => p.id === editingPlantId);
        if (index !== -1) {
            plants[index] = { ...plants[index], ...formData };
            alert('Planta atualizada com sucesso!');
        }
    } else {
        // Adicionar nova planta
        formData.id = Math.max(...plants.map(p => p.id)) + 1;
        plants.push(formData);
        alert('Planta adicionada com sucesso!');
    }
    
    closeModal();
    loadPlantsForAdmin();
});

// Utilitários
function getCategoryLabel(category) {
    const labels = {
        'suculentas': 'Suculentas',
        'medicinais': 'Medicinais',
        'ornamentais': 'Ornamentais',
        'frutiferas': 'Frutíferas'
    };
    return labels[category] || category;
}

function getDifficultyLabel(difficulty) {
    const labels = {
        'facil': 'Fácil',
        'medio': 'Médio',
        'dificil': 'Difícil'
    };
    return labels[difficulty] || difficulty;
}

// Fechar modal ao clicar fora
window.onclick = function(event) {
    const modal = document.getElementById('plant-modal');
    if (event.target === modal) {
        closeModal();
    }
}