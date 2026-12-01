import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import AppRoutes from './Routes/Route';
import { height } from './DrawingFunctions/InteractionMethods';
import { Row } from 'react-bootstrap';
import BoilerPlate from './pages/webPage_Components/NavBar/NavBar';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>

<Row>
        <BoilerPlate fixed={false} />
      </Row>
    <AppRoutes />

  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
