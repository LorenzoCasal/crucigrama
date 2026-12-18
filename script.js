const ROWS = 11;
const COLS = 11;

const BOARD_LAYOUT = [
    [0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 0],
    [0, 1, 0, 1, 0, 0, 0, 0, 0, 0, 1],
    [0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0],
    [1, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0],
    [1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1],
    [1, 0, 1, 0, 1, 0, 1, 1, 0, 0, 0],
    [1, 0, 1, 1, 1, 1, 0, 1, 0, 0, 0],
    [1, 0, 1, 0, 1, 0, 0, 0, 0, 1, 0],
    [0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0]
];

const WORDS = [
    { id: "h-taciturno", word: "TACITURNO", dir: "H", row: 0, col: 2, def: "Callado, silencioso, que le molesta hablar." },
    { id: "h-trino",     word: "TRINO",     dir: "H", row: 1, col: 0, def: "Que contiene en sí tres cosas distintas, o participa de ellas." },
    { id: "h-glosar",    word: "GLOSAR",    dir: "H", row: 2, col: 4, def: "Comentar palabras y dichos propios o ajenos, ampliándolos." },
    { id: "h-ovnimania", word: "OVNIMANIA", dir: "H", row: 3, col: 2, def: "Afición, interés intenso o fascinación por los ovnis y los fenómenos extraterrestres." },
    { id: "h-pieon",     word: "PIEON",     dir: "H", row: 4, col: 1, def: "Paloma." },
    { id: "h-etos",      word: "ETOS",      dir: "H", row: 4, col: 7, def: "Adaptación al español de un término griego. Conjunto de rasgos y modos de comportamiento que conforman el carácter o la identidad de una persona o una comunidad." },
    { id: "h-ecdotica",  word: "ECDOTICA",  dir: "H", row: 5, col: 3, def: "Disciplina que estudia los fines y los medios de la edición de textos." },
    { id: "h-aurea",     word: "AUREA",     dir: "H", row: 6, col: 1, def: "De oro." },
    { id: "h-amo",       word: "AMO",       dir: "H", row: 6, col: 7, def: "Poseedor de algo." },
    { id: "h-oca",       word: "OCA",       dir: "H", row: 7, col: 8, def: "Tablero con casillas numeradas (habitualmente 63, a veces en espiral), dados y reglas donde gana quien llega al final." },
    { id: "h-non",       word: "NON",       dir: "H", row: 8, col: 8, def: "No." },
    { id: "h-adai",      word: "ADAI",      dir: "H", row: 9, col: 5, def: "Nombre de una etnia y una lengua que fue hablada en el noroeste de Luisiana, Estados Unidos." },
    { id: "h-comarca",   word: "COMARCA",   dir: "H", row: 10, col: 0, def: "Entidad administrativa compuesta por una pluralidad de municipios en el seno de una provincia." },
    { id: "h-ora",       word: "ORA",       dir: "H", row: 10, col: 8, def: "Adverbio y conjunción distributiva en español equivalente a «ahora»." },

    { id: "v-atoo",      word: "ATOO",      dir: "V", row: 0, col: 0, def: "Primera persona del singular del presente de indicativo del verbo atoar." },
    { id: "v-tipoi",     word: "TIPOI",     dir: "V", row: 0, col: 2, def: "Túnica larga, ligera y de origen guaraní, hecha por lo general de algodón o lienzo, con escote cuadrado y mangas muy cortas." },
    { id: "v-os",        word: "OS",        dir: "V", row: 0, col: 10, def: "Abreviatura utilizada como parte del nombre de algunos sistemas operativos para señalar que se trata de un entorno o plataforma de este tipo." },
    { id: "v-asa",       word: "ASA",       dir: "V", row: 3, col: 10, def: "Parte que sobresale del cuerpo de una vasija, de una cesta, de una bandeja, etc., generalmente de forma curva o de anillo, y sirve para asir el objeto a que pertenece." },
    { id: "v-anua",      word: "ANUA",      dir: "V", row: 7, col: 10, def: "Anual." },
    { id: "v-placido",   word: "PLACIDO",   dir: "V", row: 4, col: 1, def: "Cantante de ópera español." },
    { id: "v-veera",     word: "VEERA",     dir: "V", row: 3, col: 3, def: "Forma antigua de ver en la tercera persona del singular del futuro." },
    { id: "v-fa",        word: "FA",        dir: "V", row: 9, col: 3, def: "Cuarta nota de la escala musical." },
    { id: "v-cognoce",   word: "COGNOCE",   dir: "V", row: 0, col: 4, def: "Forma antigua de conocer en la tercera persona del singular del presente de indicativo." },
    { id: "v-lindar",    word: "LINDAR",    dir: "V", row: 2, col: 5, def: "Estar muy próxima a lo que se expresa." },
    { id: "v-om",        word: "OM",        dir: "V", row: 2, col: 6, def: "Sonido, mantra y símbolo sagrado de las tradiciones dhármicas como el hinduismo, el budismo y el jainismo, considerado el sonido primordial del universo y la totalidad de la existencia." },
    { id: "v-oda",       word: "ODA",       dir: "V", row: 8, col: 6, def: "Composición poética del género lírico, de tono elevado o cantable." },
    { id: "v-saeta",     word: "SAETA",     dir: "V", row: 2, col: 7, def: "Flecha o aguja del reloj." },
    { id: "v-antimonio", word: "ANTIMONIO", dir: "V", row: 2, col: 8, def: "Elemento químico de núm. atóm. 51, duro, quebradizo y de color blanco azulado, escaso en la corteza terrestre y que, aleado en pequeñas cantidades con diversos metales, les da dureza." }
];

