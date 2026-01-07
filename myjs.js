function SubmitEvent() {
    let input = Number(document.getElementById("input").value);
    let count = 0
    let number = 2
    let lasonguyento;
    let result =[]
    while (count < input) {
        lasonguyento = true;
        for (let i = 2; i <= Math.sqrt(number); i++) {
            if (number % i === 0) {
                lasonguyento = false;
                break;
            }

        }
        if (lasonguyento) {
            count++;
            result.push(number)

        }
        number++;

    }
    document.getElementById("result").innerHTML = result.join(" ");


}
