export class View {
    #form;
    #button;
    #input;
    #list;

    constructor() {
        this.#form = document.createElement('form');
        this.#input = document.createElement('input');
        this.#button = document.createElement('button');
        this.#list = document.createElement('ul');

        this.#button.textContent = 'Přidat';

        this.#form.append(this.#input, this.#button);
        document.body.append(this.#form, this.#list);
    }

    render(tasks) {
        this.#list.innerHTML = '';

        for (const task of tasks) {
            const li = document.createElement('li');
            li.innerHTML = task;

            this.#list.append(li);
        }
    }

    handleAdd(callback) {
        this.#button.addEventListener('click', event => {
            event.preventDefault();
            callback(this.#input.value);
        });
    }
}