const MOBILE_SENTINEL = " ";

const boardEl = document.getElementById("crucigrama");
const defBoxEl = document.getElementById("definition-box");
const defDirectionEl = document.getElementById("definition-direction");
const defTextEl = document.getElementById("definition-text");

const statusEl = document.createElement("span");
statusEl.className = "status-msg";
defBoxEl.appendChild(statusEl);

const cellMap = new Map();
const solvedWords = new Set();
let activeCell = null;
let activeDir = "H";
let gameCompleted = false;
let isTouchInteraction = false;

const mobileInput = document.createElement("input");
mobileInput.type = "text";
mobileInput.inputMode = "text";
mobileInput.autocomplete = "off";
mobileInput.autocorrect = "off";
mobileInput.autocapitalize = "characters";
mobileInput.spellcheck = false;
mobileInput.setAttribute("aria-hidden", "true");
mobileInput.style.position = "fixed";
mobileInput.style.top = "0";
mobileInput.style.left = "50%";
mobileInput.style.transform = "translateX(-50%)";
mobileInput.style.width = "28px";
mobileInput.style.height = "28px";
mobileInput.style.opacity = "0.01";
mobileInput.style.border = "none";
mobileInput.style.background = "transparent";
mobileInput.style.color = "transparent";
mobileInput.style.caretColor = "transparent";
mobileInput.style.pointerEvents = "none";
mobileInput.style.zIndex = "-1";
document.body.appendChild(mobileInput);

function resetMobileSentinel() {
    mobileInput.value = MOBILE_SENTINEL;
    const len = mobileInput.value.length;
    try {
        mobileInput.setSelectionRange(len, len);
    } catch {}
}

function positionMobileInputNearActiveCell() {
    if (!activeCell) return;
    const entry = cellMap.get(`${activeCell.r},${activeCell.c}`);
    if (!entry) return;
    const rect = entry.el.getBoundingClientRect();
    const clampedTop = Math.max(8, Math.min(window.innerHeight - 40, rect.top));
    mobileInput.style.top = `${clampedTop}px`;
}

function focusMobileInput() {
    if (gameCompleted || !activeCell) return;
    positionMobileInputNearActiveCell();
    resetMobileSentinel();
    try {
        mobileInput.focus({ preventScroll: true });
    } catch {
        mobileInput.focus();
    }
}

