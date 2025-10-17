import React, { useState } from 'react';
import EditNameForm from '../EditNameForm/EditNameForm';

const UserHeader = ({ firstName, lastName }) => {
  const [isEditing, setIsEditing] = useState(false);

  const handleEditClick = () => {
    setIsEditing(true);
  };

  const handleCancel = () => {
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <div className="header">
        <h1>Welcome back</h1>
        <EditNameForm 
          firstName={firstName}
          lastName={lastName}
          onCancel={handleCancel}
        />
      </div>
    );
  }

  return (
    <div className="header">
      <h1>
        Welcome back
        <br />
        {firstName} {lastName}!
      </h1>
      <button className="edit-button" onClick={handleEditClick}>
        Edit Name
      </button>
    </div>
  );
};

export default UserHeader;