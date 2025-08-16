var Circle = /** @class */ (function () {
    function Circle(_name, _color, _description, _radius) {
        this.name = _name;
        this.color = _color;
        this.description = _description;
        this._radius = _radius;
    }
    Object.defineProperty(Circle.prototype, "radius", {
        get: function () {
            return this._radius;
        },
        set: function (value) {
            this._radius = value;
        },
        enumerable: false,
        configurable: true
    });
    Circle.prototype.calculateArea = function () {
        var pi = 3.14;
        return pi * this._radius * this._radius;
    };
    return Circle;
}());
var Square = /** @class */ (function () {
    function Square(_name, _color, _description, _side) {
        this.name = _name;
        this.color = _color;
        this.description = _description;
        this._side = _side;
    }
    Object.defineProperty(Square.prototype, "side", {
        get: function () {
            return this._side;
        },
        set: function (value) {
            this._side = value;
        },
        enumerable: false,
        configurable: true
    });
    Square.prototype.calculateArea = function () {
        return this._side * this._side;
    };
    return Square;
}());
var circle_1 = new Circle("CIRCLE", "RED", "Area of circle: 3.14 * (radius^2)", 0);
var square_1 = new Square("SQUARE", "BLUE", "Area of square: (side^2)", 0);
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
