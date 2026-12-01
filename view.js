export class View {
    form;
    list;

    constructor() {
        this.form = document.createElement('form');
        this.input = document.createElement('input');

        const button = document.createElement('button');
        button.textContent = 'Přidat';
        this.form.append(this.input, button);

        this.list = document.createElement('ul');

        const root = document.createElement("div");
        root.append(this.form, this.list);
        document.body.append(root);
    }

    render(tasks) {
        this.list.innerHTML = '';

        for (const task of tasks) {
            const li = document.createElement('li');

            const text = document.createElement('span');
            text.textContent = task;

            li.append(text);
            this.list.append(li);
        }
    }

    handleAdd(handler) {
        this.form.addEventListener('submit', event => {
            event.preventDefault();
            handler(this.input.value);
            this.input.value = '';
        });
    }
}
