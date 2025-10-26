import { ServiceStore } from "./services/ServiceStore";
import { useRefresh } from "./hooks/sevo";
import "./App.css";
import logo from "./assets/react.svg";

function App() {
    ServiceStore.counterService.onUpdate = useRefresh();

    function incrementHandler() {
        ServiceStore.counterService.increment();
    }

    function decrementHandler() {
        ServiceStore.counterService.decrement();
    }

    return (
        <>
            <a href="https://react.dev/" target="_blank">
                <img className="logo" src={logo} alt="Logo" />
            </a>
            <h1>Counter</h1>
            <h2>{ServiceStore.counterService.count}</h2>
            <button onClick={decrementHandler}>-</button>
            &nbsp;
            <button onClick={incrementHandler}>+</button>
            &nbsp;
            <button onClick={() => (ServiceStore.counterService.count = 0)}>
                Reset
            </button>
        </>
    );
}

export default App;
