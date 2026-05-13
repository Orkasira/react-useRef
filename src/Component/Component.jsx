import { useRef, useState, useEffect } from "react";

function Component() {
  const inputRef = useRef(null);

  const prevCountRef = useRef(0);

  const renderCountRef = useRef(0);
  renderCountRef.current++;

  const [count, setCount] = useState(0);

  const handleFocus = () => {
    inputRef.current.focus();
  };

  useEffect(() => {
    prevCountRef.current = count;
  }, [count]);

  return (
    <>
      <div>
        <h1>useRef</h1>
        <hr />
        <h2>1. Focus Input Example</h2>
        <input ref={inputRef} type="text" placeholder="Type something..." />
        <button onClick={handleFocus}>Focus input</button>

        <hr />

        <h2>2. Previous Count</h2>
        <p>Current Count: {count}</p>
        <p>Previous Count: {prevCountRef.current}</p>

        <button onClick={() => setCount(count + 1)}>Increase Count</button>

        <hr />

        <h2>3. Render Count</h2>

        <p>Rendered: {renderCountRef.current} times</p>
      </div>
    </>
  );
}

export default Component;
