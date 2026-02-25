import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import viteLogo from "/vite.svg";
import './App.css'

import { useState } from 'react'

//-----------------------(Controlled Component)--------------------------------------------------------------

function App() {
  // Initial state with multiple fields
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: ''
  });

  // Handle change function to update state for each input field
  const handleChange = (e) => {
    // console.log(e);
    
    const { name, value } = e.target;
    setFormData({
      ...formData, // firstName: 'neha',lastName: 'arora', email: 'neha@gmail.com'
      [name]: value // Update the specific field dynamically
    });
  };

  // Handle submit (for demonstration purposes)
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>
        First Name:
        <input
          type="text"
          name="firstName"
          value={formData.firstName}
          onChange={handleChange}
        />
      </label>
      <br />
      <label>
        Last Name:
        <input
          type="text"
          name="lastName"
          value={formData.lastName}
          onChange={handleChange}
        />
      </label>
      <br />
      <label>
        Email:
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
        />
      </label>
      <br />
      <button type="submit">Submit</button>
    </form>
  );
}

export default App;