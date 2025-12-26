document.getElementById('dice4').addEventListener('click', rolld4)
document.getElementById('dice6').addEventListener('click', rolld6)
document.getElementById('dice8').addEventListener('click', rolld8)
document.getElementById('dice10').addEventListener('click', rolld10)
document.getElementById('dice12').addEventListener('click', rolld12)
document.getElementById('dice20').addEventListener('click', rolld20)

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms))

async function rolld20(){
    let rolled = d20();
    let text = parseInt(rolled);
    let change1 = document.getElementById('MyRoll').innerText = "Rolling";
    await delay(500);
    let change = document.getElementById('MyRoll').innerText = text;
}

function d20(){
        const weights=[
            {value: 1, weight: 1},
            {value: 2, weight: 1},
            {value: 3, weight: 1},
            {value: 4, weight: 1},
            {value: 5, weight: 1},
            {value: 6, weight: 1},
            {value: 7, weight: 2},
            {value: 8, weight: 2},
            {value: 9, weight: 2},
            {value: 10, weight: 3},
            {value: 11, weight: 3},
            {value: 12, weight: 4},
            {value: 13, weight: 4},
            {value: 14, weight: 4},
            {value: 15, weight: 4},
            {value: 16, weight: 4},
            {value: 17, weight: 4},
            {value: 18, weight: 5},
            {value: 19, weight: 5},
            {value: 20, weight: 6},
        ];

        const totalWeight = weights.reduce((sum, item) => sum + item.weight, 0);

        let randomNum = Math.random() * totalWeight;

        for (const item of weights) {
            if (randomNum < item.weight) {
                return item.value;
            }
            randomNum -= item.weight;
        }

        return weights[weights.length - 1].value;
    }

async function rolld12(){
    let rolled = d12();
    let text = parseInt(rolled);
    let change1 = document.getElementById('MyRoll').innerText = "Rolling";
    await delay(500);
    let change = document.getElementById('MyRoll').innerText = text;
}

function d12(){
        const weights=[
            {value: 1, weight: 1},
            {value: 2, weight: 2},
            {value: 3, weight: 2},
            {value: 4, weight: 2},
            {value: 5, weight: 3},
            {value: 6, weight: 3},
            {value: 7, weight: 3},
            {value: 8, weight: 4},
            {value: 9, weight: 4},
            {value: 10, weight: 5},
            {value: 11, weight: 5},
            {value: 12, weight: 6},
        ];

        const totalWeight = weights.reduce((sum, item) => sum + item.weight, 0);

        let randomNum = Math.random() * totalWeight;

        for (const item of weights) {
            if (randomNum < item.weight) {
                return item.value;
            }
            randomNum -= item.weight;
        }

        return weights[weights.length - 1].value;
    }


async function rolld10(){
    let rolled = d10();
    let text = parseInt(rolled);
    let change1 = document.getElementById('MyRoll').innerText = "Rolling";
    await delay(500);
    let change = document.getElementById('MyRoll').innerText = text;
}

function d10(){
        const weights=[
            {value: 1, weight: 1},
            {value: 2, weight: 2},
            {value: 3, weight: 2},
            {value: 4, weight: 3},
            {value: 5, weight: 3},
            {value: 6, weight: 4},
            {value: 7, weight: 4},
            {value: 8, weight: 5},
            {value: 9, weight: 5},
            {value: 10, weight: 6},
        ];

        const totalWeight = weights.reduce((sum, item) => sum + item.weight, 0);

        let randomNum = Math.random() * totalWeight;

        for (const item of weights) {
            if (randomNum < item.weight) {
                return item.value;
            }
            randomNum -= item.weight;
        }

        return weights[weights.length - 1].value;
    }

async function rolld8(){
    let rolled = d8();
    let text = parseInt(rolled);
    let change1 = document.getElementById('MyRoll').innerText = "Rolling";
    await delay(500);
    let change = document.getElementById('MyRoll').innerText = text;
}

function d8(){
        const weights=[
            {value: 1, weight: 1},
            {value: 2, weight: 2},
            {value: 3, weight: 3},
            {value: 4, weight: 4},
            {value: 5, weight: 4},
            {value: 6, weight: 5},
            {value: 7, weight: 5},
            {value: 8, weight: 6},
        ];

        const totalWeight = weights.reduce((sum, item) => sum + item.weight, 0);

        let randomNum = Math.random() * totalWeight;

        for (const item of weights) {
            if (randomNum < item.weight) {
                return item.value;
            }
            randomNum -= item.weight;
        }

        return weights[weights.length - 1].value;
    }

async function rolld6(){
    let rolled = d6();
    let text = parseInt(rolled);
    let change1 = document.getElementById('MyRoll').innerText = "Rolling";
    await delay(500);
    let change = document.getElementById('MyRoll').innerText = text;
}
function d6(){
        const weights=[
            {value: 1, weight: 1},
            {value: 2, weight: 1},
            {value: 3, weight: 2},
            {value: 4, weight: 3},
            {value: 5, weight: 4},
            {value: 6, weight: 6},
        ];

        const totalWeight = weights.reduce((sum, item) => sum + item.weight, 0);

        let randomNum = Math.random() * totalWeight;

        for (const item of weights) {
            if (randomNum < item.weight) {
                return item.value;
            }
            randomNum -= item.weight;
        }

        return weights[weights.length - 1].value;
    }

async function rolld4(){
    let rolled = d4();
    let text = parseInt(rolled);
    let change1 = document.getElementById('MyRoll').innerText = "Rolling";
    await delay(500);
    let change = document.getElementById('MyRoll').innerText = text;
}

function d4(){
        const weights=[
            {value: 1, weight: 1},
            {value: 2, weight: 1},
            {value: 3, weight: 3},
            {value: 4, weight: 4},
        ];

        const totalWeight = weights.reduce((sum, item) => sum + item.weight, 0);

        let randomNum = Math.random() * totalWeight;

        for (const item of weights) {
            if (randomNum < item.weight) {
                return item.value;
            }
            randomNum -= item.weight;
        }

        return weights[weights.length - 1].value;
    }

