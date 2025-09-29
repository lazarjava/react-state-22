import React from 'react';
import { Card, ProgressBar } from 'react-bootstrap';

function ProgressSection() {
  const projectCompletion = 75;
  const taskCompletion = 40;

  return (
    <Card className='char bg-white text-black' >
      <Card.Body>
        <Card.Title>Progress Overview</Card.Title>
        <h5 className="mt-3">Project Completion</h5>
        <ProgressBar now={projectCompletion} label={`${projectCompletion}%`} />
        <h5 className="mt-3">Current Task Progress</h5>
        <ProgressBar now={taskCompletion} variant="success" label={`${taskCompletion}%`} />
      </Card.Body>
    </Card>
  );
}

export default ProgressSection;