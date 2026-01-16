function table(tx) {
    var a, b;
    a = parseInt(tx.tx.value);

    document.write("<h2>Table of " + a + "</h2>");

    for (let i = 1; i <= 10; i++) {
        b = a * i;
        document.write(a + " x " + i + " = " + b + "<br>");
    }
}
