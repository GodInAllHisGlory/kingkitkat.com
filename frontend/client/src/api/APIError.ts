export class APIError extends Error {
    readonly status: number 
    readonly data: unknown
    constructor(status: number, data: unknown) {
        super(`API Error: ${status}`);
        this.status = status;
        this.data = data;
    }
}