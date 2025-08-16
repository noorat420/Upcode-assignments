interface IShape {
    name: string;
    color: string;
    description: string;

    calculateArea(): number;
}

class Circle implements IShape {
    name: string;
    color: string;
    description: string;
    private _radius: number;

    constructor(_name: string, _color: string, _description: string, _radius: number) {
        this.name = _name;
        this.color = _color;
        this.description = _description;
        this._radius = _radius;
    }

    set radius(value: number) {
        this._radius = value;
    }

    get radius(): number {
        return this._radius;
    }

    calculateArea(): number {
        const pi = 3.14;
        return pi * this._radius * this._radius;
    }
}

class Square implements IShape {
    name: string;
    color: string;
    description: string;
    private _side: number;

    constructor(_name: string, _color: string, _description: string, _side: number) {
        this.name = _name;
        this.color = _color;
        this.description = _description;
        this._side = _side;
    }

    set side(value: number) {
        this._side = value;
    }

    get side(): number {
        return this._side;
    }

    calculateArea(): number {
        return this._side * this._side;
    }
}


const circle_1 = new Circle("CIRCLE", "RED", "Area of circle: 3.14 * (radius^2)", 0);
const square_1 = new Square("SQUARE", "BLUE", "Area of square: (side^2)", 0);


circle_1.radius = 12;
square_1.side = 6;

console.log("Circle:");
console.log("Color:", circle_1.color);
console.log("Description:", circle_1.description);
console.log("Area:", circle_1.calculateArea());

console.log("Square:");
console.log("Color:", square_1.color);
console.log("Description:", square_1.description);
console.log("Area:", square_1.calculateArea());
