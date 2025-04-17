import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { UserContext } from '../../context/UserContext';

export default function HomeView() {
  const user = useContext(UserContext);

  return (
    <div>
      <h1>The Saucy Slice</h1>
      <br />
      <p>Get Sauced!</p>
      <p>No Pinapple on Pizza Allowed Here!</p>
    </div>
  );
}