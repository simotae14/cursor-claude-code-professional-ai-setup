import { useReducer } from 'react';
import { calculate, formatNumber, type Operation } from './calculator-utils';

interface CalculatorState {
  currentValue: string;
  previousValue: number | null;
  operation: Operation;
  shouldResetDisplay: boolean;
}

type CalculatorAction =
  | { type: 'INPUT_NUMBER'; payload: string }
  | { type: 'INPUT_OPERATION'; payload: Operation }
  | { type: 'CALCULATE' }
  | { type: 'CLEAR' }
  | { type: 'CLEAR_ENTRY' }
  | { type: 'TOGGLE_SIGN' }
  | { type: 'INPUT_DECIMAL' };

const initialState: CalculatorState = {
  currentValue: '0',
  previousValue: null,
  operation: null,
  shouldResetDisplay: false,
};

function calculatorReducer(
  state: CalculatorState,
  action: CalculatorAction,
): CalculatorState {
  switch (action.type) {
    case 'INPUT_NUMBER': {
      if (state.shouldResetDisplay) {
        return {
          ...state,
          currentValue: action.payload,
          shouldResetDisplay: false,
        };
      }
      if (state.currentValue === '0') {
        return { ...state, currentValue: action.payload };
      }
      return { ...state, currentValue: state.currentValue + action.payload };
    }

    case 'INPUT_DECIMAL': {
      if (state.shouldResetDisplay) {
        return {
          ...state,
          currentValue: '0.',
          shouldResetDisplay: false,
        };
      }
      if (state.currentValue.includes('.')) {
        return state;
      }
      return { ...state, currentValue: state.currentValue + '.' };
    }

    case 'INPUT_OPERATION': {
      const currentNum = parseFloat(state.currentValue);
      
      if (state.previousValue === null) {
        return {
          ...state,
          previousValue: currentNum,
          operation: action.payload,
          shouldResetDisplay: true,
        };
      }

      if (state.operation && !state.shouldResetDisplay) {
        try {
          const result = calculate(
            state.previousValue,
            currentNum,
            state.operation,
          );
          return {
            currentValue: formatNumber(result),
            previousValue: result,
            operation: action.payload,
            shouldResetDisplay: true,
          };
        } catch (error) {
          return {
            ...initialState,
            currentValue: 'Error',
          };
        }
      }

      return {
        ...state,
        operation: action.payload,
        shouldResetDisplay: true,
      };
    }

    case 'CALCULATE': {
      if (state.previousValue === null || state.operation === null) {
        return state;
      }

      const currentNum = parseFloat(state.currentValue);
      try {
        const result = calculate(
          state.previousValue,
          currentNum,
          state.operation,
        );
        return {
          currentValue: formatNumber(result),
          previousValue: null,
          operation: null,
          shouldResetDisplay: true,
        };
      } catch (error) {
        return {
          ...initialState,
          currentValue: 'Error',
        };
      }
    }

    case 'CLEAR': {
      return initialState;
    }

    case 'CLEAR_ENTRY': {
      return {
        ...state,
        currentValue: '0',
        shouldResetDisplay: false,
      };
    }

    case 'TOGGLE_SIGN': {
      if (state.currentValue === '0' || state.currentValue === 'Error') {
        return state;
      }
      const num = parseFloat(state.currentValue);
      return {
        ...state,
        currentValue: formatNumber(-num),
      };
    }

    default:
      return state;
  }
}

