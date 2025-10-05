
/**
 * Set Matrix Zeroes
 * Given an m x n integer matrix matrix, if an element is 0, set its entire row and column to 0's. In-place Algorithm
 * Brute Force
 */

let input = [[1,1,1],[0,1,1],[1,1,1]];

/**
 * Brute force method
 * @param {*} matrix 
 * @returns 
 * Time complexity: O(m × n × (m + n))
 * Space complexity: O(m × n), Deep copy matrix
 */
// function setMatrixZero(matrix){
//     const temp_matrix = matrix.map(row => [...row]);

//     for(let i = 0; i < matrix.length; i++){
//         for(let j = 0; j < matrix[0].length; j++){
//             if(matrix[i][j] === 0){
//                 for (let m = 0; m < matrix.length; m++){
//                     temp_matrix[i][m] = 0;
//                 }
//                 for (let n = 0; n < matrix[0].length; n++){
//                     temp_matrix[n][j] = 0;
//                 }

//             }
//         }
//     }
//     for(let i = 0; i < matrix.length; i++){
//         for(let j = 0; j < matrix[0].length; j++){
//             matrix[i][j] = temp_matrix[i][j];
//         }
//     }

//     return matrix
// }

/**
 * Slight Better 
 * Time complexity: O(m × n)
 * Space complexity: O(m + n)
 * @param {*} matrix 
 */
// function setMatrixZero(matrix){
//     const m = matrix.length;
//     const n = matrix[0].length;
//     const zeroRows = new Set();
//     const zeroCols = new Set();
//     for(let i=0; i<m; i++){
//         for (let j = 0; j < n; j++) {
//             if(matrix[i][j] === 0){
//                 zeroRows.add(i);
//                 zeroCols.add(j)
//             }
//         }
//     }


//     for(let i=0; i<m; i++){
//         for (let j = 0; j < n; j++) {
//             if(zeroRows.has(i) || zeroCols.has(j)){
//                 matrix[i][j] = 0;
//             }
            
//         }
//     }

//     return matrix
// }

/**
 * Optimal approach
 * Time complexity: O(m × n)
 * Space Complexity: O(1)
 */

function setMatrixZero(matrix){
    let isFirstRowHasZero = false;
    let isFirstColHasZero = false;

    const m = matrix.length;
    const n = matrix[0].length;

    for (let j = 0; j < n; j++) {
        if (matrix[0][j] === 0){
            isFirstRowHasZero = true;
        }
    }

    for (let i = 0; i < m; i++) {
        if(matrix[i][0] === 0){
            isFirstColHasZero = true;
        }        
    }

    for (let i = 1; i < m; i++) {
        for (let j = 1; j < n; j++) {
            if(matrix[i][j] === 0){
                matrix[i][0] = 0;
                matrix [0][j] = 0;
            }            
        }        
    }

    for (let i = 1; i < m; i++) {
        for (let j = 1; j < n; j++){
            if (matrix[i][0] === 0 || matrix[0][j] === 0) {
                matrix[i][j] = 0;
            }
        }        
    }

    if(isFirstRowHasZero){
        for (let j = 0; j < n; j++) {
            matrix[0][j] = 0;        
        }
    }

    if(isFirstColHasZero){
        for (let i = 0; i < m; i++) {
            matrix[i][0] = 0;            
        }
    }

    return matrix;
}



const output = setMatrixZero(input)
console.log(output)