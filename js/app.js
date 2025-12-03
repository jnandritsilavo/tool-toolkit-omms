      // Extended Color Data with more colors
        const colors = [
            // Primary Colors
            {
                name: 'Scouting Purple',
                hex: '#622599',
                rgb: { r: 98, g: 37, b: 153 },
                cmyk: { c: 79, m: 94, y: 0, k: 0 },
                pantone: 'Violet C',
                category: ['primary'],
                description: 'Couleur héroïque principale de la marque Scout',
                isPrimary: true
            },
            {
                name: 'Canvas White',
                hex: '#ffffff',
                rgb: { r: 255, g: 255, b: 255 },
                cmyk: { c: 0, m: 0, y: 0, k: 0 },
                pantone: '-',
                category: ['primary'],
                description: 'Blanc pur pour les fonds et contrastes',
                isPrimary: true
            },
            {
                name: 'Midnight Purple',
                hex: '#4d006e',
                rgb: { r: 77, g: 0, b: 110 },
                cmyk: { c: 80, m: 100, y: 0, k: 45 },
                pantone: '2627 C',
                category: ['primary', 'cool'],
                description: 'Purple foncé pour les accents et dégradés',
                isPrimary: true
            },
            // Secondary Colors - Warm
            {
                name: 'Blossom Pink',
                hex: '#ff8dff',
                rgb: { r: 255, g: 141, b: 255 },
                cmyk: { c: 5, m: 45, y: 0, k: 0 },
                pantone: '231 C',
                category: ['warm'],
                description: 'Rose vif représentant la flore'
            },
            {
                name: 'Fire Red',
                hex: '#ff5655',
                rgb: { r: 255, g: 86, b: 85 },
                cmyk: { c: 0, m: 80, y: 60, k: 0 },
                pantone: '1785 C',
                category: ['warm'],
                description: 'Rouge énergique pour l\'action et la passion'
            },
            {
                name: 'Ember Orange',
                hex: '#ffae80',
                rgb: { r: 255, g: 174, b: 128 },
                cmyk: { c: 0, m: 30, y: 40, k: 0 },
                pantone: '1555 C',
                category: ['warm'],
                description: 'Orange chaleureux évoquant les feux de camp'
            },
            {
                name: 'Sunrise Yellow',
                hex: '#fcd116',
                rgb: { r: 252, g: 209, b: 22 },
                cmyk: { c: 0, m: 15, y: 95, k: 0 },
                pantone: '116 C',
                category: ['warm'],
                description: 'Jaune lumineux du lever de soleil'
            },
            // Secondary Colors - Nature
            {
                name: 'Ocean Blue',
                hex: '#0094b4',
                rgb: { r: 0, g: 148, b: 180 },
                cmyk: { c: 85, m: 15, y: 20, k: 0 },
                pantone: '3135 C',
                category: ['nature', 'cool'],
                description: 'Bleu profond des océans'
            },
            {
                name: 'River Blue',
                hex: '#82e6de',
                rgb: { r: 130, g: 230, b: 222 },
                cmyk: { c: 45, m: 0, y: 15, k: 0 },
                pantone: '3242 C',
                category: ['nature', 'cool'],
                description: 'Turquoise clair des rivières'
            },
            {
                name: 'Forest Green',
                hex: '#248737',
                rgb: { r: 36, g: 135, b: 55 },
                cmyk: { c: 85, m: 0, y: 100, k: 20 },
                pantone: '355 C',
                category: ['nature'],
                description: 'Vert profond des forêts'
            },
            {
                name: 'Leaf Green',
                hex: '#9fed8f',
                rgb: { r: 159, g: 237, b: 143 },
                cmyk: { c: 35, m: 0, y: 50, k: 0 },
                pantone: '359 C',
                category: ['nature'],
                description: 'Vert clair du feuillage printanier'
            },
            // Extended Palette - Earth Tones
            {
                name: 'Sand Beige',
                hex: '#e8d5b7',
                rgb: { r: 232, g: 213, b: 183 },
                cmyk: { c: 5, m: 12, y: 25, k: 0 },
                pantone: '7527 C',
                category: ['earth'],
                description: 'Beige sable des déserts',
                isExtended: true
            },
            {
                name: 'Desert Gold',
                hex: '#d4a84b',
                rgb: { r: 212, g: 168, b: 75 },
                cmyk: { c: 15, m: 30, y: 75, k: 0 },
                pantone: '7555 C',
                category: ['earth', 'warm'],
                description: 'Or des dunes désertiques',
                isExtended: true
            },
            {
                name: 'Clay Brown',
                hex: '#8b5a2b',
                rgb: { r: 139, g: 90, b: 43 },
                cmyk: { c: 30, m: 55, y: 85, k: 25 },
                pantone: '7574 C',
                category: ['earth'],
                description: 'Brun argile de la terre',
                isExtended: true
            },
            {
                name: 'Mountain Gray',
                hex: '#6b7280',
                rgb: { r: 107, g: 114, b: 128 },
                cmyk: { c: 50, m: 40, y: 30, k: 10 },
                pantone: 'Cool Gray 9 C',
                category: ['earth', 'cool'],
                description: 'Gris des montagnes',
                isExtended: true
            },
            // Extended Palette - Sky Tones
            {
                name: 'Sky Blue',
                hex: '#87ceeb',
                rgb: { r: 135, g: 206, b: 235 },
                cmyk: { c: 45, m: 5, y: 5, k: 0 },
                pantone: '2905 C',
                category: ['sky', 'cool'],
                description: 'Bleu ciel dégagé',
                isExtended: true
            },
            {
                name: 'Twilight Indigo',
                hex: '#4b0082',
                rgb: { r: 75, g: 0, b: 130 },
                cmyk: { c: 90, m: 100, y: 0, k: 20 },
                pantone: '2685 C',
                category: ['sky', 'cool'],
                description: 'Indigo du crépuscule',
                isExtended: true
            },
            {
                name: 'Dawn Coral',
                hex: '#ff7f7f',
                rgb: { r: 255, g: 127, b: 127 },
                cmyk: { c: 0, m: 55, y: 40, k: 0 },
                pantone: '1777 C',
                category: ['sky', 'warm'],
                description: 'Corail de l\'aube',
                isExtended: true
            },
            {
                name: 'Dusk Lavender',
                hex: '#b794f6',
                rgb: { r: 183, g: 148, b: 246 },
                cmyk: { c: 35, m: 50, y: 0, k: 0 },
                pantone: '2645 C',
                category: ['sky', 'cool'],
                description: 'Lavande du soir',
                isExtended: true
            }
        ];

        // Extended Preset Combinations
        const presetCombinations = [
            {
                name: 'Scout Classique',
                colors: ['#622599', '#ffffff', '#4d006e'],
                description: 'Combinaison officielle principale',
                usage: ['Logo', 'En-têtes', 'Documents officiels']
            },
            {
                name: 'Nature Vivante',
                colors: ['#248737', '#9fed8f', '#ffffff'],
                description: 'Thème nature et environnement',
                usage: ['Camp', 'Environnement', 'Activités plein air']
            },
            {
                name: 'Océan Profond',
                colors: ['#0094b4', '#82e6de', '#ffffff'],
                description: 'Thème aquatique et aventure',
                usage: ['Nautisme', 'Aventure', 'Eau']
            },
            {
                name: 'Coucher de Soleil',
                colors: ['#ff5655', '#ffae80', '#fcd116'],
                description: 'Palette chaleureuse et énergique',
                usage: ['Événements', 'Jeunesse', 'Dynamisme']
            },
            {
                name: 'Floral Printanier',
                colors: ['#ff8dff', '#9fed8f', '#ffffff'],
                description: 'Combinaison fraîche et florale',
                usage: ['Printemps', 'Jeunes', 'Événements festifs']
            },
            {
                name: 'Nuit Étoilée',
                colors: ['#4d006e', '#b794f6', '#ffffff'],
                description: 'Palette mystérieuse et inspirante',
                usage: ['Astronomie', 'Camps de nuit', 'Spiritualité']
            },
            {
                name: 'Terre & Aventure',
                colors: ['#8b5a2b', '#e8d5b7', '#d4a84b'],
                description: 'Palette terrestre et naturelle',
                usage: ['Randonnée', 'Survie', 'Nature']
            },
            {
                name: 'Aube & Espoir',
                colors: ['#622599', '#ff7f7f', '#fcd116'],
                description: 'Transition et renouveau',
                usage: ['Nouveau départ', 'Promesse', 'Cérémonie']
            },
            {
                name: 'Forêt Mystique',
                colors: ['#248737', '#4b0082', '#ffffff'],
                description: 'Exploration et découverte',
                usage: ['Exploration', 'Mystère', 'Nature']
            },
            {
                name: 'Énergie Jeune',
                colors: ['#ff5655', '#0094b4', '#fcd116'],
                description: 'Dynamisme et vitalité',
                usage: ['Sport', 'Compétition', 'Dynamisme']
            },
            {
                name: 'Sérénité',
                colors: ['#87ceeb', '#82e6de', '#ffffff'],
                description: 'Calme et paix',
                usage: ['Méditation', 'Repos', 'Bien-être']
            },
            {
                name: 'Montagne & Ciel',
                colors: ['#6b7280', '#87ceeb', '#ffffff'],
                description: 'Altitude et perspective',
                usage: ['Alpinisme', 'Altitude', 'Vue panoramique']
            }
        ];

        // DOM Elements
        const colorGrid = document.getElementById('colorGrid');
        const comboPreview = document.getElementById('comboPreview');
        const presetCombosContainer = document.getElementById('presetCombos');
        const bgPicker = document.getElementById('bgPicker');
        const textPicker = document.getElementById('textPicker');
        const a11yPreview = document.getElementById('a11yPreview');
        const a11yScores = document.getElementById('a11yScores');
        const codePreview = document.getElementById('codePreview');
        const modalOverlay = document.getElementById('modalOverlay');
        const toast = document.getElementById('toast');

        let selectedBg = colors[0];
        let selectedText = colors[1];
        let currentExportCode = '';

        // Initialize
        function init() {
            renderColorGrid('all');
            renderPresetCombos();
            renderPickers();
            generateRandomCombo();
            updateA11y();
            setupEventListeners();
        }

        // Render Color Grid
        function renderColorGrid(filter) {
            const filtered = filter === 'all' 
                ? colors 
                : colors.filter(c => c.category.includes(filter));

            colorGrid.innerHTML = filtered.map(color => `
                <div class="color-card" onclick="showColorModal('${color.hex}')">
                    <div class="color-preview" style="background-color: ${color.hex}">
                        <span class="copy-hint">Cliquer pour détails</span>
                    </div>
                    <div class="color-info">
                        <div class="color-name">
                            ${color.name}
                            ${color.isPrimary ? '<span class="color-badge">Primaire</span>' : ''}
                            ${color.isExtended ? '<span class="color-badge extended">Étendue</span>' : ''}
                        </div>
                        <div class="color-values">
                            <div class="color-value">
                                <label>HEX</label>
                                <span>${color.hex}</span>
                            </div>
                            <div class="color-value">
                                <label>RGB</label>
                                <span>${color.rgb.r}, ${color.rgb.g}, ${color.rgb.b}</span>
                            </div>
                            <div class="color-value">
                                <label>CMYK</label>
                                <span>${color.cmyk.c}, ${color.cmyk.m}, ${color.cmyk.y}, ${color.cmyk.k}</span>
                            </div>
                            <div class="color-value">
                                <label>Pantone</label>
                                <span>${color.pantone || '-'}</span>
                            </div>
                        </div>
                    </div>
                </div>
            `).join('');
        }

        // Render Preset Combinations
        function renderPresetCombos() {
            presetCombosContainer.innerHTML = presetCombinations.map(combo => {
                const textColor = getLuminance(combo.colors[0]) > 0.5 ? '#1a1a2e' : '#ffffff';
                return `
                    <div class="preset-combo">
                        <div class="preset-combo-preview">
                            ${combo.colors.map(c => {
                                const tc = getLuminance(c) > 0.5 ? '#1a1a2e' : '#ffffff';
                                return `<div style="background-color: ${c}; color: ${tc}">${c}</div>`;
                            }).join('')}
                        </div>
                        <div class="preset-combo-info">
                            <h4>${combo.name}</h4>
                            <p>${combo.description}</p>
                            <div class="usage-tags">
                                ${combo.usage.map(u => `<span class="usage-tag">${u}</span>`).join('')}
                            </div>
                        </div>
                    </div>
                `;
            }).join('');
        }

        // Render Pickers
        function renderPickers() {
            const pickerHTML = colors.map(color => `
                <div class="picker-option ${color.hex === selectedBg.hex ? 'selected' : ''}" 
                     style="background-color: ${color.hex}; ${color.hex === '#ffffff' ? 'border: 1px solid #ddd;' : ''}"
                     data-hex="${color.hex}"
                     title="${color.name}">
                </div>
            `).join('');

            bgPicker.innerHTML = pickerHTML;
            textPicker.innerHTML = pickerHTML;

            bgPicker.querySelectorAll('.picker-option').forEach(opt => {
                opt.addEventListener('click', () => {
                    bgPicker.querySelectorAll('.picker-option').forEach(o => o.classList.remove('selected'));
                    opt.classList.add('selected');
                    selectedBg = colors.find(c => c.hex === opt.dataset.hex);
                    updateA11y();
                });
            });

            textPicker.querySelectorAll('.picker-option').forEach(opt => {
                opt.addEventListener('click', () => {
                    textPicker.querySelectorAll('.picker-option').forEach(o => o.classList.remove('selected'));
                    opt.classList.add('selected');
                    selectedText = colors.find(c => c.hex === opt.dataset.hex);
                    updateA11y();
                });
            });
        }

        // Show Color Modal
        function showColorModal(hex) {
            const color = colors.find(c => c.hex === hex);
            if (!color) return;

            document.getElementById('modalColorPreview').style.backgroundColor = color.hex;
            
            const hsl = hexToHsl(color.hex);
            
            document.getElementById('modalBody').innerHTML = `
                <h2 style="margin-bottom: 1.5rem;">${color.name}</h2>
                <p style="color: #666; margin-bottom: 1.5rem;">${color.description}</p>
                
                <div class="copy-row" onclick="copyToClipboard('${color.hex}')">
                    <div>
                        <div class="label">HEX</div>
                        <div class="value">${color.hex}</div>
                    </div>
                    <span class="copy-icon">📋</span>
                </div>
                
                <div class="copy-row" onclick="copyToClipboard('rgb(${color.rgb.r}, ${color.rgb.g}, ${color.rgb.b})')">
                    <div>
                        <div class="label">RGB</div>
                        <div class="value">rgb(${color.rgb.r}, ${color.rgb.g}, ${color.rgb.b})</div>
                    </div>
                    <span class="copy-icon">📋</span>
                </div>
                
                <div class="copy-row" onclick="copyToClipboard('hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)')">
                    <div>
                        <div class="label">HSL</div>
                        <div class="value">hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)</div>
                    </div>
                    <span class="copy-icon">📋</span>
                </div>
                
                <div class="copy-row" onclick="copyToClipboard('cmyk(${color.cmyk.c}%, ${color.cmyk.m}%, ${color.cmyk.y}%, ${color.cmyk.k}%)')">
                    <div>
                        <div class="label">CMYK</div>
                        <div class="value">cmyk(${color.cmyk.c}%, ${color.cmyk.m}%, ${color.cmyk.y}%, ${color.cmyk.k}%)</div>
                    </div>
                    <span class="copy-icon">📋</span>
                </div>

                ${color.pantone ? `
                <div class="copy-row" onclick="copyToClipboard('${color.pantone}')">
                    <div>
                        <div class="label">Pantone</div>
                        <div class="value">${color.pantone}</div>
                    </div>
                    <span class="copy-icon">📋</span>
                </div>
                ` : ''}
            `;

            modalOverlay.classList.add('active');
        }

        // Update Accessibility Preview
        function updateA11y() {
            a11yPreview.style.backgroundColor = selectedBg.hex;
            a11yPreview.style.color = selectedText.hex;
            a11yPreview.style.border = selectedBg.hex === '#ffffff' ? '1px solid #eee' : 'none';

            const ratio = getContrastRatio(selectedBg.hex, selectedText.hex);
            const aaLarge = ratio >= 3;
            const aaNormal = ratio >= 4.5;
            const aaaLarge = ratio >= 4.5;
            const aaaNormal = ratio >= 7;

            a11yScores.innerHTML = `
                <div class="a11y-score">
                    <div class="ratio">${ratio.toFixed(2)}:1</div>
                    <div class="label">Ratio de contraste</div>
                </div>
                <div class="a11y-score">
                    <div class="ratio">AA</div>
                    <div class="label">Texte normal (4.5:1)</div>
                    <span class="status ${aaNormal ? 'pass' : 'fail'}">${aaNormal ? '✓ Réussi' : '✗ Échec'}</span>
                </div>
                <div class="a11y-score">
                    <div class="ratio">AA</div>
                    <div class="label">Grand texte (3:1)</div>
                    <span class="status ${aaLarge ? 'pass' : 'fail'}">${aaLarge ? '✓ Réussi' : '✗ Échec'}</span>
                </div>
                <div class="a11y-score">
                    <div class="ratio">AAA</div>
                    <div class="label">Texte normal (7:1)</div>
                    <span class="status ${aaaNormal ? 'pass' : 'fail'}">${aaaNormal ? '✓ Réussi' : '✗ Échec'}</span>
                </div>
            `;
        }

        // Generate Random Combination
        function generateRandomCombo() {
            const shuffled = [...colors].sort(() => Math.random() - 0.5);
            const combo = shuffled.slice(0, 3);

            const findTextColor = (bg) => {
                const bgLum = getLuminance(bg.hex);
                return bgLum > 0.5 ? colors.find(c => c.hex === '#622599') || colors[0] : colors.find(c => c.hex === '#ffffff') || colors[1];
            };

            comboPreview.innerHTML = combo.map(color => {
                const textColor = findTextColor(color);
                return `
                    <div class="combo-card">
                        <div class="combo-card-header" style="background-color: ${color.hex}; color: ${textColor.hex}">
                            <h3>Ready for Life</h3>
                        </div>
                        <div class="combo-card-body" style="background-color: ${textColor.hex}; color: ${color.hex}">
                            <p>Le Scoutisme mondial équipe les jeunes avec les compétences et valeurs pour façonner leur vie.</p>
                            <div class="combo-colors">
                                <div class="combo-color-dot" style="background-color: ${color.hex}"></div>
                                <div class="combo-color-dot" style="background-color: ${textColor.hex}"></div>
                            </div>
                        </div>
                    </div>
                `;
            }).join('');
        }

        // Get Luminance
        function getLuminance(hex) {
            const rgb = hexToRgb(hex);
            const [r, g, b] = [rgb.r, rgb.g, rgb.b].map(v => {
                v /= 255;
                return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
            });
            return 0.2126 * r + 0.7152 * g + 0.0722 * b;
        }

        // Get Contrast Ratio
        function getContrastRatio(hex1, hex2) {
            const l1 = getLuminance(hex1);
            const l2 = getLuminance(hex2);
            const lighter = Math.max(l1, l2);
            const darker = Math.min(l1, l2);
            return (lighter + 0.05) / (darker + 0.05);
        }

        // Hex to RGB
        function hexToRgb(hex) {
            const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
            return result ? {
                r: parseInt(result[1], 16),
                g: parseInt(result[2], 16),
                b: parseInt(result[3], 16)
            } : null;
        }

        // Hex to HSL
        function hexToHsl(hex) {
            const rgb = hexToRgb(hex);
            let r = rgb.r / 255, g = rgb.g / 255, b = rgb.b / 255;
            const max = Math.max(r, g, b), min = Math.min(r, g, b);
            let h, s, l = (max + min) / 2;

            if (max === min) {
                h = s = 0;
            } else {
                const d = max - min;
                s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
                switch (max) {
                    case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
                    case g: h = ((b - r) / d + 2) / 6; break;
                    case b: h = ((r - g) / d + 4) / 6; break;
                }
            }

            return {
                h: Math.round(h * 360),
                s: Math.round(s * 100),
                l: Math.round(l * 100)
            };
        }

        // Generate Export
        function generateExport(format) {
            const exports = {
                css: `<span class="comment">/* World Scout Brand Colors 2024 */</span>
<span class="comment">/* © 2024 Jean Narivelo - Toolkit non officiel */</span>
<span class="property">:root</span> {
${colors.map(c => `  <span class="keyword">--scout-${c.name.toLowerCase().replace(/\s+/g, '-')}</span>: <span class="value">${c.hex}</span>;`).join('\n')}
}`,
                scss: `<span class="comment">// World Scout Brand Colors 2024</span>
<span class="comment">// © 2024 Jean Narivelo - Toolkit non officiel</span>

${colors.map(c => `<span class="keyword">$scout-${c.name.toLowerCase().replace(/\s+/g, '-')}</span>: <span class="value">${c.hex}</span>;`).join('\n')}

<span class="comment">// Color Map</span>
<span class="keyword">$scout-colors</span>: (
${colors.map(c => `  "${c.name.toLowerCase().replace(/\s+/g, '-')}": <span class="value">${c.hex}</span>`).join(',\n')}
);`,
                tailwind: `<span class="comment">// tailwind.config.js</span>
<span class="comment">// World Scout Brand Colors 2024</span>
<span class="keyword">module.exports</span> = {
  <span class="property">theme</span>: {
    <span class="property">extend</span>: {
      <span class="property">colors</span>: {
        <span class="property">scout</span>: {
${colors.map(c => `          <span class="keyword">'${c.name.toLowerCase().replace(/\s+/g, '-')}'</span>: <span class="value">'${c.hex}'</span>`).join(',\n')}
        }
      }
    }
  }
}`,
                json: `<span class="comment">// World Scout Brand Colors 2024</span>
{
  <span class="property">"brand"</span>: <span class="value">"World Scout"</span>,
  <span class="property">"version"</span>: <span class="value">"2024"</span>,
  <span class="property">"author"</span>: <span class="value">"Jean Narivelo"</span>,
  <span class="property">"colors"</span>: [
${colors.map(c => `    {
      <span class="keyword">"name"</span>: <span class="value">"${c.name}"</span>,
      <span class="keyword">"hex"</span>: <span class="value">"${c.hex}"</span>,
      <span class="keyword">"rgb"</span>: <span class="value">"${c.rgb.r}, ${c.rgb.g}, ${c.rgb.b}"</span>,
      <span class="keyword">"cmyk"</span>: <span class="value">"${c.cmyk.c}, ${c.cmyk.m}, ${c.cmyk.y}, ${c.cmyk.k}"</span>,
      <span class="keyword">"pantone"</span>: <span class="value">"${c.pantone || '-'}"</span>
    }`).join(',\n')}
  ]
}`,
                ase: `<span class="comment">/* Adobe Swatch Exchange (ASE) */</span>
<span class="comment">/* World Scout Brand Colors 2024 */</span>
<span class="comment">/* Téléchargez le fichier ASE depuis brand.scout.org */</span>

<span class="property">Couleurs incluses :</span>
${colors.map(c => `• <span class="value">${c.name}</span> - ${c.hex} - Pantone ${c.pantone || 'N/A'}`).join('\n')}

<span class="comment">Pour créer manuellement dans Adobe :</span>
<span class="comment">1. Fenêtre > Nuancier</span>
<span class="comment">2. Nouveau groupe de couleurs "World Scout"</span>
<span class="comment">3. Ajouter chaque couleur par valeur HEX</span>`,
                figma: `<span class="comment">// Figma Color Styles</span>
<span class="comment">// World Scout Brand 2024</span>
<span class="comment">// Créez ces styles dans Figma > Design > Local Styles</span>

<span class="property">Scout/Primary/</span>
${colors.filter(c => c.isPrimary).map(c => `  <span class="value">${c.name}</span>: ${c.hex}`).join('\n')}

<span class="property">Scout/Secondary/</span>
${colors.filter(c => !c.isPrimary && !c.isExtended).map(c => `  <span class="value">${c.name}</span>: ${c.hex}`).join('\n')}

<span class="property">Scout/Extended/</span>
${colors.filter(c => c.isExtended).map(c => `  <span class="value">${c.name}</span>: ${c.hex}`).join('\n')}

<span class="comment">/* Ou utilisez le plugin "Figma Tokens" avec le JSON */</span>`,
                swift: `<span class="comment">// World Scout Brand Colors 2024</span>
<span class="comment">// © 2024 Jean Narivelo</span>
<span class="keyword">import</span> <span class="value">UIKit</span>

<span class="keyword">extension</span> <span class="property">UIColor</span> {
    <span class="keyword">struct</span> <span class="property">Scout</span> {
${colors.map(c => `        <span class="keyword">static let</span> ${c.name.toLowerCase().replace(/\s+/g, '')} = <span class="value">UIColor(hex: "${c.hex}")</span>`).join('\n')}
    }
}`,
                kotlin: `<span class="comment">// World Scout Brand Colors 2024</span>
<span class="comment">// © 2024 Jean Narivelo</span>
<span class="keyword">package</span> <span class="value">org.scout.brand</span>

<span class="keyword">object</span> <span class="property">ScoutColors</span> {
${colors.map(c => `    <span class="keyword">val</span> ${c.name.toUpperCase().replace(/\s+/g, '_')} = <span class="value">Color.parseColor("${c.hex}")</span>`).join('\n')}
}`
            };

            currentExportCode = exports[format].replace(/<[^>]*>/g, '');
            codePreview.innerHTML = `<button class="copy-code-btn" onclick="copyCode()">📋 Copier</button><pre>${exports[format]}</pre>`;
        }

        // Copy to Clipboard
        function copyToClipboard(text) {
            navigator.clipboard.writeText(text).then(() => {
                showToast('Copié : ' + text);
            });
        }

        // Copy Code
        function copyCode() {
            if (currentExportCode) {
                navigator.clipboard.writeText(currentExportCode).then(() => {
                    showToast('Code copié dans le presse-papiers !');
                });
            }
        }

        // Show Toast
        function showToast(message) {
            toast.textContent = message;
            toast.classList.add('show');
            setTimeout(() => toast.classList.remove('show'), 2000);
        }

        // Setup Event Listeners
        function setupEventListeners() {
            // Navigation tabs
            document.querySelectorAll('.nav-tab').forEach(tab => {
                tab.addEventListener('click', () => {
                    document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
                    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
                    tab.classList.add('active');
                    document.getElementById(tab.dataset.section).classList.add('active');
                });
            });

            // Category filters
            document.querySelectorAll('.category-btn').forEach(btn => {
                btn.addEventListener('click', () => {
                    document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
                    btn.classList.add('active');
                    renderColorGrid(btn.dataset.filter);
                });
            });

            // Generate button
            document.getElementById('generateBtn').addEventListener('click', generateRandomCombo);

            // Export buttons
            document.querySelectorAll('.export-btn').forEach(btn => {
                btn.addEventListener('click', () => generateExport(btn.dataset.format));
            });

            // Modal close
            document.getElementById('modalClose').addEventListener('click', () => {
                modalOverlay.classList.remove('active');
            });

            modalOverlay.addEventListener('click', (e) => {
                if (e.target === modalOverlay) {
                    modalOverlay.classList.remove('active');
                }
            });

            // Keyboard shortcuts
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape') {
                    modalOverlay.classList.remove('active');
                }
            });
        }

        // Initialize app
        init();