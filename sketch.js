// --- CONFIGURAÇÕES ---

// Números menores = ondas maiores (mais suaves)
// Números maiores = ondas menores (mais detalhadas/agitadas)
let noiseScale = 0.0010; // Seu valor, que já é bom para ondas amplas e suaves

// Controla a quantidade e espessura das "bandas" (linhas)
let numBands = 10

// A seed que representa o tempo do nosso carro.
let seed = 1.114;

// --- FIM DAS CONFIGURAÇÕES ---


function setup() {
    createCanvas(4000,4000);
    noiseSeed(seed);
    noLoop();
}

function draw() {
    let color1 = color(255);       // Branco - Cor do pattern.

    loadPixels();

    for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {

            let noiseVal = noise(x * noiseScale, y * noiseScale);

            // O band, junto ao noise define a nitídez.
            let band = floor(noiseVal * numBands);

            let c;
            if (band % 2 === 0) {
                c = color1;
            }

            set(x, y, c);
        }
    }

    updatePixels();
}