// Exemple 1

function twoSum(numbers, target) {
    // Parcourir chaque nombre avec l’indice i
    for (let i = 0; i < numbers.length; i++) {
        // Pour chaque i, parcourir les nombres suivants avec l’indice j
        for (let j = i + 1; j < numbers.length; j++) {
            // Calculer la somme des deux nombres aux indices i et j
            let somme = numbers[i] + numbers[j];
            // Vérifier si cette somme est égale à la cible (target)
            if (somme === target) {
                // Si oui, retourner les indices i et j dans un tableau
                return [i, j];
            }
        }
    }
}
//exemple 1
const numbers = [2, 7, 11, 15];
const target = 9;

//exemple 2
const numbers1 = [3, 2, 4];
const target1 = 6;

//exemple 3
const numbers2 = [3, 3];
const target2 = 6;



console.log(twoSum(numbers, target));
console.log(twoSum(numbers1, target1));
console.log(twoSum(numbers2, target2));











