import React from 'react';
import styles from '../App.module.css';
import classNames from 'classnames';

export default function Display({ value, isResult }) {
	return (
		<div className={styles.calculatorDisplay}>
			<div
				className={classNames(styles.displayInput, {
					[styles.displayInputResult]: isResult,
				})}
			>
				{' '}
				{value}{' '}
			</div>
		</div>
	);
}
