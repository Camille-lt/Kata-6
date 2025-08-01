const numbers = [3, 2, 4]
const target = 6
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
console.log(twoSum(numbers, target));
