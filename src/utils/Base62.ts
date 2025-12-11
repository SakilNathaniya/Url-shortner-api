const BASE62 = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
export class Base62 {
    static encode(num: number): string {
        if (num === 0) return BASE62[0];

        const result: string[] = [];
        while (num > 0) {
            result.push(BASE62[num % 62]);
            num = Math.floor(num / 62);
        }
        return result.reverse().join('');
    }

    static decode(str: string): number {
        let num = 0;
        for (const char of str) {
            num = num * 62 + BASE62.indexOf(char);
        }
        return num;
    }
}