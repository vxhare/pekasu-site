// Pekasú Application
// Note: innerHTML usage is safe here as all data comes from our own static arrays

document.addEventListener('DOMContentLoaded', () => {
  initCollection();
  initFilters();
  initVerifyForm();
  initRegisterForm();
  updateRegisteredCount();
});

// ================================
// Collection Grid
// ================================
function initCollection() {
  const grid = document.getElementById('collection-grid');
  if (!grid) return;

  renderCharacters(CHARACTERS);
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

function renderCharacters(characters) {
  const grid = document.getElementById('collection-grid');
  grid.textContent = ''; // Clear existing

  characters.forEach(char => {
    const article = document.createElement('article');
    article.className = 'character-card';
    article.dataset.rarity = char.rarity;

    const imageDiv = document.createElement('div');
    imageDiv.className = 'character-image';
    const iconSpan = document.createElement('span');
    iconSpan.className = 'rarity-icon';
    iconSpan.textContent = char.symbol;
    imageDiv.appendChild(iconSpan);

    const infoDiv = document.createElement('div');
    infoDiv.className = 'character-info-card';

    const headerDiv = document.createElement('div');
    headerDiv.className = 'character-header';
    const nameSpan = document.createElement('span');
    nameSpan.className = 'character-name-card';
    nameSpan.textContent = char.name;
    const numberSpan = document.createElement('span');
    numberSpan.className = 'character-number';
    numberSpan.textContent = '#' + String(char.number).padStart(2, '0');
    headerDiv.appendChild(nameSpan);
    headerDiv.appendChild(numberSpan);

    const movementDiv = document.createElement('div');
    movementDiv.className = 'character-movement';
    movementDiv.textContent = char.movement;

    const artistDiv = document.createElement('div');
    artistDiv.className = 'character-artist';
    artistDiv.textContent = char.artist;

    infoDiv.appendChild(headerDiv);
    infoDiv.appendChild(movementDiv);
    infoDiv.appendChild(artistDiv);

    article.appendChild(imageDiv);
    article.appendChild(infoDiv);
    grid.appendChild(article);
  });
}

// ================================
// Filters
// ================================
function initFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;
      if (filter === 'all') {
        renderCharacters(CHARACTERS);
      } else {
        const filtered = CHARACTERS.filter(c => c.rarity === filter);
        renderCharacters(filtered);
      }
    });
  });
}

// ================================
// Verify Form
// ================================
function initVerifyForm() {
  const form = document.getElementById('verify-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = document.getElementById('print-id-input');
    const printId = input.value.trim().toUpperCase();
    if (!printId) return;
    verifyPrint(printId);
  });
}

function verifyPrint(printId) {
  const resultDiv = document.getElementById('verify-result');
  resultDiv.textContent = '';

  const record = REGISTRY[printId];

  if (record) {
    const char = getCharacterByName(record.character);
    const card = createVerifySuccessCard(record, char, printId);
    resultDiv.appendChild(card);
  } else {
    const isValidFormat = /^PKS-[A-Z]+-\d{3}-\d{3}$/.test(printId);
    const card = createVerifyErrorCard(isValidFormat);
    resultDiv.appendChild(card);
  }
}

function createVerifySuccessCard(record, char, printId) {
  const card = document.createElement('div');
  card.className = 'result-card success';

  // Header
  const header = document.createElement('div');
  header.className = 'result-header';
  const icon = document.createElement('div');
  icon.className = 'result-icon';
  icon.textContent = '✓';
  const title = document.createElement('span');
  title.className = 'result-title';
  title.textContent = 'Authentic Pekasú Print';
  header.appendChild(icon);
  header.appendChild(title);

  // Details
  const details = document.createElement('div');
  details.className = 'result-details';

  const rows = [
    { label: 'Character', value: record.character + ' ' + (char ? char.symbol : '') },
    { label: 'Edition', value: record.edition + ' of ' + record.editionTotal, mono: true },
    { label: 'Print ID', value: printId, mono: true },
    { label: 'Created', value: formatDate(record.created), mono: true },
  ];

  rows.forEach(row => {
    const rowDiv = document.createElement('div');
    rowDiv.className = 'data-row';
    const label = document.createElement('span');
    label.className = 'data-label';
    label.textContent = row.label;
    const value = document.createElement('span');
    value.className = 'data-value' + (row.mono ? ' mono' : '');
    value.textContent = row.value;
    rowDiv.appendChild(label);
    rowDiv.appendChild(value);
    details.appendChild(rowDiv);
  });

  // Status row with dot
  const statusRow = document.createElement('div');
  statusRow.className = 'data-row';
  const statusLabel = document.createElement('span');
  statusLabel.className = 'data-label';
  statusLabel.textContent = 'Status';
  const statusValue = document.createElement('span');
  statusValue.className = 'data-value';
  const statusDot = document.createElement('span');
  statusDot.className = 'status-dot';
  statusDot.style.background = record.status === 'registered' ? 'var(--success)' : 'var(--text-muted)';
  statusValue.appendChild(statusDot);
  statusValue.appendChild(document.createTextNode(' ' + capitalizeFirst(record.status)));
  statusRow.appendChild(statusLabel);
  statusRow.appendChild(statusValue);
  details.appendChild(statusRow);

  // Owner
  if (record.owner) {
    const ownerRow = document.createElement('div');
    ownerRow.className = 'data-row';
    const ownerLabel = document.createElement('span');
    ownerLabel.className = 'data-label';
    ownerLabel.textContent = 'Owner';
    const ownerValue = document.createElement('span');
    ownerValue.className = 'data-value';
    ownerValue.textContent = record.owner;
    ownerRow.appendChild(ownerLabel);
    ownerRow.appendChild(ownerValue);
    details.appendChild(ownerRow);
  }

  // History
  const historyDiv = document.createElement('div');
  historyDiv.className = 'registry-history';
  historyDiv.style.marginTop = 'var(--space-4)';
  historyDiv.style.paddingTop = 'var(--space-4)';
  historyDiv.style.borderTop = '1px solid var(--border)';

  const historyTitle = document.createElement('span');
  historyTitle.className = 'history-title';
  historyTitle.textContent = 'Provenance';

  const timeline = document.createElement('div');
  timeline.className = 'history-timeline';

  record.history.forEach(h => {
    const event = document.createElement('div');
    event.className = 'history-event';
    const date = document.createElement('span');
    date.className = 'event-date mono';
    date.textContent = formatDateShort(h.date);
    const text = document.createElement('span');
    text.className = 'event-text';
    text.textContent = h.event;
    event.appendChild(date);
    event.appendChild(text);
    timeline.appendChild(event);
  });

  historyDiv.appendChild(historyTitle);
  historyDiv.appendChild(timeline);

  card.appendChild(header);
  card.appendChild(details);
  card.appendChild(historyDiv);

  return card;
}

