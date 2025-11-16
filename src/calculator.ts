export const add = (x: number) => (y: number) => x + y;

export const subtract = (x: number) => (y: number) => x - y;

export const multiply = (x: number) => (y: number) => x * y;

export const divide = (x: number) => (y: number) => x / y;

export const modulo = (x: number) => (y: number) => x % y;

export const addAction = {
    type: 'ADD',
    payload: {
        x: 1,
        y: 2,
    }
}

export const subtractAction = {
    type: 'SUBTRACT',
    payload: {
        x: 1,
        y: 2,
    }
}

export function isAddAction(action: unknown): action is typeof addAction {
    return typeof action === 'object' && action !== null && 'type' in action && (action as { type: string }).type === 'ADD';
}

type MathAction =
  | { type: 'ADD', payload: { x: number; y: number } }
  | { type: 'SUBTRACT', payload: { x: number; y: number } }
  | { type: 'MULTIPLY', payload: { x: number; y: number } }
  | { type: 'DIVIDE', payload: { x: number; y: number } }
  | { type: 'MODULO', payload: { x: number; y: number } };

export function mathReducer(state: number = 0, action: MathAction): number {
    switch (action.type) {
        case 'ADD':
            return add(action.payload.x)(action.payload.y);
        case 'SUBTRACT':
            return subtract(action.payload.x)(action.payload.y);
        case 'MULTIPLY':
            return multiply(action.payload.x)(action.payload.y);
        case 'DIVIDE':
            return divide(action.payload.x)(action.payload.y);
        case 'MODULO':
            return modulo(action.payload.x)(action.payload.y);
        default:
            return state;
    }
}
