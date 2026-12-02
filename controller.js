import { Model } from './model.js';
import { View } from './view.js';

class Controller {
    constructor(model, view) {
        model.onChange(tasks => view.render(tasks));

        view.handleAdd(text => model.add(text));
    }
}

new Controller(new Model(), new View());
