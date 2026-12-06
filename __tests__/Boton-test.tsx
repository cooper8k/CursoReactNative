import { fireEvent, render, screen } from '@testing-library/react-native'; // Herramientas para probar componentes

import Boton from '@/components/Boton'; // El componente que vamos a probar

// Agrupa las pruebas del componente Boton
describe('Boton', () => {

    // Test 1: el botón muestra el texto que recibe por props
    test('muestra el texto que recibe', async () => {
        // ARRANGE + ACT: dibujamos el botón con un texto
        await render(<Boton texto="Guardar" onPress={() => {}} />);

        // ASSERT: en la pantalla existe un elemento con ese texto
        expect(screen.getByText('Guardar')).toBeTruthy();
    });

    // Test 2: al tocar el botón se ejecuta la función onPress
    test('llama a onPress al tocarlo', async () => {
        // ARRANGE: una función espía para saber si la llamaron
        const alTocar = jest.fn();
        await render(<Boton texto="Guardar" onPress={alTocar} />);

        // ACT: simulamos que el usuario toca el botón
        await fireEvent.press(screen.getByText('Guardar'));

        // ASSERT: la función se llamó exactamente una vez
        expect(alTocar).toHaveBeenCalledTimes(1);
    });

    // Test 3: con dos botones, solo se ejecuta la función del que se toca
    test('solo llama a la función del botón tocado', async () => {
        // ARRANGE: un espía para cada botón
        const alSi = jest.fn();
        const alNo = jest.fn();
        // <>...</> (Fragment) permite dibujar dos componentes juntos
        await render(
            <>
                <Boton texto="Sí" onPress={alSi} />
                <Boton texto="No" onPress={alNo} />
            </>
        );

        // ACT: tocamos solo el "Sí"
        await fireEvent.press(screen.getByText('Sí'));

        // ASSERT: el "Sí" se llamó una vez...
        expect(alSi).toHaveBeenCalledTimes(1);
        // ...y el "No" nunca (.not invierte la comprobación)
        expect(alNo).not.toHaveBeenCalled();
    });
});