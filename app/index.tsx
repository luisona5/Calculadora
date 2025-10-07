import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
} from 'react-native';
// Asegúrate de que la ruta de importación de FAB sea correcta
import FAB from '../components/FAB'; 

// Cálculo del tamaño del botón para la cuadrícula 4x5
const screenWidth = Dimensions.get('window').width;
// (Ancho total - 5 * margen) / 4 columnas. Margen = 10px (5px a cada lado del botón)
const buttonSize = (screenWidth - 5 * 10) / 4; 

const Index = () => {
  // --- Estados de la Calculadora ---
  const [display, setDisplay] = useState<string>('0');
  const [currentValue, setCurrentValue] = useState<string>(''); // Expresión: '25 x 2'
  const [operator, setOperator] = useState<string | null>(null);
  const [firstOperand, setFirstOperand] = useState<number | null>(null);
  const [waitingForOperand, setWaitingForOperand] = useState<boolean>(false);

  // --- Lógica de Manejo ---

  const performCalculation = (n1: number, n2: number, op: string): number => {
    switch (op) {
      case '+': return n1 + n2;
      case '-': return n1 - n2;
      case 'x': return n1 * n2;
      case '÷': return n2 === 0 ? NaN : n1 / n2;
      default: return n2;
    }
  };

  const handleDigit = (digit: string): void => {
    if (waitingForOperand) {
      // Reemplaza el display después de una operación
      setDisplay(digit);
      setWaitingForOperand(false);
    } else if (digit === '.') {
      if (!display.includes('.')) {
        setDisplay(display + '.');
      }
    } else if (display === '0') {
      // Reemplaza el '0' inicial si no es un punto
      setDisplay(digit);
    } else {
      setDisplay(display + digit);
    }

    // Actualiza la expresión visual
    if (operator && firstOperand !== null) {
        const currentInput = display === '0' || waitingForOperand ? digit : display + (digit === '.' && !display.includes('.') ? '.' : digit);
        setCurrentValue(`${firstOperand} ${operator} ${currentInput}`);
    }
  };

  const handleOperation = (nextOperator: string): void => {
    const inputValue = parseFloat(display);

    if (firstOperand === null) {
      // Primera operación
      setFirstOperand(inputValue);
    } else if (operator && !waitingForOperand) {
      // Operaciones consecutivas (ej: 5+5+5)
      const calculatedResult = performCalculation(firstOperand, inputValue, operator);
      setFirstOperand(calculatedResult);
      setDisplay(String(calculatedResult));
    }
    
    // Configurar para la siguiente entrada
    setOperator(nextOperator);
    setWaitingForOperand(true);
    setCurrentValue(`${String(firstOperand ?? inputValue)} ${nextOperator}`);
  };

  const handleEquals = (): void => {
    if (firstOperand === null || operator === null || waitingForOperand) return;

    const secondOperand = parseFloat(display);
    const calculatedResult = performCalculation(firstOperand, secondOperand, operator);
    
    setCurrentValue(`${firstOperand} ${operator} ${secondOperand} =`);
    setDisplay(String(calculatedResult)); 
    
    // Reiniciar para la próxima operación, manteniendo el resultado en display
    setFirstOperand(null);
    setOperator(null);
    setWaitingForOperand(false);
  };

  const handleClear = (): void => {
    setDisplay('0');
    setCurrentValue('');
    setFirstOperand(null);
    setOperator(null);
    setWaitingForOperand(false);
  };

  const handleDelete = (): void => {
    if (display.length > 1 && display !== '0') {
      setDisplay(display.slice(0, -1));
    } else {
      setDisplay('0');
    }
  };

  const handleSignChange = (): void => {
    const value = parseFloat(display);
    if (value === 0) return;
    setDisplay(String(value * -1));
  };
  
  // --- Mapeo de Botones (Estructura de la Calculadora) ---
  const buttons = [
    // Primera Fila: Funciones (light)
    { label: 'C', colorType: 'light', handler: handleClear },
    { label: '+/-', colorType: 'light', handler: handleSignChange },
    { label: 'del', colorType: 'light', handler: handleDelete },
    { label: '÷', colorType: 'orange', handler: handleOperation },

    // Segunda Fila: 7, 8, 9, x (dark/orange)
    { label: '7', colorType: 'dark', handler: handleDigit },
    { label: '8', colorType: 'dark', handler: handleDigit },
    { label: '9', colorType: 'dark', handler: handleDigit },
    { label: 'x', colorType: 'orange', handler: handleOperation },

    // Tercera Fila: 4, 5, 6, - (dark/orange)
    { label: '4', colorType: 'dark', handler: handleDigit },
    { label: '5', colorType: 'dark', handler: handleDigit },
    { label: '6', colorType: 'dark', handler: handleDigit },
    { label: '-', colorType: 'orange', handler: handleOperation },

    // Cuarta Fila: 1, 2, 3, + (dark/orange)
    { label: '1', colorType: 'dark', handler: handleDigit },
    { label: '2', colorType: 'dark', handler: handleDigit },
    { label: '3', colorType: 'dark', handler: handleDigit },
    { label: '+', colorType: 'orange', handler: handleOperation },

    // Quinta Fila: 0, ., = (dark/orange)
    { label: '0', colorType: 'dark', handler: handleDigit, extended: true }, // Ancho doble
    { label: '.', colorType: 'dark', handler: handleDigit },
    { label: '=', colorType: 'orange', handler: handleEquals },
  ];
  
  return (
    <View style={styles.container}>
      <View style={styles.displayArea}>
        <Text style={styles.currentValueText} numberOfLines={1}>
          {currentValue}
        </Text>

        <Text style={styles.resultText} numberOfLines={1} adjustsFontSizeToFit>
          {display}
        </Text>
      </View>

      <View style={styles.buttonGrid}>
        {buttons.map((btn, index) => (
          <FAB
            key={index}
            label={btn.label}
            onPress={btn.handler}
            size={buttonSize} // Pasa el tamaño calculado
            colorType={btn.colorType as any}
            extended={btn.extended}
          />
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  // Fondo negro para toda la calculadora
  container: {
    flex: 1,
    backgroundColor: 'black',
  },
  
  // Área de visualización de números
  displayArea: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    paddingHorizontal: 20,
    paddingBottom: 20,
    minHeight: 180, 
  },
  // Texto de la operación en curso (25 x 2)
  currentValueText: {
    color: '#999', // Gris claro
    fontSize: 40,
    marginBottom: -10, // Acerca los dos textos
    textAlign: 'right',
    fontWeight: '300' as const,
  },
  // Resultado o número principal (50)
  resultText: {
    color: 'white',
    fontSize: 90,
    fontWeight: '300' as const, // Peso ligero para iOS look
    textAlign: 'right',
  },
  
  // Contenedor de la cuadrícula
  buttonGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    // Usamos 'flex-start' porque los márgenes ya están en el FAB.tsx
    justifyContent: 'flex-start', 
    alignContent: 'flex-start',
    paddingHorizontal: 5, // 5px de cada lado para compensar el margen del FAB
  },
});

export default Index;