function normalizeLetter(ch) {
    return (ch || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase();
}

function getCellsForWord(wordObj) {
    const coords = [];
    for (let i = 0; i < wordObj.word.length; i++) {
        const r = wordObj.dir === "V" ? wordObj.row + i : wordObj.row;
        const c = wordObj.dir === "H" ? wordObj.col + i : wordObj.col;
        if (r >= 0 && r < ROWS && c >= 0 && c < COLS) {
            coords.push({ r, c });
        }
    }
    return coords;
}

function evaluateWords() {
    for (const entry of cellMap.values()) {
        entry.el.classList.remove("word-correct", "word-wrong");
    }

    const wordStatus = new Map();
    const newlySolved = [];

    for (const w of WORDS) {
        const coords = getCellsForWord(w);
        if (coords.length === 0) continue;

        let current = "";
        let complete = true;

        for (const { r, c } of coords) {
            const entry = cellMap.get(`${r},${c}`);
            const val = entry ? entry.letter : "";
            if (!val) complete = false;
            current += val;
        }

        if (!complete || coords.length !== w.word.length) {
            wordStatus.set(w.id, "incomplete");
            continue;
        }

        const isMatch = normalizeLetter(current) === normalizeLetter(w.word);
        wordStatus.set(w.id, isMatch ? "correct" : "wrong");

        const statusClass = isMatch ? "word-correct" : "word-wrong";
        for (const { r, c } of coords) {
            const entry = cellMap.get(`${r},${c}`);
            if (!entry) continue;
            entry.el.classList.add(statusClass);
            if (isMatch) {
                entry.locked = true;
                entry.el.classList.add("locked");
            }
        }

        if (isMatch && !solvedWords.has(w.id)) {
            solvedWords.add(w.id);
            newlySolved.push(w);
        }
    }

    return { wordStatus, newlySolved };
}

function jumpToNextWord(fromWordId) {
    if (solvedWords.size >= WORDS.length) return false;

    const startIdx = WORDS.findIndex((w) => w.id === fromWordId);
    const baseIdx = startIdx === -1 ? 0 : startIdx;

    for (let offset = 1; offset <= WORDS.length; offset++) {
        const candidate = WORDS[(baseIdx + offset) % WORDS.length];
        if (solvedWords.has(candidate.id)) continue;

        const coords = getCellsForWord(candidate);
        const target =
            coords.find(({ r, c }) => {
                const entry = cellMap.get(`${r},${c}`);
                return entry && !entry.letter && !entry.locked;
            }) || coords[0];

        if (target) {
            selectCell(target.r, target.c, candidate.dir);
            return true;
        }
    }
    return false;
}

function triggerVictoryAnimation() {
    if (gameCompleted) return;
    gameCompleted = true;

    mobileInput.blur();
    if (document.activeElement && document.activeElement.classList.contains("casilla")) {
        document.activeElement.blur();
    }
    activeCell = null;

    boardEl.classList.add("completed");
    let delayIndex = 0;
    for (const entry of cellMap.values()) {
        entry.el.style.animationDelay = `${delayIndex * 18}ms`;
        delayIndex++;
    }

    defBoxEl.classList.add("victory");
    defDirectionEl.textContent = "¡Crucigrama completado!";
    defTextEl.textContent = "¡Excelente trabajo! Resolviste todas las palabras.";
    statusEl.textContent = "";
    statusEl.className = "status-msg";

    const colors = ["#ff6b6b", "#ffd43b", "#51cf66", "#339af0", "#cc5de8", "#ff922b"];
    for (let i = 0; i < 90; i++) {
        const piece = document.createElement("div");
        piece.className = "confetti-piece";
        piece.style.left = `${Math.random() * 100}vw`;
        piece.style.backgroundColor = colors[i % colors.length];
        piece.style.animationDuration = `${2.2 + Math.random() * 2}s`;
        piece.style.animationDelay = `${Math.random() * 0.8}s`;
        document.body.appendChild(piece);

        piece.addEventListener("animationend", () => piece.remove());
    }
}

function buildBoard() {
    boardEl.innerHTML = "";
    cellMap.clear();
    solvedWords.clear();
    gameCompleted = false;

    for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
            const isBlocked = BOARD_LAYOUT[r][c] === 1;
            const el = document.createElement("div");
            el.className = isBlocked ? "casilla space" : "casilla";
            el.dataset.row = r;
            el.dataset.col = c;

            if (!isBlocked) {
                el.tabIndex = 0;
                el.setAttribute("role", "gridcell");

                const entry = { el, words: { H: null, V: null }, letter: "", locked: false };
                cellMap.set(`${r},${c}`, entry);

                el.addEventListener("pointerdown", (e) => {
                    isTouchInteraction = e.pointerType !== "mouse";
                });
                el.addEventListener("click", () => handleCellClick(r, c));
                el.addEventListener("dblclick", () => handleCellDoubleClick(r, c));
                el.addEventListener("keydown", (e) => handleKeyDown(e, r, c));
            }

            boardEl.appendChild(el);
        }
    }

    for (const w of WORDS) {
        const coords = getCellsForWord(w);
        for (const { r, c } of coords) {
            const entry = cellMap.get(`${r},${c}`);
            if (entry) {
                entry.words[w.dir] = w;
            }
        }
    }
}

