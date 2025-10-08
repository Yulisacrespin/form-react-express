import { useState } from 'react';
import PersonForm from './components/PersonForm';
import PersonList from './components/PersonList';

function App() {
  const [personToEdit, setPersonToEdit] = useState(null);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handleSuccess = () => {
    setPersonToEdit(null);
    setRefreshTrigger(prev => prev + 1);
  };

  const handleEdit = (person) => {
    setPersonToEdit(person);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancel = () => {
    setPersonToEdit(null);
  };

  return (
    <div className="container py-5">
      <h1 className="text-center mb-4">Sistema de Registro de Personas</h1>
      
      <div className="row">
        <div className="col-md-12 mb-4">
          <PersonForm 
            personToEdit={personToEdit}
            onSuccess={handleSuccess}
            onCancel={handleCancel}
          />
        </div>
        
        <div className="col-md-12">
          <PersonList 
            onEdit={handleEdit}
            refreshTrigger={refreshTrigger}
          />
        </div>
      </div>
    </div>
  );
}

export default App;