interface IProps<T> {
    data: <T>(...args: any[]) => T
}

interface IarrProps<T> {
    data: T[]
}