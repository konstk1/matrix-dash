// Original 64 × 32 pixel art. No browser APIs: usable by preview and device tooling.
export function renderScene(index: number, t: number): Uint8ClampedArray {
    const rgb = new Uint8ClampedArray(64 * 32 * 3);
    function dot(x: number, y: number, c: number, g: number = 1): void { x = Math.round(x); y = Math.round(y); if (x < 0 || x >= 64 || y < 0 || y >= 32)
        return; const i = (y * 64 + x) * 3; rgb[i] = ((c >> 16) & 255) * g; rgb[i + 1] = ((c >> 8) & 255) * g; rgb[i + 2] = (c & 255) * g; }
    function rect(x: number, y: number, w: number, h: number, c: number, g: number = 1): void { for (let yy = 0; yy < h; yy++)
        for (let xx = 0; xx < w; xx++)
            dot(x + xx, y + yy, c, g); }
    function ellipse(x: number, y: number, rx: number, ry: number, c: number, g: number = 1): void { for (let yy = -Math.ceil(ry); yy <= ry; yy++)
        for (let xx = -Math.ceil(rx); xx <= rx; xx++)
            if (xx * xx / (rx * rx) + yy * yy / (ry * ry) <= 1)
                dot(x + xx, y + yy, c, g); }
    function leaf(x: number, y: number, c: number): void { dot(x + 2, y, c, .8); rect(x + 1, y + 1, 3, 1, c, .8); rect(x, y + 2, 5, 1, c, .8); rect(x + 1, y + 3, 3, 1, c, .8); dot(x + 2, y + 4, 0x96703d, .7); }
    function turkey(ox: number, oy: number, phase: number, scale: number = 2): void {
        function p(x: number, y: number, c: number, g: number = 1): void { rect(ox + x * scale, oy + y * scale, scale, scale, c, g); }
        function box(x: number, y: number, w: number, h: number, c: number): void { for (let dy = 0; dy < h; dy++)
            for (let dx = 0; dx < w; dx++)
                p(x + dx, y + dy, c); }
        const fan = [0xe0aa53, 0xb35f2c, 0xd38a3a, 0x9c492b, 0xe0aa53];
        const sway = Math.sin(t * .9 + phase) > .7 ? 1 : 0;
        for (let y = 0; y < 9; y++)
            for (let x = 0; x < 15; x++) {
                const nx = (x - 7) / 7, ny = (y - 6) / 6;
                if (nx * nx + ny * ny > 1.02)
                    continue;
                const angle = Math.atan2(x - 7, 8 - y), band = Math.floor((angle + 1.6) * 3.4);
                p(x, y + 1, (nx * nx + ny * ny > .72) ? 0xe3b76f : fan[((band + sway) % 5 + 5) % 5], .85);
            }
        for (let y = -3; y <= 3; y++)
            for (let x = -4; x <= 4; x++)
                if (x * x / 16 + y * y / 9 <= 1)
                    p(7 + x, 10 + y, Math.abs(x) < 2 ? 0xac7840 : 0x80532f);
        box(5, 4, 5, 4, 0xaa8657);
        box(6, 3, 3, 1, 0xb79763);
        const blink = (t + phase) % 5.8 > 5.6;
        p(6, 5, blink ? 0x88643e : 0x17140e);
        p(8, 5, blink ? 0x88643e : 0x17140e);
        p(7, 6, 0xffc45d);
        p(8, 7, 0xde5736);
        p(8, 8, 0xb83c27);
        p(5, 14, 0xd0a353);
        p(9, 14, 0xd0a353);
    }
    function smallWalker(x: number, y: number, phase: number): void {
        ellipse(x + 3, y + 6, 3, 5, 0xc27933, .9);
        ellipse(x + 3, y + 6, 2, 4, 0xe5b45a, .8);
        rect(x + 3, y + 2, 1, 5, 0x8b502b);
        ellipse(x + 7, y + 9, 4, 3, 0x9b6738);
        ellipse(x + 6, y + 9, 2, 1, 0xc99850);
        rect(x + 9, y + 4, 2, 5, 0xb59a69);
        rect(x + 9, y + 3, 3, 3, 0xb59a69);
        dot(x + 11, y + 4, 0x18130d);
        dot(x + 12, y + 5, 0xf7bf56);
        dot(x + 11, y + 6, 0xdf5234);
        const step = Math.floor(t * 3 + phase) % 2;
        dot(x + 6 - step, y + 13, 0xd0a353);
        dot(x + 9 + step, y + 13, 0xd0a353);
    }
    if (index === 0) {
        turkey(1, 1, 0);
        turkey(33, 1, 2.4);
    }
    if (index === 1) {
        ellipse(51, 7, 6, 6, 0xd4b66d, .7);
        ellipse(49, 5, 1, 1, 0xbda05d, .5);
        for (let x = 0; x < 64; x++) {
            const hill = 19 + Math.round(2 * Math.sin(x * .13));
            rect(x, hill, 1, 32 - hill, 0x282a18);
            rect(x, 28, 1, 4, 0x4a3620, .7);
        }
        for (let i = 0; i < 4; i++)
            leaf((i * 19 + Math.sin(t * .5 + i) * 3 + 64) % 64, ((t * .9 + i * 9) % 37) - 5, [0xb26d2d, 0xc69b45, 0x97482a][i % 3]);
        for (let i = 0; i < 3; i++)
            smallWalker(((i * 25 + t * 2) % 88) - 14, 16, i);
        for (let x = 0; x < 64; x++)
            dot(x, 31, 0x9c6e31, .45);
    }
    if (index === 2) {
        const light = .75 + .12 * Math.sin(t * 8.3) + .08 * Math.sin(t * 14.7);
        // A pie in a fluted tin, with a bright crimped rim and rising steam.
        ellipse(28, 26, 19, 3, 0x5b6262, .7);
        rect(10, 21, 36, 4, 0x93958a, .75);
        rect(12, 25, 32, 2, 0x656f6a, .75);
        ellipse(28, 21, 19, 5, 0xc68c42, .8 + .15 * light);
        ellipse(28, 20, 16, 3, 0xd98e35, .75 + .20 * light);
        for (let x = 12; x < 46; x += 4)
            dot(x, 20 + Math.round(3 * Math.sin((x - 11) / 34 * Math.PI)), 0xf1c17c, .9);
        for (let i = 0; i < 3; i++) {
            const rise = (t * 1.7 + i * 4) % 13;
            for (let dy = 0; dy < 4; dy++)
                dot(20 + i * 7 + Math.round(Math.sin(t * 1.3 + dy * .8 + i)), 16 - rise - dy, 0xc5c2ac, (1 - rise / 15) * .45);
        }
        rect(53, 19, 4, 9, 0xb3a17e, .8);
        rect(54, 19, 1, 9, 0xe5d3a1, .8);
        const height = 4 + Math.round(light * 2), lean = Math.round(Math.sin(t * 5));
        for (let y = 0; y < height; y++) {
            dot(54 + (y > 3 ? lean : 0), 17 - y, 0xffd177, light);
            if (y < 3)
                dot(53, 17 - y, 0xe58a2d, light);
        }
        for (let x = 0; x < 64; x++)
            dot(x, 30, 0xc3974f, (.08 + .2 * light * Math.exp(-Math.abs(x - 54) / 12)));
        leaf(2, 25, 0x9e5d2a);
    }
    if (index === 3) {
        const glyph: Record<string, string[]> = { G: ['111', '100', '101', '101', '111'], I: ['111', '010', '010', '010', '111'], V: ['101', '101', '101', '101', '010'], E: ['111', '100', '110', '100', '111'], T: ['111', '010', '010', '010', '010'], H: ['101', '101', '111', '101', '101'], A: ['010', '101', '111', '101', '101'], N: ['101', '111', '111', '111', '101'], K: ['101', '101', '110', '101', '101'], S: ['111', '100', '111', '001', '111'] };
        function text(value: string, y: number, c: number): void { let x = (64 - (value.length * 8 - 2)) / 2; for (const char of value) {
            glyph[char].forEach((row, dy) => [...row].forEach((v, dx) => { if (v === '1')
                rect(x + dx * 2, y + dy * 2, 2, 2, c, .85); }));
            x += 8;
        } }
        text('GIVE', 3, 0xd8b875);
        text('THANKS', 17, 0xd29045);
        for (let i = 0; i < 5; i++) {
            const x = i % 2 ? 58 : 1;
            leaf(x + Math.round(Math.sin(t * .6 + i)), ((t * 1.1 + i * 8) % 39) - 5, [0xb3632c, 0xc39b48, 0x976231][i % 3]);
        }
    }
    return rgb;
}
