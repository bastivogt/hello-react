import CounterService from "./CounterService";

const ServiceStore = {
  counterService: new CounterService(0),
};

export { ServiceStore };