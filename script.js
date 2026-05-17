function factorial(number) {

    let result = 1;

    for (let i = 1; i <= number; i++) {
        result = result * i;
    }

    return result;
}

function combination(n, k) {

    return factorial(n) /
        (factorial(k) * factorial(n - k));
}

function bernoulli(n, k, p) {

    let q = 1 - p;

    return combination(n, k) *
        Math.pow(p, k) *
        Math.pow(q, n - k);
}

function getValues() {

    let n = Number(document.getElementById("children").value);

    let percent = Number(document.getElementById("probability").value);

    let p = percent / 100;

    return { n, p };
}

function calculateExactlyTwo() {

    let values = getValues();

    let probability = bernoulli(values.n, 2, values.p);

    let resultPercent = probability * 100;

    document.getElementById("result").innerHTML =
        "Ймовірність того, що серед дітей буде ЛИШЕ дві дівчинки: "
        + resultPercent.toFixed(2)
        + "%";
}

function calculateNoMoreThanTwo() {

    let values = getValues();

    let probability =
        bernoulli(values.n, 0, values.p) +
        bernoulli(values.n, 1, values.p) +
        bernoulli(values.n, 2, values.p);

    let resultPercent = probability * 100;

    document.getElementById("result").innerHTML =
        "Ймовірність того, що серед дітей буде НЕ більше двох дівчат: "
        + resultPercent.toFixed(2)
        + "%";
}