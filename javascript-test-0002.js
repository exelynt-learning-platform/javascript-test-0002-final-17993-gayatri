let n = 5;

for (let i = 0; i < n; i++) {
    let row = "";

    for (let s = 0; s < i; s++) {
        row += " ";
    }

    row += "1 ";  

    let mid = n - i - 1;     

    if (mid > 0) {
        row += mid + " ";
    }

    if (mid > 1) {
        row += (mid * 2 - 2) + " ";
        row += mid + " ";
    }

    if (mid > 0) {
        row += "1";
    }

    console.log(row.trim());
}