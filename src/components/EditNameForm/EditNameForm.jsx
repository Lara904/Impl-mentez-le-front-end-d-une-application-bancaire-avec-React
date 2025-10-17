import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { updateUserName } from '../../store/userSlice';

const EditNameForm = ({ firstName, lastName, onCancel }) => {
  const dispatch = useDispatch();
  const { profile, isLoading } = useSelector((state) => state.user);
  
  const [newUserName, setNewUserName] = useState(profile?.userName || '');

  const handleSave = async (e) => {
    e.preventDefault();
    
    if (!newUserName || newUserName.trim() === '') {
      alert('Username cannot be empty');
      return;
    }

    // Appel Redux pour mettre à jour
    await dispatch(updateUserName(newUserName));
    onCancel(); // Ferme le formulaire après sauvegarde
  };

  return (
    <form onSubmit={handleSave} className="edit-form">
      <div className="edit-inputs">
        <div className="input-wrapper">
          <label htmlFor="username">User name:</label>
          <input
            type="text"
            id="username"
            value={newUserName}
            onChange={(e) => setNewUserName(e.target.value)}
            disabled={isLoading}
          />
        </div>
        <div className="input-wrapper">
          <label htmlFor="firstname">First name:</label>
          <input
            type="text"
            id="firstname"
            value={firstName}
            disabled
            style={{ backgroundColor: '#e9ecef', cursor: 'not-allowed' }}
          />
        </div>
        <div className="input-wrapper">
          <label htmlFor="lastname">Last name:</label>
          <input
            type="text"
            id="lastname"
            value={lastName}
            disabled
            style={{ backgroundColor: '#e9ecef', cursor: 'not-allowed' }}
          />
        </div>
      </div>
      <div className="edit-buttons">
        <button 
          type="submit" 
          className="edit-button"
          disabled={isLoading}
        >
          {isLoading ? 'Saving...' : 'Save'}
        </button>
        <button 
          type="button" 
          className="edit-button"
          onClick={onCancel}
          disabled={isLoading}
        >
          Cancel
        </button>
      </div>
    </form>
  );
};

export default EditNameForm;