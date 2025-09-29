import React from 'react';
import { Card } from 'react-bootstrap';

const UserStatsCard = ({ stats }) => {
  return (
    <Card className='char bg-white text-black'>
      <Card.Body>
        <Card.Title>User Stats</Card.Title>
        <Card.Text>Total Users: {stats.totalUsers}</Card.Text>
        <Card.Text>Monthly Active Users: {stats.monthlyActiveUsers}</Card.Text>
        <Card.Text>New Users This Month: {stats.newUsersThisMonth}</Card.Text>
      </Card.Body>
    </Card>
  );
};

export default UserStatsCard;