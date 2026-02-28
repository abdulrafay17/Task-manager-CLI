export default function runDonut() {
    let A = 0, B = 0;

    setInterval(() => {
        let b = [];
        let z = [];

        const width = 60;   // width kam ki
        const height = 22;  // height adjust ki

        A += 0.07;
        B += 0.03;

        for (let k = 0; k < width * height; k++) {
            b[k] = k % width === width - 1 ? "\n" : " ";
            z[k] = 0;
        }

        for (let j = 0; j < 6.28; j += 0.07) {
            for (let i = 0; i < 6.28; i += 0.02) {

                let c = Math.sin(i);
                let d = Math.cos(j);
                let e = Math.sin(A);
                let f = Math.sin(j);
                let g = Math.cos(A);
                let h = d + 2;
                let D = 1 / (c * h * e + f * g + 5);
                let l = Math.cos(i);
                let m = Math.cos(B);
                let n = Math.sin(B);
                let t = c * h * g - f * e;

                let x = Math.floor(width / 2 + 20 * D * (l * h * m - t * n));
                let y = Math.floor(height / 2 + 10 * D * (l * h * n + t * m));

                let o = x + width * y;
                let N = Math.floor(8 * ((f * e - c * d * g) * m - c * d * e - f * g - l * d * n));

                if (y >= 0 && y < height && x >= 0 && x < width && D > z[o]) {
                    z[o] = D;
                    b[o] = ".,-~:;=!*#$@"[N > 0 ? N : 0];
                }
            }
        }

        console.clear();
        console.log(b.join(""));
    }, 50);
}