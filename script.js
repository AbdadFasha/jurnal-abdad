class MatrixCalculator {
    constructor() {
        this.size = 3;
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.createMatrices();
    }

    setupEventListeners() {
        document.getElementById('matrixSize').addEventListener('change', (e) => {
            this.size = parseInt(e.target.value);
            this.createMatrices();
        });

        document.querySelectorAll('.op-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const operation = e.target.dataset.operation;
                this.performOperation(operation);
            });
        });
    }

    createMatrices() {
        this.createMatrix('matrixA', 'A');
        this.createMatrix('matrixB', 'B');
    }

    createMatrix(containerId, matrixName) {
        const container = document.getElementById(containerId);
        container.innerHTML = '';
        
        for (let i = 0; i < this.size; i++) {
            const row = document.createElement('div');
            row.className = 'matrix-row';
            
            for (let j = 0; j < this.size; j++) {
                const input = document.createElement('input');
                input.type = 'number';
                input.step = '0.1';
                input.className = 'matrix-cell';
                input.id = `${matrixName}${i}${j}`;
                input.value = '0';
                row.appendChild(input);
            }
            container.appendChild(row);
        }
    }

    getMatrix(matrixName) {
        const matrix = [];
        for (let i = 0; i < this.size; i++) {
            matrix[i] = [];
            for (let j = 0; j < this.size; j++) {
                const value = parseFloat(document.getElementById(`${matrixName}${i}${j}`).value) || 0;
                matrix[i][j] = value;
            }
        }
        return matrix;
    }

    setMatrix(matrix, containerId) {
        const container = document.getElementById(containerId);
        container.innerHTML = '';
        
        for (let i = 0; i < matrix.length; i++) {
            const row = document.createElement('div');
            row.className = 'matrix-row';
            
            for (let j = 0; j < matrix[i].length; j++) {
                const cell = document.createElement('div');
                cell.className = 'result-cell';
                cell.textContent = this.formatNumber(matrix[i][j]);
                row.appendChild(cell);
            }
            container.appendChild(row);
        }
    }

    formatNumber(num) {
        if (Math.abs(num) < 0.001 && num !== 0) {
            return num.toExponential(2);
        }
        return Math.round(num * 1000) / 1000;
    }

    performOperation(operation) {
        const matrixA = this.getMatrix('A');
        let result;
        let resultText = '';

        try {
            switch (operation) {
                case 'add':
                    const matrixB = this.getMatrix('B');
                    result = this.addMatrices(matrixA, matrixB);
                    resultText = 'Penjumlahan Matriks A + B';
                    break;
                case 'subtract':
                    const matrixBSub = this.getMatrix('B');
                    result = this.subtractMatrices(matrixA, matrixBSub);
                    resultText = 'Pengurangan Matriks A - B';
                    break;
                case 'multiply':
                    const matrixBMul = this.getMatrix('B');
                    result = this.multiplyMatrices(matrixA, matrixBMul);
                    resultText = 'Perkalian Matriks A × B';
                    break;
                case 'determinant':
                    const det = this.determinant(matrixA);
                    result = [[det]];
                    resultText = `Determinan Matriks A = ${this.formatNumber(det)}`;
                    break;
                case 'transpose':
                    result = this.transpose(matrixA);
                    resultText = 'Transpose Matriks A';
                    break;
                case 'inverse':
                    result = this.inverse(matrixA);
                    resultText = 'Invers Matriks A';
                    break;
            }

            if (operation === 'determinant') {
                this.displayResultText(resultText);
            } else {
                this.setMatrix(result, 'resultMatrix');
                this.displayResultText(resultText);
            }
        } catch (error) {
            this.displayResultText(`Error: ${error.message}`);
        }
    }

    addMatrices(a, b) {
        const result = [];
        for (let i = 0; i < a.length; i++) {
            result[i] = [];
            for (let j = 0; j < a[i].length; j++) {
                result[i][j] = a[i][j] + b[i][j];
            }
        }
        return result;
    }

    subtractMatrices(a, b) {
        const result = [];
        for (let i = 0; i < a.length; i++) {
            result[i] = [];
            for (let j = 0; j < a[i].length; j++) {
                result[i][j] = a[i][j] - b[i][j];
            }
        }
        return result;
    }

    multiplyMatrices(a, b) {
        const result = [];
        const size = a.length;
        
        for (let i = 0; i < size; i++) {
            result[i] = [];
            for (let j = 0; j < size; j++) {
                result[i][j] = 0;
                for (let k = 0; k < size; k++) {
                    result[i][j] += a[i][k] * b[k][j];
                }
            }
        }
        return result;
    }

    determinant(matrix) {
        const size = matrix.length;
        
        if (size === 2) {
            return matrix[0][0] * matrix[1][1] - matrix[0][1] * matrix[1][0];
        }
        
        if (size === 3) {
            return matrix[0][0] * (matrix[1][1] * matrix[2][2] - matrix[1][2] * matrix[2][1]) -
                   matrix[0][1] * (matrix[1][0] * matrix[2][2] - matrix[1][2] * matrix[2][0]) +
                   matrix[0][2] * (matrix[1][0] * matrix[2][1] - matrix[1][1] * matrix[2][0]);
        }
        
        throw new Error('Determinan hanya tersedia untuk matriks 2×2 dan 3×3');
    }

    transpose(matrix) {
        const result = [];
        for (let i = 0; i < matrix.length; i++) {
            result[i] = [];
            for (let j = 0; j < matrix[i].length; j++) {
                result[i][j] = matrix[j][i];
            }
        }
        return result;
    }

    inverse(matrix) {
        const size = matrix.length;
        
        if (size === 2) {
            const det = this.determinant(matrix);
            if (Math.abs(det) < 1e-10) throw new Error('Matriks singular, tidak memiliki invers');
            
            return [
                [matrix[1][1] / det, -matrix[0][1] / det],
                [-matrix[1][0] / det, matrix[0][0] / det]
            ];
        }
        
        if (size === 3) {
            const det = this.determinant(matrix);
            if (Math.abs(det) < 1e-10) throw new Error('Matriks singular, tidak memiliki invers');
            
            const adj = [
                [
                    matrix[1][1] * matrix[2][2] - matrix[1][2] * matrix[2][1],
                    -(matrix[0][1] * matrix[2][2] - matrix[0][2] * matrix[2][1]),
                    matrix[0][1] * matrix[1][2] - matrix[0][2] * matrix[1][1]
                ],
                [
                    -(matrix[1][0] * matrix[2][2] - matrix[1][2] * matrix[2][0]),
                    matrix[0][0] * matrix[2][2] - matrix[0][2] * matrix[2][0],
                    -(matrix[0][0] * matrix[1][2] - matrix[0][2] * matrix[1][0])
                ],
                [
                    matrix[1][0] * matrix[2][1] - matrix[1][1] * matrix[2][0],
                    -(matrix[0][0] * matrix[2][1] - matrix[0][1] * matrix[2][0]),
                    matrix[0][0] * matrix[1][1] - matrix[0][1] * matrix[1][0]
                ]
            ];
            
            return adj.map(row => row.map(val => val / det));
        }
        
        throw new Error('Invers hanya tersedia untuk matriks 2×2 dan 3×3');
    }

    displayResultText(text) {
        document.getElementById('resultText').textContent = text;
    }

    fillRandom(matrixName) {
        for (let i = 0; i < this.size; i++) {
            for (let j = 0; j < this.size; j++) {
                const value = Math.round((Math.random() * 20 - 10) * 10) / 10;
                document.getElementById(`${matrixName}${i}${j}`).value = value;
            }
        }
    }

    clearMatrix(matrixName) {
        for (let i = 0; i < this.size; i++) {
            for (let j = 0; j < this.size; j++) {
                document.getElementById(`${matrixName}${i}${j}`).value = '0';
            }
        }
    }

    copyResult() {
        const resultText = document.getElementById('resultText').textContent;
        const resultMatrix = document.getElementById('resultMatrix').textContent;
        
        const textToCopy = `${resultText}\n${resultMatrix}`;
        
        navigator.clipboard.writeText(textToCopy).then(() => {
            alert('Hasil berhasil disalin ke clipboard!');
        }).catch(() => {
            alert('Gagal menyalin hasil');
        });
    }
}

// Utility functions
function fillRandom(matrixName) {
    calculator.fillRandom(matrixName);
}

function clearMatrix(matrixName) {
    calculator.clearMatrix(matrixName);
}

function copyResult() {
    calculator.copyResult();
}

// Initialize calculator
const calculator = new MatrixCalculator();
