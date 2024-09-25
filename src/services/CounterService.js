import BaseService from "./BaseService";

export default class CounterService extends BaseService {
    constructor(count = 0) {
        super();
        this._count = count;
    }

    set count(value) {
        this._count = value;
        this._emitUpdate();
    }

    get count() {
        return this._count;
    }

    increment(step = 1) {
        this.count += step;
    }

    decrement(step = 1) {
        this.count -= step;
    }
}
