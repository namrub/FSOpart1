import { useState } from 'react'

const Button = (props) => (
	<button onClick={props.onClick}>
		{props.text}
	</button>
)


const StatisticLine = ({ text, value }) => {
	return (
		<div>
			{text} {value}
		</div>
	)
}

const Statistics = (props) => {
	const all = props.good + props.neutral + props.bad
	const avgScore = (props.good * 1 + props.bad * -1) / all
	const percentagePositive = (100 * props.good / all).toString() + " %"

	if (props.good == 0 && props.neutral == 0 && props.bad == 0) {
		return (
			<div>No feedback given</div>
		)
	}
	return (
		<div>
			<StatisticLine text="good" value={props.good} />
			<StatisticLine text="neutral" value={props.neutral} />
			<StatisticLine text="bad" value={props.bad} />
			<StatisticLine text="all" value={all} />
			<StatisticLine text="average" value={avgScore} />
			<StatisticLine text="positive" value={percentagePositive} />
		</div>
	)
}

const App = () => {
	const [good, setGood] = useState(0)
	const [neutral, setNeutral] = useState(0)
	const [bad, setBad] = useState(0)

	return (
		<div>
			<h1>give feedback</h1>
			<Button onClick={() => { setGood(good + 1) }} text="good" />
			<Button onClick={() => { setNeutral(neutral + 1) }} text="neutral" />
			<Button onClick={() => { setBad(bad + 1) }} text="bad" />
			<h1>statistics</h1>
			<Statistics good={good} neutral={neutral} bad={bad} />
		</div>
	)
}

export default App