function getActiveWord(r, c, dir) {
    const entry = cellMap.get(`${r},${c}`);
    if (!entry) return null;
    if (entry.words[dir]) return entry.words[dir];
    const opposite = dir === "H" ? "V" : "H";
    if (entry.words[opposite]) {
        activeDir = opposite;
        return entry.words[opposite];
    }
    return null;
}

function renderHighlightsAndDefinition() {
    for (const entry of cellMap.values()) {
        entry.el.classList.remove("highlight-horizontal", "highlight-vertical", "active-cell");
    }

    const { wordStatus } = evaluateWords();

    if (gameCompleted) {
        return;
    }

    if (!activeCell) return;

    const { r, c } = activeCell;
    const currentEntry = cellMap.get(`${r},${c}`);
    if (!currentEntry) return;

    const wordObj = getActiveWord(r, c, activeDir);
    const highlightClass = activeDir === "H" ? "highlight-horizontal" : "highlight-vertical";

    if (wordObj) {
        for (const coord of getCellsForWord(wordObj)) {
            const target = cellMap.get(`${coord.r},${coord.c}`);
            if (target) {
                target.el.classList.add(highlightClass);
            }
        }
        defDirectionEl.textContent = activeDir === "H" ? "Horizontal" : "Vertical";
        defTextEl.textContent = wordObj.def;

        const st = wordStatus.get(wordObj.id);
        if (st === "correct") {
            statusEl.textContent = "¡Correcto!";
            statusEl.className = "status-msg ok";
        } else if (st === "wrong") {
            statusEl.textContent = "Incorrecto, revisá las letras.";
            statusEl.className = "status-msg err";
        } else {
            statusEl.textContent = "";
            statusEl.className = "status-msg";
        }
    } else {
        defDirectionEl.textContent = "";
        defTextEl.textContent = "Esta casilla no tiene una palabra asignada.";
        statusEl.textContent = "";
        statusEl.className = "status-msg";
    }

    currentEntry.el.classList.add("active-cell");
}

function selectCell(r, c, preferredDir = null) {
    if (gameCompleted) return;
    const entry = cellMap.get(`${r},${c}`);
    if (!entry) return;

    if (preferredDir) {
        activeDir = preferredDir;
    } else if (!entry.words[activeDir]) {
        const otherDir = activeDir === "H" ? "V" : "H";
        if (entry.words[otherDir]) activeDir = otherDir;
    }

    activeCell = { r, c };
    renderHighlightsAndDefinition();

    if (isTouchInteraction) {
        focusMobileInput();
    } else {
        entry.el.focus();
    }
}

function handleCellClick(r, c) {
    selectCell(r, c);
}

function handleCellDoubleClick(r, c) {
    if (gameCompleted) return;
    const entry = cellMap.get(`${r},${c}`);
    if (!entry) return;

    if (entry.words.H && entry.words.V) {
        activeDir = activeDir === "H" ? "V" : "H";
        activeCell = { r, c };
        renderHighlightsAndDefinition();
        if (isTouchInteraction) {
            focusMobileInput();
        }
    }
}

function moveInDirection(r, c, dr, dc) {
    let nr = r + dr;
    let nc = c + dc;

    while (nr >= 0 && nr < ROWS && nc >= 0 && nc < COLS) {
        if (cellMap.has(`${nr},${nc}`)) {
            const nextDir = dr !== 0 ? "V" : dc !== 0 ? "H" : activeDir;
            selectCell(nr, nc, nextDir);
            return true;
        }
        nr += dr;
        nc += dc;
    }
    return false;
}

function stepAfterTyping(r, c) {
    const dr = activeDir === "V" ? 1 : 0;
    const dc = activeDir === "H" ? 1 : 0;
    let nr = r + dr;
    let nc = c + dc;

    while (nr >= 0 && nr < ROWS && nc >= 0 && nc < COLS) {
        const nextEntry = cellMap.get(`${nr},${nc}`);
        if (!nextEntry) break;
        if (!nextEntry.locked) {
            selectCell(nr, nc, activeDir);
            return;
        }
        nr += dr;
        nc += dc;
    }
}

