import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import PrivateRoute from './components/PrivateRoute';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';

// ITEM CRUD
import ItemList from "./pages/ItemList";
import ItemCreate from "./pages/ItemCreate";
import ItemEdit from "./pages/ItemEdit";

// POSTS CRUD BARU
import PostsList from "./pages/PostsList";
import PostsCreate from "./pages/PostCreate";   // ← BENARKAN
import PostsEdit from "./pages/PostEdit";       // ← BENARKAN

function App() {
  return (
    <AuthProvider>
      <Router>
        <Navbar />
        <Routes>

          {/* POSTS CRUD */}
          <Route
            path="/posts"
            element={
              <PrivateRoute>
                <PostsList />
              </PrivateRoute>
            }
          />

          <Route
            path="/posts/create"
            element={
              <PrivateRoute>
                <PostsCreate />
              </PrivateRoute>
            }
          />

          <Route
            path="/posts/edit/:id"
            element={
              <PrivateRoute>
                <PostsEdit />
              </PrivateRoute>
            }
          />

          {/* DEFAULT REDIRECT */}
          <Route path="/" element={<Navigate to="/dashboard" />} />

          {/* AUTH */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* DASHBOARD */}
          <Route
            path="/dashboard"
            element={
              <PrivateRoute>
                <Dashboard />
              </PrivateRoute>
            }
          />

          {/* ITEM CRUD */}
          <Route
            path="/items"
            element={
              <PrivateRoute>
                <ItemList />
              </PrivateRoute>
            }
          />

          <Route
            path="/items/create"
            element={
              <PrivateRoute>
                <ItemCreate />
              </PrivateRoute>
            }
          />

          <Route
            path="/items/edit/:id"
            element={
              <PrivateRoute>
                <ItemEdit />
              </PrivateRoute>
            }
          />

        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
