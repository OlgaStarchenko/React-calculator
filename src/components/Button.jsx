import React from 'react';
import styles from '../App.module.css';
import classNames from 'classnames';

export default function Button({ label, onClick }) {
	const isClear = label === 'C';
	return (
		<button
			className={classNames(styles.button, { [styles.resetButton]: isClear })}
			onClick={() => onClick(label)}
		>
			{label}
		</button>
	);
}
