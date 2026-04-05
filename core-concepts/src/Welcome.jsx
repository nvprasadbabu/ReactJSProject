
// one way to define a component is to use a function that returns JSX
// function Welcome() {
//   return <h1>Welcome to React Course Training</h1>
// }

// another way to define a component is to use an arrow function that returns JSX
// passing 'props' to the component and using it in the JSX
const Welcome = (props) => {
  return <h3>Welcome to {props.name} - age {props.age}!</h3>
}

export default Welcome