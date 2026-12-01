import { Model } from './model.js';
import { View } from './view.js';

class Controller {
    constructor(model, view) {
        this.model = model;
        this.view = view;

        this.model.onChange(tasks => this.view.render(tasks));

        this.view.handleAdd(text => this.model.add(text));
        this.view.render(this.model.getAll());
    }
}

new Controller(new Model(), new View());
