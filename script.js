let currentRows = 2;
let currentCols = 2;
let lastResult = null;
let lastResultTitle = '';

function createMatrices() {
    const rows = parseInt(document.getElementById('rows').value);
    const cols = parseInt(document.getElementById('cols').value);
    
    if (rows < 1 || rows > 5 || cols < 1 || cols > 5) {
        alert('Ukuran matriks harus antara 1x1 dan 5x5');
        return;
    }
    
    currentRows = rows;
    currentCols = cols;
    
    createMatrixGrid('matrixA', rows, cols, 'A');
    createMatrixGrid('matrixB', rows, cols, 'B');
    
    document.getElementById('matricesContainer').style.display = 'block';
    clearResult();
}

function createMatrixGrid(containerId, rows, cols, prefix) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';
    container.style.gridTemplateColumns = `repeat(${cols}, 1fr)`;
    
    for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {
            const input = document.createElement('input');
            input.type = 'number';
            input.step = 'any';
            input.value = '0';
            input.id = `${prefix}_${i}_${j}`;
            container.appendChild(input);
        }
    }
}

function getMatrixValues(prefix, rows, cols) {
    const matrix = [];
    for (let i = 0; i < rows; i++) {
        const row = [];
        for (let j = 0; j < cols; j++) {
            const value = parseFloat(document.getElementById(`${prefix}_${i}_${j}`).value) || 0;
            row.push(value);
        }
        matrix.push(row);
    }
    return matrix;
}

function displayResult(matrix, title = 'Hasil') {
    const resultDiv = document.getElementById('result');
    const resultText = document.getElementById('resultText');
    
    if (!matrix || matrix.length === 0) {
        resultDiv.innerHTML = '';
        resultText.textContent = 'Tidak ada hasil';
        lastResult = null;
        lastResultTitle = '';
        return;
    }
    
    lastResult = matrix;
    lastResultTitle = title;
    
    resultDiv.innerHTML = '';
    resultDiv.style.gridTemplateColumns = `repeat(${matrix[0].length}, 1fr)`;
    
    for (let i = 0; i < matrix.length; i++) {
        for (let j = 0; j < matrix[i].length; j++) {
            const cell = document.createElement('div');
            cell.textContent = matrix[i][j].toFixed(2);
            cell.style.padding = '10px';
            cell.style.border = '1px solid #ddd';
            cell.style.backgroundColor = '#f9f9f9';
            cell.style.textAlign = 'center';
            cell.style.fontWeight = 'bold';
            resultDiv.appendChild(cell);
        }
    }
    
    resultText.textContent = title;
}

function clearResult() {
    document.getElementById('result').innerHTML = '';
    document.getElementById('resultText').textContent = '';
    lastResult = null;
    lastResultTitle = '';
}

function addMatrices() {
    const matrixA = getMatrixValues('A', currentRows, currentCols);
    const matrixB = getMatrixValues('B', currentRows, currentCols);
    
    const result = [];
    for (let i = 0; i < currentRows; i++) {
        const row = [];
        for (let j = 0; j < currentCols; j++) {
            row.push(matrixA[i][j] + matrixB[i][j]);
        }
        result.push(row);
    }
    
    displayResult(result, 'Hasil Penjumlahan A + B');
}

function subtractMatrices() {
    const matrixA = getMatrixValues('A', currentRows, currentCols);
    const matrixB = getMatrixValues('B', currentRows, currentCols);
    
    const result = [];
    for (let i = 0; i < currentRows; i++) {
        const row = [];
        for (let j = 0; j < currentCols; j++) {
            row.push(matrixA[i][j] - matrixB[i][j]);
        }
        result.push(row);
    }
    
    displayResult(result, 'Hasil Pengurangan A - B');
}

