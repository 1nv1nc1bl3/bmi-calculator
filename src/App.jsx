import { useState } from 'react';

function App() {
    const [height, setHeight] = useState('');
    const [weight, setWeight] = useState('');
    const [result, setResult] = useState('');

    const bmi = Number(weight / ((height * height) / 10000)).toFixed(1);

    let category = '';
    if (bmi < 18.5) category = 'Underweight';
    else if (bmi < 25) category = 'Normal weight';
    else if (bmi < 30) category = 'Overweight';
    else category = 'Obese';

    function handleResult() {
        if (!height || !weight) {
            setResult('Please enter your weight and height');
            return;
        }
        setWeight('');
        setHeight('');
        // console.log(`${weight}kg - ${height}m`);
        setResult(`Your BMI is ${bmi}. You are ${category}.`);
    }

    function handleReset() {
        setResult('');
    }

    const buttonStyle =
        'cursor-pointer mt-4 mb-4 border-transparent rounded-xl py-2 px-4 text-2xl shadow-xl text-mauve-400 bg-mauve-900 hover:bg-mauve-600';

    const inputsStyle =
        'border rounded-xl shadow-xl bg-mauve-400 text-xl text-mauve-900 px-5 py-3 text-center';

    return (
        <div className='main font-display min-h-screen flex flex-col justify-center items-center bg-mauve-700'>
            <div className='container max-w-min flex flex-col justify-center items-center rounded-2xl bg-mauve-800 shadow-xl/30 p-20'>
                <div className='form relative flex flex-col justify-center items-center gap-4 px-10 pb-10'>
                    <h1 className='text-mauve-400 text-4xl mb-6'>
                        BMI Calculator
                    </h1>

                    <label
                        htmlFor='heightInput'
                        className='flex flex-col items-center gap-2 text-xl text-mauve-200'
                    >
                        Height (cm)
                        <input
                            id='heightInput'
                            className={`bmi-inputs cursor-default ${inputsStyle}`}
                            type='number'
                            inputMode='numeric'
                            value={height}
                            onChange={(e) => setHeight(e.target.value)}
                            placeholder='enter your height'
                        />
                    </label>
                    <label
                        htmlFor='weightInput'
                        className='flex flex-col items-center gap-2 text-xl text-mauve-200'
                    >
                        Weight (kg)
                        <input
                            id='weightInput'
                            className={`bmi-inputs cursor-default ${inputsStyle}`}
                            type='number'
                            value={weight}
                            onChange={(e) => setWeight(e.target.value)}
                            placeholder='enter your weight'
                        />
                    </label>
                    <div className='buttons flex flex-row items-center gap-4'>
                        <button
                            className={`bmi-button ${buttonStyle}`}
                            onClick={handleResult}
                        >
                            Calculate
                        </button>
                        <button
                            className={`reset-button ${buttonStyle}`}
                            onClick={handleReset}
                        >
                            Reset
                        </button>
                    </div>
                    <div className='result absolute text-gray-300 text-xl bottom-0'>
                        {result}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default App;
