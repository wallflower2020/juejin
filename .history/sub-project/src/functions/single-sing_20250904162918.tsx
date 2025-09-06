export class SingleLogger {
    logs: string[] = [];
    static instance: any;
    constructor() {
        if (!SingleLogger.instance) {
            SingleLogger.instance = this
            this.logs = []
        }
        return SingleLogger.instance
    }
    log(message: string) {
        this.logs.push(message)
        console.log("Log:",message)
    }
}

const logger1 = new SingleLogger()
const logger2 = new SingleLogger()

console.log(logger1 === logger2)