export class Model {
    #tasks = [];

    getAll() {
        return this.#tasks;
    }

    add(task) {
        task = task.trim();
        if (task === '') return;
        this.#tasks.push(task);
        this.#onChange(this.getAll());
    }

    #onChange;

    onChange(callback) {
        this.#onChange = callback;
    }
}
