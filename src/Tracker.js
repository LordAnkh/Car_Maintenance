import { useState } from 'react';

// Module constructor function
const createModule = (name, link, status, description = '', price = '') => ({
  name,
  link,
  status,
  description,
  price
});

export default function InformationCenter() {
  return (
    <div>
      <InputForm/>
      <CarManager/>
    </div>
  );
}

function InputForm() {
  const [car, setCar] = useState({
    name: '',
    year: '',
    make: '',
    model: '',
    price: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCar(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = () => {
    console.log('Car submitted:', car);
    alert('Car form submitted! Check console for data.');
  };

  const handleReset = () => {
    setCar({
      name: '',
      year: '',
      make: '',
      model: '',
      price: ''
    });
  };

  return (
    <div>
      <div>
        <h1>New Car Form</h1>
      </div>
      
      <div>
        <div>
          <label htmlFor="name">Car Name:</label><br/>
          <input
            type="text"
            id="name"
            name="name"
            value={car.name}
            onChange={handleChange}
            required
          />
        </div>
        
        <div>
          <label htmlFor="year">Car Year:</label><br/>
          <input
            type="text"
            id="year"
            name="year"
            value={car.year}
            onChange={handleChange}
            required
          />
        </div>
        
        <div>
          <label htmlFor="make">Car Make:</label><br/>
          <input
            type="text"
            id="make"
            name="make"
            value={car.make}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label htmlFor="model">Car Model:</label><br/>
          <input
            type="text"
            id="model"
            name="model"
            value={car.model}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label htmlFor="price">Car Price:</label><br/>
          <input
            type="text"
            id="price"
            name="price"
            value={car.price}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <button type="button" onClick={handleSubmit}>Submit</button>
          <button type="button" onClick={handleReset}>Reset</button>
        </div>
      </div>
    </div>
  );
}

function InputModuleForm({ onAddModule }) {
  const [module, setModule] = useState({
    name: '',
    link: '',
    status: '',
    description: '',
    price: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setModule(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onAddModule) {
      onAddModule(module.name, module.link, module.status, module.description, module.price);
    }
    setModule({
      name: '',
      link: '',
      status: '',
      description: '',
      price: ''
    });
  };

  return (
    <div>
      <h2>Add Module</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="moduleName">Module Name:</label><br/>
          <input
            type="text"
            id="moduleName"
            name="name"
            value={module.name}
            onChange={handleChange}
            required
          />
        </div>
        
        <div>
          <label htmlFor="moduleLink">Module Link:</label><br/>
          <input
            type="text"
            id="moduleLink"
            name="link"
            value={module.link}
            onChange={handleChange}
          />
        </div>
        
        <div>
          <label htmlFor="moduleStatus">Module Status:</label><br/>
          <select
            id="moduleStatus"
            name="status"
            value={module.status}
            onChange={handleChange}
            required
          >
            <option value="">Select Status</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
            <option value="pending">Pending</option>
          </select>
        </div>

        <div>
          <label htmlFor="moduleDescription">Description:</label><br/>
          <textarea
            id="moduleDescription"
            name="description"
            value={module.description}
            onChange={handleChange}
            rows="3"
          />
        </div>

        <div>
          <label htmlFor="modulePrice">Price:</label><br/>
          <input
            type="text"
            id="modulePrice"
            name="price"
            value={module.price}
            onChange={handleChange}
          />
        </div>

        <button type="submit">Add Module</button>
      </form>
    </div>
  );
}

function CarManager() {
  const [car, setCar] = useState({
    name: '',
    year: '',
    make: '',
    model: '',
    price: '',
    modules: []
  });

  const initializeCar = (name, year, make, model, price) => {
    setCar({
      name,
      year,
      make,
      model,
      price,
      modules: []
    });
  };

  const pushModule = (name, link, status, description, price) => {
    const newModule = createModule(name, link, status, description, price);
    setCar(prevCar => ({
      ...prevCar,
      modules: [...prevCar.modules, newModule]
    }));
  };

  const deleteModule = (position) => {
    setCar(prevCar => ({
      ...prevCar,
      modules: prevCar.modules.filter((_, index) => index !== position)
    }));
  };

  return (
    <div>
      <h2>Car Manager</h2>
      
      <div>
        <h3>Initialize Car</h3>
        <button onClick={() => car}>
          Initialize Sample Car
        </button>
      </div>

      {car.name && (
        <div>
          <h3>Current Car: {car.name}</h3>
          <p>Year: {car.year}</p>
          <p>Make: {car.make}</p>
          <p>Model: {car.model}</p>
          <p>Price: {car.price}</p>
          <p>Modules: {car.modules.length}</p>
        </div>
      )}

      <InputModuleForm onAddModule={pushModule} />

      {car.modules.length > 0 && (
        <div>
          <h3>Car Modules</h3>
          {car.modules.map((module, index) => (
            <div key={index}>
              <h4>{module.name}</h4>
              <p>Status: {module.status}</p>
              <p>Link: {module.link}</p>
              {module.description && <p>Description: {module.description}</p>}
              {module.price && <p>Price: {module.price}</p>}
              <button onClick={() => deleteModule(index)}>Delete Module</button>
              <hr />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
