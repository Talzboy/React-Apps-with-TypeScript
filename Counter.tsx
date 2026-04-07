import React, { Component } from 'react';

// Define the shape of the component state using a TypeScript interface.
// This makes the state structure explicit and ensures `count` is always a number.
interface CounterState {
  count: number;
}

// This component does not accept props, so we use an empty object type for props.
// If props were needed, we would define a separate interface for them.
class Counter extends Component<{}, CounterState> {
  // Initialize the typed state object.
  state: CounterState = {
    count: 0,
  };

  // TypeScript infers this method returns void, and the arrow function
  // preserves the correct `this` binding for the event handler.
  increment = (): void => {
    this.setState({ count: this.state.count + 1 });
  };

  render() {
    return (
      <div>
        <p>Count: {this.state.count}</p>
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

export default Counter;
