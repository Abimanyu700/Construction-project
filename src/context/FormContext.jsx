import React, { createContext, useContext, useState } from 'react';

const FormContext = createContext();

export const FormProvider = ({ children }) => {
  const [formData, setFormData] = useState({
    userType: '',
    planStatus: '',
    buildingType: '',
    plotSize: { length: '', width: '', area: '' },
    buildingSize: { length: '', width: '', area: '' },
    facing: '',
    floors: '',
    customFloors: '',
    interior: '',
    selectedRooms: [],
    bathroomProvision: '',
    roomTypes: [],
    username: '',
    password: '',
    email: '',
    mobile: ''
  });

  const updateFormData = (key, value) => {
    setFormData((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  return (
    <FormContext.Provider value={{ formData, setFormData, updateFormData }}>
      {children}
    </FormContext.Provider>
  );
};

export const useFormData = () => useContext(FormContext);
