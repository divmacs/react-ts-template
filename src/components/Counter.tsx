import React from 'react';
import useCounter from '../hooks/useCounter';

const Counter: React.FC = () =>{
    const {count, increment} = useCounter(10);

    return (
        <section id="center">
        <button
          type="button"
          className="counter"
          onClick={increment}
        >
          Count is {count}
        </button>
      </section>
    );
}

export default Counter;