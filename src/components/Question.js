import React from 'react';
import Option from './Option';

const Question = ({ question, removeQuestion, addOption, updateQuestionContent, updateOptionContent }) => {
  return (
    <div>
      <input
        type="text"
        value={question.content}
        onChange={(e) => updateQuestionContent(question.id, e.target.value)}
      />
      <button onClick={() => removeQuestion(question.id)}>Remove Question</button>
      <div>
      
        <h3>options:</h3>
        {question.options.map((option, index) => (
          <div key={option.id}>
            <input
              type="text"
              value={option.content}
              onChange={(e) => updateOptionContent(question.id, option.id, e.target.value)}
            />
            
          </div>
        ))}
        <button onClick={() => addOption(question.id)}>Add Option</button>
        <hr></hr>

      </div>
    </div>
  );
};

export default Question;