export function Calculator() {
  const [state, dispatch] = useReducer(calculatorReducer, initialState);

  const handleNumberClick = (num: string) => {
    dispatch({ type: 'INPUT_NUMBER', payload: num });
  };

  const handleOperationClick = (op: Operation) => {
    dispatch({ type: 'INPUT_OPERATION', payload: op });
  };

  const handleEquals = () => {
    dispatch({ type: 'CALCULATE' });
  };

  const handleClear = () => {
    dispatch({ type: 'CLEAR' });
  };

  const handleClearEntry = () => {
    dispatch({ type: 'CLEAR_ENTRY' });
  };

  const handleToggleSign = () => {
    dispatch({ type: 'TOGGLE_SIGN' });
  };

  const handleDecimal = () => {
    dispatch({ type: 'INPUT_DECIMAL' });
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key >= '0' && event.key <= '9') {
      handleNumberClick(event.key);
    } else if (event.key === '.') {
      handleDecimal();
    } else if (event.key === '+') {
      handleOperationClick('+');
    } else if (event.key === '-') {
      handleOperationClick('-');
    } else if (event.key === '*') {
      handleOperationClick('*');
    } else if (event.key === '/') {
      event.preventDefault();
      handleOperationClick('/');
    } else if (event.key === 'Enter' || event.key === '=') {
      event.preventDefault();
      handleEquals();
    } else if (event.key === 'Escape') {
      handleClear();
    } else if (event.key === 'Backspace') {
      handleClearEntry();
    }
  };

  const Button = ({
    onClick,
    children,
    className = '',
    ariaLabel,
    ...props
  }: {
    onClick: () => void;
    children: React.ReactNode;
    className?: string;
    ariaLabel: string;
    [key: string]: unknown;
  }) => (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-lg font-semibold text-lg transition-all duration-150 active:scale-95 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${className}`}
      aria-label={ariaLabel}
      {...props}
    >
      {children}
    </button>
  );

  return (
    <div
      className="w-full max-w-md mx-auto p-6 bg-gray-100 dark:bg-gray-800 rounded-2xl shadow-xl"
      onKeyDown={handleKeyDown}
      role="application"
      aria-label="Calculator"
    >
      <div className="mb-4">
        <div
          className="w-full p-4 bg-white dark:bg-gray-900 rounded-lg text-right text-3xl font-mono font-bold text-gray-900 dark:text-gray-100 min-h-[60px] flex items-center justify-end overflow-x-auto"
          role="status"
          aria-live="polite"
          aria-label={`Current value: ${state.currentValue}`}
        >
          {state.currentValue}
        </div>
      </div>

      <div className="grid grid-cols-4 gap-3">
        <Button
          onClick={handleClear}
          className="col-span-2 bg-red-500 hover:bg-red-600 text-white"
          ariaLabel="Clear all"
        >
          AC
        </Button>
        <Button
          onClick={handleClearEntry}
          className="bg-orange-500 hover:bg-orange-600 text-white"
          ariaLabel="Clear entry"
        >
          CE
        </Button>
        <Button
          onClick={() => handleOperationClick('/')}
          className="bg-blue-500 hover:bg-blue-600 text-white"
          ariaLabel="Divide"
        >
          ÷
        </Button>

        <Button
          onClick={() => handleNumberClick('7')}
          className="bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-900 dark:text-gray-100"
          ariaLabel="Seven"
        >
          7
        </Button>
        <Button
          onClick={() => handleNumberClick('8')}
          className="bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-900 dark:text-gray-100"
          ariaLabel="Eight"
        >
          8
        </Button>
        <Button
          onClick={() => handleNumberClick('9')}
          className="bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-900 dark:text-gray-100"
          ariaLabel="Nine"
        >
          9
        </Button>
        <Button
          onClick={() => handleOperationClick('*')}
          className="bg-blue-500 hover:bg-blue-600 text-white"
          ariaLabel="Multiply"
        >
          ×
        </Button>

        <Button
          onClick={() => handleNumberClick('4')}
          className="bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-900 dark:text-gray-100"
          ariaLabel="Four"
        >
          4
        </Button>
        <Button
          onClick={() => handleNumberClick('5')}
          className="bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-900 dark:text-gray-100"
          ariaLabel="Five"
        >
          5
        </Button>
        <Button
          onClick={() => handleNumberClick('6')}
          className="bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-900 dark:text-gray-100"
          ariaLabel="Six"
        >
          6
        </Button>
        <Button
          onClick={() => handleOperationClick('-')}
          className="bg-blue-500 hover:bg-blue-600 text-white"
          ariaLabel="Subtract"
        >
          −
        </Button>

        <Button
          onClick={() => handleNumberClick('1')}
          className="bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-900 dark:text-gray-100"
          ariaLabel="One"
        >
          1
        </Button>
        <Button
          onClick={() => handleNumberClick('2')}
          className="bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-900 dark:text-gray-100"
          ariaLabel="Two"
        >
          2
        </Button>
        <Button
          onClick={() => handleNumberClick('3')}
          className="bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-900 dark:text-gray-100"
          ariaLabel="Three"
        >
          3
        </Button>
        <Button
          onClick={() => handleOperationClick('+')}
          className="bg-blue-500 hover:bg-blue-600 text-white"
          ariaLabel="Add"
        >
          +
        </Button>

        <Button
          onClick={handleToggleSign}
          className="bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-900 dark:text-gray-100"
          ariaLabel="Toggle sign"
        >
          ±
        </Button>
        <Button
          onClick={() => handleNumberClick('0')}
          className="bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-900 dark:text-gray-100"
          ariaLabel="Zero"
        >
          0
        </Button>
        <Button
          onClick={handleDecimal}
          className="bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-900 dark:text-gray-100"
          ariaLabel="Decimal point"
        >
          .
        </Button>
        <Button
          onClick={handleEquals}
          className="bg-green-500 hover:bg-green-600 text-white row-span-1"
          ariaLabel="Equals"
        >
          =
        </Button>
      </div>
    </div>
  );
}

