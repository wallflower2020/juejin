class EventBus {
    constructor() {
        this.events = {}; //存储事件与回调
    }

    // 订阅事件
    on(event, callback) {
        if (!this.events[event]) this.events[event] = [];
        this.events[event].push(callback);
    }

    // 发布事件
    emit(event, data) {
        const callbacks = this.events[event];
        if (callbacks) {
            callbacks.forEach(cb => cb(data))
        }
    }

    // 移除事件
    off(event, callback) {
        const callbacks = this.events[event];
        if (!callbacks) return;
        this.events[event] = callbacks.filter(cb => cb !== callback);
    }
}

export default new EventBus();