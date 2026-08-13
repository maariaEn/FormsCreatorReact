import React, { useState } from 'react';
import Question from './Question';

const QuestionnaireCreator = () => {
  const [questions, setQuestions] = useState([]);

  const addQuestion = () => {
    setQuestions([...questions, { id: questions.length + 1, content: '', options: [] }]);
  };

  const removeQuestion = (questionId) => {
    setQuestions(questions.filter((question) => question.id !== questionId));
  };

  const addOption = (questionId) => {
    setQuestions(
      questions.map((question) =>
        question.id === questionId
          ? { ...question, options: [...question.options, { id: question.options.length + 1, content: '' }] }
          : question
      )
    );
  };

  const updateQuestionContent = (questionId, newContent) => {
    setQuestions(questions.map((question) => (question.id === questionId ? { ...question, content: newContent } : question)));
  };

  const updateOptionContent = (questionId, optionId, newContent) => {
    setQuestions(
      questions.map((question) =>
        question.id === questionId
          ? {
              ...question,
              options: question.options.map((option) =>
                option.id === optionId ? { ...option, content: newContent } : option
              ),
            }
          : question
      )
    );
  };

  return (
    <div>
      <h1>Questionnaire Creator</h1>
      <button onClick={addQuestion}>Create new Question</button>
      <hr></hr>
      {questions.map((question) => (
        <Question
          key={question.id}
          question={question}
          removeQuestion={removeQuestion}
          addOption={addOption}
          updateQuestionContent={updateQuestionContent}
          updateOptionContent={updateOptionContent}
        />
      ))}
    </div>
  );
};

export default QuestionnaireCreator;
