import { CounterServiceInstance } from "./services/CounterServiceInstance";
import { useRefresh } from "./hooks/sevo";
import "./App.css";
import logo from "./assets/react.svg";

function App() {
    CounterServiceInstance.onUpdate = useRefresh();

    function incrementHandler() {
        CounterServiceInstance.increment();
    }

    function decrementHandler() {
        CounterServiceInstance.decrement();
    }

    return (
        <>
            <a href="https://react.dev/" target="_blank">
                <img className="logo" src={logo} alt="Logo" />
            </a>
            <h1>Counter</h1>
            <h2>{CounterServiceInstance.count}</h2>
            <button onClick={decrementHandler}>-</button>
            &nbsp;
            <button onClick={incrementHandler}>+</button>
            &nbsp;
            <button onClick={() => (CounterServiceInstance.count = 0)}>
                Reset
            </button>
        </>
    );
}

export default App;
