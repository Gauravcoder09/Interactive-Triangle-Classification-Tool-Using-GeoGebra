// Triangle Classification Game Logic

let ggbApp = null;
let triangles = [];
let ruler = null;
let categoryBoxes = [];
let gameState = {
    score: 0,
    correctPlacements: 0,
    totalTriangles: 6
};

// Initialize GeoGebra
export function initGeoGebra(elementId, onReady) {
    const params = {
        appName: "classic",
        width: window.innerWidth,
        height: window.innerHeight - 150,
        showToolBar: false,
        showAlgebraInput: false,
        showMenuBar: false,
        enableShiftDragZoom: false,
        enableRightClick: false,
        showResetIcon: false,
        allowStyleBar: false,
        preventFocus: true,
        customToolBar: ""
    };

    ggbApp = new GGBApplet(params, true);
    ggbApp.inject(elementId);

    window.ggbOnInit = function () {
        const api = ggbApp.getAppletObject();

        // Set up coordinate system
        api.setCoordSystem(-10, 10, -8, 8);
        api.setGridVisible(false);
        api.setAxesVisible(false, false);

        onReady(api);
    };
}

// Create category boxes
export function createCategoryBoxes(api) {
    const boxWidth = 5;
    const boxHeight = 3;
    const boxY = -6;

    const categories = [
        { name: 'Equilateral', x: -8, color: '#4CAF50' },
        { name: 'Isosceles', x: -2, color: '#2196F3' },
        { name: 'Scalene', x: 4, color: '#FF9800' }
    ];

    categoryBoxes = categories.map(cat => {
        // Create box outline
        const boxName = `box_${cat.name}`;
        api.evalCommand(`${boxName} = Polygon((${cat.x}, ${boxY}), (${cat.x + boxWidth}, ${boxY}), (${cat.x + boxWidth}, ${boxY + boxHeight}), (${cat.x}, ${boxY + boxHeight}))`);
        api.setColor(boxName, 100, 100, 100);
        api.setLineThickness(boxName, 3);
        api.setFixed(boxName, true);

        // Add label at top
        const labelName = `label_${cat.name}`;
        api.evalCommand(`${labelName} = Text("${cat.name}", (${cat.x + boxWidth / 2}, ${boxY + boxHeight + 0.3}))`);
        api.setFixed(labelName, true);

        return {
            name: cat.name,
            type: cat.name.toLowerCase(),
            bounds: {
                xMin: cat.x,
                xMax: cat.x + boxWidth,
                yMin: boxY,
                yMax: boxY + boxHeight
            },
            color: cat.color,
            triangles: []
        };
    });

    return categoryBoxes;
}

// Create ruler with rotation and resizing
export function createRuler(api) {
    const rulerLength = 6;
    const rulerY = 5;

    // Create anchor point (black) - for moving
    api.evalCommand(`anchor = (0, ${rulerY})`);
    api.setPointSize('anchor', 5);
    api.setColor('anchor', 0, 0, 0);
    api.setLabelVisible('anchor', false);

    // Create handle point (blue) - for rotating and resizing
    api.evalCommand(`handle = (${rulerLength}, ${rulerY})`);
    api.setPointSize('handle', 5);
    api.setColor('handle', 0, 100, 255);
    api.setLabelVisible('handle', false);

    // Create ruler line
    api.evalCommand('ruler = Segment(anchor, handle)');
    api.setLineThickness('ruler', 5);
    api.setColor('ruler', 139, 69, 19);

    // Add measurement markings
    for (let i = 0; i <= 10; i++) {
        const t = i / 10;
        api.evalCommand(`mark${i} = (1-${t})*anchor + ${t}*handle`);
        api.setPointSize(`mark${i}`, 1);
        api.setColor(`mark${i}`, 0, 0, 0);
        api.setLabelVisible(`mark${i}`, false);
        api.setFixed(`mark${i}`, true);

        // Add tick marks
        if (i % 2 === 0) {
            const tickSize = 0.1;
            api.evalCommand(`tick${i} = Segment(mark${i} + (0, ${tickSize}), mark${i} - (0, ${tickSize}))`);
            api.setLineThickness(`tick${i}`, 2);
            api.setColor(`tick${i}`, 0, 0, 0);
        }
    }

    ruler = { anchor: 'anchor', handle: 'handle', line: 'ruler' };
    return ruler;
}

// Generate random triangles
export function generateTriangles(api) {
    const types = ['equilateral', 'equilateral', 'isosceles', 'isosceles', 'scalene', 'scalene'];
    triangles = [];

    types.forEach((type, index) => {
        const x = -8 + (index % 3) * 5;
        const y = 2 - Math.floor(index / 3) * 4;

        let triangle = createTriangle(api, type, x, y, `tri${index}`);
        triangle.correctCategory = type === 'equilateral' ? 'equilateral' :
            type === 'isosceles' ? 'isosceles' : 'scalene';
        triangle.placed = false;
        triangle.correct = false;
        triangles.push(triangle);
    });

    return triangles;
}

