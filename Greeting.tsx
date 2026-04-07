import React from 'react';

// Define the shape of the component props using a TypeScript interface.
// This makes the component contract explicit and helps catch errors
// if the parent passes the wrong prop type.
interface GreetingProps {
  name: string;
}

// Convert the component to a typed functional component using React.FC.
// The generic <GreetingProps> tells TypeScript exactly what props are allowed.
const Greeting: React.FC<GreetingProps> = ({ name }) => {
  return <div>Hello, {name}!</div>;
};

export default Greeting;
