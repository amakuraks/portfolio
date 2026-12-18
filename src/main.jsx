import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import Cv from './Cv.jsx';
import Landing from './Landing.jsx';
import Wave from './Wave.jsx';
import './styles.css';

// Each HTML entry sets data-role on <html>: "dev", "devops", or none for the landing page.
const role = document.documentElement.dataset.role;

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Wave />
    {role ? <Cv role={role} /> : <Landing />}
  </StrictMode>,
);
