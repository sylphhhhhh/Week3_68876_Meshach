import { Button, View } from 'react-native';

interface ICounter {
    handleIncrement: () => void;
    handleDecrement: () => void;
    resetCounter: () => void;
    handlePressValue: () => void;
    value: number;
}

const Counter = ({
    handleIncrement,
    handleDecrement,
    resetCounter,
    handlePressValue,
    value,
}: ICounter) => {
    return (
        <View style={{ marginTop: 20 }}   >
            {value}
            <Button title="Increment" onPress={handleIncrement} />
            <Button title="Decrement" onPress={handleDecrement} />
            <Button title="Reset" onPress={resetCounter} />
            <Button title="Pass Value" onPress={handlePressValue} />
        </View>
    );
};

export default Counter;