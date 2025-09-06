export class NormalLogger {
    logs: string[];
    constructor() {
        this.logs = []
    }

    log(message: string) {
        this.logs.push(message)
        console.log(message)
    }
}

const logger1 = new NormalLogger()
const logger2 = new NormalLogger()

console.log(logger1 === logger2)