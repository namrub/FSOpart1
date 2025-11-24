const Header = (props) => {
	console.log(props)
	return (
		<h1>{props.course}</h1>
	)
}
const Part = (content) => {
	console.log(content)
	console.log(content.name)
	return (
		<div>
			<p>{content.name} {content.exercises}</p>
		</div>
	)
}
const Content = (parts) => {
	console.log(parts.parts[0])
	console.log(parts.parts[0].name)
	return (
		<div>
			<Part {...parts.parts[0]} />
			<Part {...parts.parts[1]} />
			<Part {...parts.parts[2]} />
		</div>
	)
}
const Total = (exercises) => {
	return (
		<p>Number of exercises {exercises.parts[0].exercises + exercises.parts[1].exercises + exercises.parts[2].exercises}</p>
	)
}
const App = () => {
	const course = 'Half Stack application development'
	const parts = [
		{
			name: 'Fundamentals of React',
			exercises: 10
		},
		{
			name: 'Using props to pass data',
			exercises: 7
		},
		{
			name: 'State of a component',
			exercises: 14
		}
	]
	console.log(parts[0].exercises)

	return (
		<div>
			<Header course={course} />
			<Content parts={parts} />
			<Total parts={parts} />
		</div>
	)
}

export default App
