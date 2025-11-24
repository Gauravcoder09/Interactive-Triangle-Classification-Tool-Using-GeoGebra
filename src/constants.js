export const triangleShapes = {
    equilateral: "60,10 10,100 110,100", // Equal sides
    isosceles: "60,10 20,100 100,100",   // Two equal sides (taller)
    scalene: "70,10 10,100 110,90"       // All different sides
};

export const initialTriangles = [
    { id: 1, color: '#7BC67E', sides: [3, 3, 3], type: 'equilateral', shape: 'equilateral', position: { x: 500, y: 60 } },
    { id: 2, color: '#7B8FD4', sides: [3, 3, 4], type: 'isosceles', shape: 'isosceles', position: { x: 220, y: 60 } },
    { id: 3, color: '#D47B7B', sides: [3, 4, 5], type: 'scalene', shape: 'scalene', position: { x: 780, y: 60 } },
    { id: 4, color: '#E8B86D', sides: [4, 4, 4], type: 'equilateral', shape: 'equilateral', position: { x: 360, y: 60 } },
    { id: 5, color: '#7B7FD4', sides: [3, 3, 5], type: 'isosceles', shape: 'isosceles', position: { x: 640, y: 60 } },
    { id: 6, color: '#8C8C8C', sides: [2, 3, 4], type: 'scalene', shape: 'scalene', position: { x: 920, y: 60 } }
];