function createTriangle(api, type, centerX, centerY, name) {
    let sides;

    if (type === 'equilateral') {
        const s = 1.5 + Math.random() * 0.5;
        sides = [s, s, s];
    } else if (type === 'isosceles') {
        const base = 1.5 + Math.random() * 0.5;
        const equal = 1.8 + Math.random() * 0.7;
        sides = [equal, equal, base];
    } else {
        sides = [1.5 + Math.random() * 0.5, 2 + Math.random() * 0.5, 2.5 + Math.random() * 0.5];
    }

    // Create triangle vertices
    const angle = Math.random() * 2 * Math.PI;
    const [a, b, c] = sides;

    // Use law of cosines to find positions
    const angleC = Math.acos((a * a + b * b - c * c) / (2 * a * b));

    const p1 = { x: centerX - a / 2, y: centerY };
    const p2 = { x: centerX + a / 2, y: centerY };
    const p3 = { x: centerX - a / 2 + b * Math.cos(angleC), y: centerY + b * Math.sin(angleC) };

    // Create triangle as polygon
    api.evalCommand(`${name} = Polygon((${p1.x}, ${p1.y}), (${p2.x}, ${p2.y}), (${p3.x}, ${p3.y}))`);
    api.setColor(name, 200, 200, 200);
    api.setFilling(name, 0.7);
    api.setLineThickness(name, 3);

    // Create a draggable point for moving the triangle
    api.evalCommand(`${name}_center = (${centerX}, ${centerY})`);
    api.setPointSize(`${name}_center`, 8);
    api.setColor(`${name}_center`, 100, 100, 100);
    api.setLabelVisible(`${name}_center`, false);

    return {
        name,
        type,
        sides,
        centerPoint: `${name}_center`,
        vertices: [p1, p2, p3]
    };
}

// Check if triangle is in a category box
export function checkTrianglePlacement(api, triangle) {
    const centerObj = `${triangle.centerPoint}`;
    const x = api.getXcoord(centerObj);
    const y = api.getYcoord(centerObj);

    for (let box of categoryBoxes) {
        if (x >= box.bounds.xMin && x <= box.bounds.xMax &&
            y >= box.bounds.yMin && y <= box.bounds.yMax) {
            return box.type;
        }
    }
    return null;
}

// Update triangle feedback
export function updateTriangleFeedback(api, triangle, placement) {
    if (placement) {
        const isCorrect = placement === triangle.correctCategory;
        triangle.placed = true;
        triangle.correct = isCorrect;

        if (isCorrect) {
            api.setColor(triangle.name, 76, 175, 80); // Green
            // Add checkmark
            const x = api.getXcoord(triangle.centerPoint);
            const y = api.getYcoord(triangle.centerPoint);
            const checkName = `check_${triangle.name}`;
            api.evalCommand(`${checkName} = Text("✓", (${x}, ${y}))`);
            api.setColor(checkName, 255, 255, 255);
        } else {
            api.setColor(triangle.name, 244, 67, 54); // Red
        }
    } else {
        triangle.placed = false;
        triangle.correct = false;
        api.setColor(triangle.name, 200, 200, 200); // Gray
        // Remove checkmark if exists
        const checkName = `check_${triangle.name}`;
        if (api.exists(checkName)) {
            api.deleteObject(checkName);
        }
    }
}

// Get game state
export function getGameState() {
    return gameState;
}

// Update game state
export function updateGameState() {
    gameState.correctPlacements = triangles.filter(t => t.correct).length;
    gameState.score = gameState.correctPlacements;
    return gameState;
}

// Reset game
export function resetGame(api) {
    // Delete all triangles and checkmarks
    triangles.forEach(tri => {
        api.deleteObject(tri.name);
        api.deleteObject(tri.centerPoint);
        const checkName = `check_${tri.name}`;
        if (api.exists(checkName)) {
            api.deleteObject(checkName);
        }
    });

    // Reset state
    gameState = {
        score: 0,
        correctPlacements: 0,
        totalTriangles: 6
    };

    // Generate new triangles
    return generateTriangles(api);
}

// Make triangles rigid (maintain shape when dragged)
export function makeTrianglesRigid(api) {
    triangles.forEach(triangle => {
        const centerPoint = triangle.centerPoint;
        const triName = triangle.name;

        // Get original vertices
        const originalVertices = triangle.vertices;

        // Update triangle position based on center point movement
        setInterval(() => {
            const newCenterX = api.getXcoord(centerPoint);
            const newCenterY = api.getYcoord(centerPoint);

            // Calculate offset from original position
            const originalCenterX = (originalVertices[0].x + originalVertices[1].x + originalVertices[2].x) / 3;
            const originalCenterY = (originalVertices[0].y + originalVertices[1].y + originalVertices[2].y) / 3;

            const offsetX = newCenterX - originalCenterX;
            const offsetY = newCenterY - originalCenterY;

            // Delete and recreate triangle at new position
            api.deleteObject(triName);
            const p1 = { x: originalVertices[0].x + offsetX, y: originalVertices[0].y + offsetY };
            const p2 = { x: originalVertices[1].x + offsetX, y: originalVertices[1].y + offsetY };
            const p3 = { x: originalVertices[2].x + offsetX, y: originalVertices[2].y + offsetY };

            api.evalCommand(`${triName} = Polygon((${p1.x}, ${p1.y}), (${p2.x}, ${p2.y}), (${p3.x}, ${p3.y}))`);
            api.setColor(triName, 200, 200, 200);
            api.setFilling(triName, 0.7);
            api.setLineThickness(triName, 3);

            // Check placement
            const placement = checkTrianglePlacement(api, triangle);
            updateTriangleFeedback(api, triangle, placement);
        }, 100);
    });
}
