import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Provider } from 'react-redux';
import store from './store';

// Páginas
import Login from './paginas/Login';
import Inicio from './paginas/Inicio';
import Playlists from './paginas/Playlists';
import Musicas from './paginas/Musicas';

// Componentes
import PrivateRoute from './componentes/PrivateRoute';
import Navbar from './componentes/Navbar';

function App() {
  return (
    <Provider store={store}>
      <Router>
        <div className="App">
          <Navbar />
          <div className="container mx-auto p-4">
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/" element={
                <PrivateRoute>
                  <Inicio />
                </PrivateRoute>
              } />
              <Route path="/playlists" element={
                <PrivateRoute>
                  <Playlists />
                </PrivateRoute>
              } />
              <Route path="/musicas" element={
                <PrivateRoute>
                  <Musicas />
                </PrivateRoute>
              } />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>
        </div>
      </Router>
    </Provider>
  );
}

export default App;