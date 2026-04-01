import React from 'react';
import styles from '../App.module.css';
import Button from './Button';
import { buttons } from './../utils';

export default function ButtonsPanel({ onButtonClick }) {
	return (
		<div className={styles.calculatorButtonsPanel}>
			<div className={styles.numberButtonContainer}>
				{buttons.map((btn, index) => (
					<Button key={index} label={btn} onClick={onButtonClick} />
				))}
			</div>
		</div>
	);
}
