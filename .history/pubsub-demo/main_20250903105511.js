import EventBus from './EventBus.js';

EventBus.on('greet', data => {
    console.log('greet', data)
})

EventBus.emit('greet', { msg: "hello world" })

setTimeout(() => {
    EventBus.emit('greet', { msg: "第二条消息" })
}, 5000)