import React from 'react';

const Option = ({ option, selectedOption, handleChange, removeOption, handleOptionChange }) => {
  return (
    <div>
      <label>
        <input
          type="radio"
          value={option.content}
          checked={selectedOption === option.content}
          onChange={() => handleChange(option.content)}
        />
        <input
          type="text"
          value={option.content}
          onChange={(e) => handleOptionChange(option.id, e.target.value)}
        />
      </label>
      /* <button onClick={() => removeOption(option.id)}>Remove Option</button> */
    </div>
  );
};

export default Option;