function multiplyMatrices() {
    const matrixA = getMatrixValues('A', currentRows, currentCols);
    const matrixB = getMatrixValues('B', currentRows, currentCols);
    
    if (currentCols !== currentRows) {
        alert('Untuk perkalian matriks, kolom matriks A harus sama dengan baris matriks B');
        return;
    }
    
    const result = [];
    for (let i = 0; i < currentRows; i++) {
        const row = [];
        for (let j = 0; j < currentCols; j++) {
            let sum = 0;
            for (let k = 0; k < currentCols; k++) {
                sum += matrixA[i][k] * matrixB[k][j];
            }
            row.push(sum);
        }
        result.push(row);
    }
    
    displayResult(result, 'Hasil Perkalian A × B');
}

function transposeMatrix(prefix) {
    const matrix = getMatrixValues(prefix, currentRows, currentCols);
    const result = [];
    
    for (let j = 0; j < currentCols; j++) {
        const row = [];
        for (let i = 0; i < currentRows; i++) {
            row.push(matrix[i][j]);
        }
        result.push(row);
    }
    
    displayResult(result, `Transpose Matriks ${prefix}`);
}

function determinantMatrix(prefix) {
    if (currentRows !== currentCols) {
        alert('Determinan hanya bisa dihitung untuk matriks persegi');
        return;
    }
    
    const matrix = getMatrixValues(prefix, currentRows, currentCols);
    const det = calculateDeterminant(matrix);
    
    document.getElementById('result').innerHTML = '';
    document.getElementById('resultText').textContent = `Determinan Matriks ${prefix} = ${det.toFixed(4)}`;
}

function calculateDeterminant(matrix) {
    const n = matrix.length;
    
    if (n === 1) return matrix[0][0];
    if (n === 2) return matrix[0][0] * matrix[1][1] - matrix[0][1] * matrix[1][0];
    
    let det = 0;
    for (let i = 0; i < n; i++) {
        const subMatrix = [];
        for (let j = 1; j < n; j++) {
            const row = [];
            for (let k = 0; k < n; k++) {
                if (k !== i) row.push(matrix[j][k]);
            }
            subMatrix.push(row);
        }
        det += matrix[0][i] * calculateDeterminant(subMatrix) * (i % 2 === 0 ? 1 : -1);
    }
    
    return det;
}

// Export functions
function exportToCSV() {
    if (!lastResult) {
        alert('Tidak ada hasil untuk diexport');
        return;
    }
    
    let csvContent = '';
    for (let i = 0; i < lastResult.length; i++) {
        csvContent += lastResult[i].join(',') + '\n';
    }
    
    downloadFile(csvContent, `${lastResultTitle.replace(/\s+/g, '_')}.csv`, 'text/csv');
}

function exportToJSON() {
    if (!lastResult) {
        alert('Tidak ada hasil untuk diexport');
        return;
    }
    
    const jsonData = {
        title: lastResultTitle,
        matrix: lastResult,
        rows: lastResult.length,
        cols: lastResult[0]?.length || 0,
        timestamp: new Date().toISOString()
    };
    
    const jsonString = JSON.stringify(jsonData, null, 2);
    downloadFile(jsonString, `${lastResultTitle.replace(/\s+/g, '_')}.json`, 'application/json');
}

function exportToText() {
    if (!lastResult) {
        alert('Tidak ada hasil untuk diexport');
        return;
    }
    
    let textContent = `${lastResultTitle}\n`;
    textContent += `Ukuran: ${lastResult.length}x${lastResult[0]?.length || 0}\n\n`;
    
    for (let i = 0; i < lastResult.length; i++) {
        textContent += lastResult[i].map(val => val.toFixed(4)).join('\t') + '\n';
    }
    
    downloadFile(textContent, `${lastResultTitle.replace(/\s+/g, '_')}.txt`, 'text/plain');
}

function downloadFile(content, filename, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}

// Inisialisasi saat halaman dimuat
document.addEventListener('DOMContentLoaded', function() {
    createMatrices();
});
