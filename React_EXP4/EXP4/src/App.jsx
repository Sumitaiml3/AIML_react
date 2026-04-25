import React from 'react';
import Greeting from './components/Students';

function App() {
  return (
    <div style={{ padding: '20px', backgroundColor: '#f4f4f9', minHeight: '100vh' }}>
      <h1 style={{ textAlign: 'center' }}>Student Information</h1>
      <Greeting name="Rahul Sharma" course="Computer Science" marks="85" />
      <Greeting name="Anita Verma" course="Information Technology" marks="92" />
      <Greeting name="Rohan Gupta" course="Electronics" marks="78" />
    </div>
  );
}

export default App;