function deleteCell(r, c, moveBack = false) {
    if (gameCompleted) return;
    const entry = cellMap.get(`${r},${c}`);
    if (!entry) return;

    if (!entry.locked) {
        entry.letter = "";
        entry.el.textContent = "";
        renderHighlightsAndDefinition();
    }
    if (moveBack) {
        const dr = activeDir === "V" ? -1 : 0;
        const dc = activeDir === "H" ? -1 : 0;
        const pr = r + dr;
        const pc = c + dc;
        if (pr >= 0 && pr < ROWS && pc >= 0 && pc < COLS && cellMap.has(`${pr},${pc}`)) {
            selectCell(pr, pc, activeDir);
        }
    }
}

function applyLetter(r, c, rawChar) {
    if (gameCompleted) return;
    const entry = cellMap.get(`${r},${c}`);
    if (!entry) return;

    const normalized = normalizeLetter(rawChar);
    if (!/^[A-ZÑ]$/.test(normalized)) return;

    if (entry.locked) {
        stepAfterTyping(r, c);
        return;
    }

    const currentDir = activeDir;
    const activeWordBefore = getActiveWord(r, c, currentDir);

    entry.letter = normalized;
    entry.el.textContent = normalized;

    const { newlySolved } = evaluateWords();
    if (solvedWords.size === WORDS.length) {
        triggerVictoryAnimation();
        return;
    }

    const activeWordSolved = activeWordBefore && newlySolved.some((w) => w.id === activeWordBefore.id);
    if (activeWordSolved) {
        const jumped = jumpToNextWord(activeWordBefore.id);
        if (!jumped) {
            renderHighlightsAndDefinition();
        }
    } else {
        renderHighlightsAndDefinition();
        stepAfterTyping(r, c);
    }
}

function handleKeyDown(e, r, c) {
    if (gameCompleted) return;
    const entry = cellMap.get(`${r},${c}`);
    if (!entry) return;

    if (e.key === "ArrowUp") {
        e.preventDefault();
        moveInDirection(r, c, -1, 0);
        return;
    }
    if (e.key === "ArrowDown") {
        e.preventDefault();
        moveInDirection(r, c, 1, 0);
        return;
    }
    if (e.key === "ArrowLeft") {
        e.preventDefault();
        moveInDirection(r, c, 0, -1);
        return;
    }
    if (e.key === "ArrowRight") {
        e.preventDefault();
        moveInDirection(r, c, 0, 1);
        return;
    }

    if (e.key === "Backspace" || e.key === "Delete") {
        e.preventDefault();
        deleteCell(r, c, e.key === "Backspace");
        return;
    }

    if (e.key.length === 1 && /^[a-zA-ZáéíóúüñÁÉÍÓÚÜÑ]$/.test(e.key) && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
        applyLetter(r, c, e.key);
    }
}

mobileInput.addEventListener("beforeinput", (e) => {
    if (!activeCell || gameCompleted) return;
    if (e.inputType === "deleteContentBackward" || e.inputType === "deleteContentForward") {
        e.preventDefault();
        deleteCell(activeCell.r, activeCell.c, false);
        resetMobileSentinel();
    }
});

mobileInput.addEventListener("keydown", (e) => {
    if (!activeCell || gameCompleted) return;
    if (e.key === "Backspace" || e.key === "Delete") {
        e.preventDefault();
        deleteCell(activeCell.r, activeCell.c, false);
        resetMobileSentinel();
    }
});

mobileInput.addEventListener("input", () => {
    if (!activeCell || gameCompleted) {
        resetMobileSentinel();
        return;
    }
    const text = mobileInput.value;
    if (text.length === 0) {
        deleteCell(activeCell.r, activeCell.c, false);
        resetMobileSentinel();
        return;
    }

    const cleaned = text.replace(/^\s+/, "");
    resetMobileSentinel();
    if (!cleaned) return;

    const lastChar = cleaned[cleaned.length - 1];
    applyLetter(activeCell.r, activeCell.c, lastChar);
});

buildBoard();