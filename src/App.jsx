import { useState } from 'react';
import styles from './App.module.css';
import ButtonsPanel from './components/ButtonsPanel';
import Display from './components/Display';

function App() {
	const [display, setDisplay] = useState('0');
	const [isResult, setIsResult] = useState(false);

	function handleButtonClick(value) {
		if (value === 'C') {
			setDisplay('0');
			setIsResult(false);
			return;
		}
		if (value === '=') {
			try {
				const result = eval(display);
				setDisplay(String(result));
				setIsResult(true);
			} catch {
				setDisplay('Error');
				setIsResult(false);
			}
			return;
		}
		if (isResult) {
			setDisplay(value);
			setIsResult(false);
			return;
		}
		if (display === '0' || display === 'Error') {
			setDisplay(value);
		} else {
			setDisplay((prev) => prev + value);
		}
	}

	return (
		<div className={styles.container}>
			<div className={styles.calculator}>
				<h1>OlgaStar</h1>
				<Display value={display} isResult={isResult} />
				<ButtonsPanel onButtonClick={handleButtonClick} />
			</div>
		</div>
	);
}

export default App;