function createVerifyErrorCard(isValidFormat) {
  const card = document.createElement('div');
  card.className = 'result-card error';

  const header = document.createElement('div');
  header.className = 'result-header';
  const icon = document.createElement('div');
  icon.className = 'result-icon';
  icon.textContent = '✕';
  const title = document.createElement('span');
  title.className = 'result-title';
  title.textContent = isValidFormat ? 'Print Not Found' : 'Invalid Format';
  header.appendChild(icon);
  header.appendChild(title);

  const details = document.createElement('div');
  details.className = 'result-details';
  const p = document.createElement('p');
  p.style.color = 'var(--text-secondary)';
  p.style.fontSize = '13px';
  p.textContent = isValidFormat
    ? 'This Print ID was not found in our registry. It may be a counterfeit or not yet registered.'
    : 'Please enter a valid Print ID in the format: PKS-NAME-XXX-XXX';
  details.appendChild(p);

  card.appendChild(header);
  card.appendChild(details);

  return card;
}

// ================================
// Register Form
// ================================
function initRegisterForm() {
  const form = document.getElementById('register-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const printId = document.getElementById('reg-print-id').value.trim().toUpperCase();
    const email = document.getElementById('reg-email').value.trim();
    const name = document.getElementById('reg-name').value.trim();

    registerPrint(printId, email, name);
  });
}

function registerPrint(printId, email, displayName) {
  const resultDiv = document.getElementById('register-result');
  resultDiv.textContent = '';

  // Validate format
  if (!/^PKS-[A-Z]+-\d{3}-\d{3}$/.test(printId)) {
    const p = document.createElement('p');
    p.className = 'error';
    p.textContent = 'Invalid Print ID format';
    resultDiv.className = 'register-result error';
    resultDiv.appendChild(p);
    return;
  }

  // Check if already registered
  if (REGISTRY[printId] && REGISTRY[printId].status === 'registered') {
    const p = document.createElement('p');
    p.className = 'error';
    p.textContent = 'This print is already registered';
    resultDiv.className = 'register-result error';
    resultDiv.appendChild(p);
    return;
  }

  // Simulate registration
  const ownerName = displayName || email.split('@')[0];

  if (!REGISTRY[printId]) {
    const parts = printId.split('-');
    const charName = capitalizeFirst(parts[1].toLowerCase());

    REGISTRY[printId] = {
      character: charName,
      edition: parseInt(parts[3]),
      editionTotal: 50,
      created: "2026-01-15",
      status: "registered",
      owner: '@' + ownerName,
      history: [
        { date: "2026-01-15", event: "Created" },
        { date: new Date().toISOString().split('T')[0], event: 'Registered by @' + ownerName }
      ]
    };
  } else {
    REGISTRY[printId].status = 'registered';
    REGISTRY[printId].owner = '@' + ownerName;
    REGISTRY[printId].history.push({
      date: new Date().toISOString().split('T')[0],
      event: 'Registered by @' + ownerName
    });
  }

  saveRegistry();
  updateRegisteredCount();

  const p = document.createElement('p');
  p.className = 'success';
  p.textContent = '✓ Print registered successfully! Welcome to the collection, @' + ownerName;
  resultDiv.className = 'register-result success';
  resultDiv.appendChild(p);

  document.getElementById('register-form').reset();
}

// ================================
// Registry Persistence
// ================================
function saveRegistry() {
  localStorage.setItem('pekasu-registry', JSON.stringify(REGISTRY));
}

function loadRegistry() {
  const saved = localStorage.getItem('pekasu-registry');
  if (saved) {
    try {
      Object.assign(REGISTRY, JSON.parse(saved));
    } catch (e) {
      console.error('Failed to load registry:', e);
    }
  }
}

function updateRegisteredCount() {
  const countEl = document.getElementById('registered-count');
  if (!countEl) return;

  const count = Object.values(REGISTRY).filter(r => r.status === 'registered').length;
  countEl.textContent = count;
}

loadRegistry();

// ================================
// Utility Functions
// ================================
function formatDate(dateStr) {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function formatDateShort(dateStr) {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

function capitalizeFirst(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

// ================================
// Smooth scroll
// ================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
