export class Model {
    #tasks = [];
    #onChange = () => {};

    getAll() {
        return this.#tasks;
    }

    add(title) {
        title = title.trim();
        if (title === '') return;
        this.#tasks.push(title);
        this.#onChange(this.getAll());
    }

    onChange(callback) {
        this.#onChange = callback;
    }
}
